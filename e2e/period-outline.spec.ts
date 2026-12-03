import { expect, test } from '@playwright/test'
import type { GeoJSONSource, Map as AtlasMap } from 'maplibre-gl'
import { createServer } from 'vite'
import published from '../data/periods/public-states.json' with { type: 'json' }
import { useLocalBasemap } from './local-basemap'

// Exercise the real map with a deliberately synthetic outline in an isolated Vite instance.
// The test server owns both the fixture and the map inspection hook.
test('compares shared, redrawn and unmapped market bounds at a fixed camera', async ({ page }, testInfo) => {
  test.slow()
  const place_id = 'commerce.alcaiceria'
  const mapped = { ...published.find(r => r.place_id === 'gate.monaita'), place_id,
    category: 'commerce_civic', subtype: 'silk_market', name: { es: 'Mercado de prueba', en: 'Test market' } }
  const polygon = { type: 'Polygon', coordinates: [[[-3.600, 37.174], [-3.600, 37.176], [-3.598, 37.174], [-3.600, 37.174]]] }
  const otherRecords = published.filter(r => r.place_id !== place_id || !['c1550', 'c1800', 'c1850'].includes(r.period_id))
  const records = [...otherRecords, { ...mapped, period_id: 'c1800', geometry: { reuse_from: 'c1492' } },
    { ...mapped, period_id: 'c1850', geometry: polygon },
    { place_id, period_id: 'c1550', publication_status: 'publishable', state: 'unmapped',
      name: mapped.name, aliases: [], evidence: { es: 'Se conoce el mercado por las fuentes.', en: 'Written sources locate the market.' },
      citations: [{ source_id: 'source.granada-alcaiceria', locator: { es: 'Descripción del mercado', en: 'Market description' } }] }]
  const server = await createServer({
    cacheDir: testInfo.outputPath('vite-cache'), logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, hmr: false },
    define: { __PUBLIC_PERIOD_STATES__: JSON.stringify(records) },
    plugins: [{
      name: 'observe-fixture-map', enforce: 'pre',
      transform(code, id) {
        if (id.endsWith('/src/main.tsx')) return `
          import { Map as FixtureMap } from 'maplibre-gl'
          const addSource = FixtureMap.prototype.addSource
          FixtureMap.prototype.addSource = function (...args) {
            window.fixtureMap = this
            return addSource.apply(this, args)
          }
        ` + code
      },
    }],
  })
  try {
    await server.listen()
    await useLocalBasemap(page)
    await page.goto(server.resolvedUrls!.local[0] + '?period=c1492&feature=' + place_id + '&lang=en')
    await expect(page.locator('.maplibregl-canvas')).toBeVisible()
    await expect(page.locator('.map-status')).toHaveCount(0)
    const snapshot = () => page.evaluate(async id => {
      const map = (window as Window & { fixtureMap: AtlasMap }).fixtureMap
      const data = await map.getSource<GeoJSONSource>('historical-features')!.getData()
      if (data.type !== 'FeatureCollection') throw new Error('Missing historical layer')
      return { shapes: data.features.filter(f => f.id === id).map(f => f.geometry),
        camera: [map.getCenter().lng, map.getCenter().lat, map.getZoom()] }
    }, place_id)
    await page.evaluate(() => {
      (window as Window & { fixtureMap: AtlasMap }).fixtureMap.stop().jumpTo({ center: [-3.605, 37.178], zoom: 14.25 })
    })
    const baseline = await snapshot()
    expect(baseline.shapes).toHaveLength(1)
    expect(baseline.shapes[0].type).toMatch(/Polygon/)
    const choose = page.getByRole('combobox', { name: 'Period for this place' })
    for (const [stop, shapes] of [['c1800', baseline.shapes], ['c1850', [polygon]], ['c1550', []]] as const) {
      await choose.selectOption(stop)
      await expect.poll(snapshot).toEqual({ camera: baseline.camera, shapes })
    }
    await expect(page.getByRole('heading', { name: /extent unmapped/ })).toBeVisible()
  } finally {
    await server.close()
  }
})
