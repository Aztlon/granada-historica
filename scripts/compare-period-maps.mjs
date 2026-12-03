import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'
import { createServer } from 'vite'

// Inspect the working tree with its real basemap. The observer exists only on this local server.
const output = process.argv[2] ?? 'research-local/6d-comparison'
const cameras = {
  city: { center: [-3.5926, 37.1774], zoom: 14.15 },
  neighborhood: { center: [-3.5989, 37.1756], zoom: 16 },
}
const stops = ['c1100', 'c1492', 'c1550', 'c1800', 'c1850']
const server = await createServer({
  server: { host: '127.0.0.1', port: 0, hmr: false }, logLevel: 'error',
  plugins: [{
    name: 'observe-comparison-map', enforce: 'pre',
    transform(code, id) {
      if (id.endsWith('/src/main.tsx')) return `
        import { Map as ObservedMap } from 'maplibre-gl'
        const addSource = ObservedMap.prototype.addSource
        ObservedMap.prototype.addSource = function (...args) {
          window.comparisonMap = this
          return addSource.apply(this, args)
        }
      ` + code
    },
  }],
})
let browser
try {
  await mkdir(output, { recursive: true })
  await server.listen()
  browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  await page.goto(server.resolvedUrls.local[0] + '?period=c1100&lang=es')
  await page.waitForFunction(() => window.comparisonMap?.getSource('historical-features'))
  const report = {}
  for (const [view, camera] of Object.entries(cameras)) {
    await page.evaluate(camera => window.comparisonMap.stop().jumpTo(camera), camera)
    for (const stop of stops) {
      const year = stop.slice(1)
      const button = page.getByRole('button', { name: 'c. ' + year, exact: true })
      await button.click()
      await page.waitForFunction(stop => new URL(location.href).searchParams.get('period') === stop ||
        (stop === 'c1492' && !new URL(location.href).searchParams.has('period')), stop)
      await page.waitForFunction(() => window.comparisonMap.loaded() && window.comparisonMap.areTilesLoaded())
      const snapshot = await page.evaluate(async () => {
        const map = window.comparisonMap
        const { features } = await map.getSource('historical-features').getData()
        return { center: map.getCenter().toArray(), zoom: map.getZoom(),
          places: features.filter(f => !f.properties.secondary_part).map(f => ({ id: f.properties.id, name: f.properties.name, type: f.properties.secondary_part === false ? 'MultiLineString' : f.geometry.type,
            theme: f.properties.category, confidence: f.properties.confidence_location }))
            .sort((a, b) => a.id.localeCompare(b.id)) }
      })
      assert.equal(snapshot.zoom, camera.zoom)
      assert.ok(snapshot.center.every((v, i) => Math.abs(v - camera.center[i]) < 1e-8))
      assert.equal(new Set(snapshot.places.map(p => p.id)).size, snapshot.places.length)
      if (view === 'city') report[stop] = snapshot.places
      else assert.deepEqual(snapshot.places, report[stop])
      await page.screenshot({path: join(output, view + '-' + year + '.png')})
    }
  }
  await writeFile(join(output, 'comparison.json'), JSON.stringify({ cameras, stops: report }, null, 2) + '\n')
  for (const [stop, places] of Object.entries(report)) {
    console.log(stop, ...['Point', 'LineString', 'Polygon'].map(type => places.filter(p => p.type.endsWith(type)).length))
  }
} finally {
  try { await browser?.close() } finally { await server.close() }
}
