import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { loadEnv, normalizePath } from 'vite'
import { defineConfig } from 'vitest/config'
import { buildSourceIndexes } from './scripts/place-period-sources.ts'
import { sourceSchema } from './src/data/schema.ts'
import publicStates from './data/periods/public-states.json' with { type: 'json' }
import { packAssociation } from './src/data/catalogEncoding.ts'
import { packCoordinateLine } from './scripts/pack-coordinate-line.ts'
import { publicPeriodStateSchema } from './src/data/publicPeriodSchema.ts'

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const internal = mode === 'internal' && env.VITE_ENABLE_INTERNAL_C1550 === 'true'
  const researchDirectory = normalizePath(resolve('data/research')) + '/'
  const { places, catalog, periods } = buildSourceIndexes()
  return {
    base: '/granada-historica/',
    json: { stringify: false },
    build: { outDir: mode === 'internal' ? 'dist-internal' : 'dist' },
    define: {
      __PUBLIC_PERIOD_STATES__: JSON.stringify(publicPeriodStateSchema.array().parse(publicStates)),
      __PERIOD_REGISTRY__: JSON.stringify(periods),
      __SOURCE_CATALOG__: JSON.stringify(Object.fromEntries(
        Object.entries(catalog).map(([id, entries]) => [id, entries.map(packAssociation)]),
      )),
      __ENABLE_INTERNAL_C1550__: JSON.stringify(internal),
    },
    plugins: [
      react(),
      {
        name: 'public-research-boundary',
        apply: 'build',
        enforce: 'pre',
        load(id) {
          if (!internal && normalizePath(id).startsWith(researchDirectory)) {
            this.error(`El cliente público no puede importar archivos de investigación: ${id}`)
          }
        },
      },
      {
        name: 'compact-geojson',
        enforce: 'pre',
        resolveId(id) {
          if (id === 'virtual:source-citations' || id === 'virtual:candidate-items' || id === 'virtual:place-period-sources') return '\0' + id
        },
        async load(id) {
          const citations = id === '\0virtual:source-citations'
          const candidateItems = id === '\0virtual:candidate-items'
          if (candidateItems && command === 'build' && !internal) this.error('Internal comparison items require internal mode')
          const placeIndex = id === '\0virtual:place-period-sources'
          const virtualJson = citations || candidateItems || placeIndex
          if (command === 'serve' && !virtualJson) return null
          const packedJson = [
            '/data/periods/public-states.json?raw', '/data/gazetteer.json?raw', '/data/geometry-audit.json?raw',
            '/data/research/c1550/period-title-decisions.json?raw', '/data/research/c1550/entity-presentations.json?raw',
          ]
          if (!virtualJson && !id.endsWith('.geojson?raw') && !packedJson.some(path => normalizePath(id).endsWith(path))) return null
          let geojson
          if (placeIndex) {
            geojson = places
          } else {
            const path = citations ? resolve('data/sources.json') : candidateItems
              ? resolve('data/research/c1550/m10.5-candidate.json') : id.slice(0, -'?raw'.length)
            this.addWatchFile(path)
            const input = JSON.parse(await readFile(path, 'utf8'))
            geojson = citations ? sourceSchema.omit({ notes: true, reuse_status: true }).array().parse(input) : candidateItems ? input.items : input
          }
          if (command === 'serve') return `export default ${JSON.stringify(geojson)}`
          // Many features and citations share the same fields. Store each key list once.
          const layouts: string[][] = []
          const layoutIds = new Map<string, number>()
          const frequencies = new Map<string, number>()
          JSON.stringify(geojson, (_, value) => {
            // Short, repeated map labels such as "Polygon" and "secure" also save space.
            if (typeof value === 'string' && value.length >= 6) {
              frequencies.set(value, (frequencies.get(value) ?? 0) + 1)
            }
            return value
          })
          // Give the most frequent strings the shortest numeric references.
          const strings = new Map([...frequencies]
            .filter(([, count]) => count > 1)
            .sort((a, b) => b[1] - a[1])
            .map(([value], index) => [value, -1 - index]))
          function pack(value: unknown): unknown {
            if (typeof value === 'string' && strings.has(value)) return strings.get(value)
            if (typeof value === 'string' && value.startsWith('~')) return '~' + value
            // Negative integers reference the dictionary. Escape literal negative integers.
            if (typeof value === 'number' && Number.isInteger(value) && value < 0) return '~' + value
            if (value === null || typeof value !== 'object') return value
            if (Array.isArray(value)) {
              const line = packCoordinateLine(value)
              if (line) return line
              const items = value.map(pack)
              // Preserve literal arrays whose first item could be read as a record or escape.
              const first = items[0]
              return first === null || (typeof first === 'number' && Number.isInteger(first) && first >= 0)
                ? [null, ...items] : items
            }
            const keys = Object.keys(value)
            const signature = JSON.stringify(keys)
            let layout = layoutIds.get(signature)
            if (layout === undefined) {
              layout = layouts.length
              layouts.push(keys)
              layoutIds.set(signature, layout)
            }
            return [layout, ...Object.values(value).map(pack)]
          }
          const packed = pack(geojson)
          return `
            import { unpackJson } from '/src/data/unpackJson'
            const layouts = ${JSON.stringify(layouts)}
            const strings = ${JSON.stringify([...strings.keys()])}
            const packed = ${JSON.stringify(packed)}
            const raw = unpackJson(packed, layouts, strings)
            export default ${virtualJson ? 'JSON.parse(raw)' : 'raw'}
          `
        },
      },
    ],
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/test/setup.ts',
      include: ['src/**/*.test.{ts,tsx}'],
    },
  }
})
