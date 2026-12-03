import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { loadEnv, normalizePath } from 'vite'
import { defineConfig } from 'vitest/config'
import { buildSourceIndexes } from './scripts/place-period-sources.ts'
import sources from './data/sources.json' with { type: 'json' }
import { sourceSchema } from './src/data/schema.ts'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const internal = mode === 'internal' && env.VITE_ENABLE_INTERNAL_C1550 === 'true'
  const researchDirectory = normalizePath(resolve('data/research')) + '/'
  const { places, catalog, periods } = buildSourceIndexes()
  return {
    base: '/granada-historica/',
    build: { outDir: mode === 'internal' ? 'dist-internal' : 'dist' },
    define: {
      __SOURCE_CITATIONS__: JSON.stringify(sourceSchema.omit({ notes: true, reuse_status: true }).array().parse(sources)),
      __PERIOD_REGISTRY__: JSON.stringify(periods),
      __PLACE_PERIOD_SOURCES__: JSON.stringify(places),
      __SOURCE_CATALOG__: JSON.stringify(catalog),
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
        apply: 'build',
        enforce: 'pre',
        async load(id) {
          if (!id.endsWith('.geojson?raw')) return null
          const path = id.slice(0, -'?raw'.length)
          this.addWatchFile(path)
          const geojson = JSON.parse(await readFile(path, 'utf8'))
          return `export default ${JSON.stringify(JSON.stringify(geojson))}`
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
