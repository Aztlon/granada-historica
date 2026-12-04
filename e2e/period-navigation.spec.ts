import { openPeriodSelector } from './open-period-selector'
import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { useLocalBasemap } from './local-basemap'

// Exercise the original public URLs, including entries without a period parameter.
for (const layer of ['points', 'lines', 'areas']) {
  const collection: { features: { id: string; properties: { name: string; publication_status: string } }[] } =
    JSON.parse(readFileSync(`data/periods/c1492/${layer}.geojson`, 'utf8'))
  const published = collection.features.filter(feature => feature.properties.publication_status === 'publishable')
  for (let start = 0; start < published.length; start += 8) {
    const batch = published.slice(start, start + 8)
    test(`opens legacy 1492 links for ${layer} ${start + 1}–${start + batch.length}`, async ({ page }) => {
      test.slow()
      await useLocalBasemap(page)
      for (const { id, properties } of batch) {
        await test.step(id, async () => {
          await page.goto(`?feature=${id}&lang=es`)
          const drawer = page.getByRole('dialog', { name: properties.name, exact: true })
          await expect(drawer.getByRole('combobox', { name: 'Periodo de este lugar' })).toHaveValue('c1492')
        })
      }
    })
  }
}

test('selects El Zenete on the 1492 map and shows its approximate boundaries', async ({ page, hasTouch }) => {
  await useLocalBasemap(page)
  await page.goto('?feature=quarter.zenete&period=c1492&lang=es')
  const drawer = page.getByRole('dialog', { name: 'El Zenete', exact: true })
  await expect(drawer.getByText(/^Barrio histórico.*hoy parte del Albaicín Bajo/)).toBeVisible()
  await expect(drawer.getByText(/Los cierres hacia la Alhacaba y la Calderería son aproximados/)).toBeVisible()
  await expect(page.locator('.map-status')).toHaveCount(0)
  await drawer.getByRole('button', { name: 'Cerrar el panel informativo' }).click()
  const canvas = page.locator('.maplibregl-canvas')
  const bounds = await canvas.boundingBox()
  if (!bounds) throw new Error('Missing atlas map')
  // The fit centers the polygon in the part of the map left clear of the drawer.
  const mobile = await page.evaluate(() => matchMedia('(max-width: 720px)').matches)
  const position = {
    x: (bounds.width - (mobile ? 0 : 340)) / 2,
    y: (bounds.height - (mobile ? 170 : 0)) / 2,
  }
  if (hasTouch) await canvas.tap({ position })
  else await canvas.click({ position })
  await expect(drawer.getByRole('combobox', { name: 'Periodo de este lugar' })).toHaveValue('c1492')
})

test('restores a place, its sources and its coverage gaps across reload and history', async ({ page }) => {
  await page.goto('?feature=bridge.cadi&lang=es&ref=pilot#atlas')
  const chooser = page.getByRole('combobox', { name: 'Periodo de este lugar' })
  const gate = page.getByRole('heading', { name: /Puerta de los Tableros/ })
  await expect(chooser).toHaveValue('c1492')
  await chooser.selectOption('c1100')
  const shared = new URL(page.url())
  expect(shared.searchParams.get('feature')).toBe('bridge.cadi')
  expect(shared.searchParams.get('period')).toBe('c1100')
  expect(shared.searchParams.get('ref')).toBe('pilot')
  expect(shared.hash).toBe('#atlas')
  await page.reload()
  await expect(gate).toBeVisible()
  await expect(chooser).toHaveValue('c1100')
  await expect(page.getByRole('button', { name: /Puerta de los Tableros.*Puente del Cad/i })).toBeVisible()
  await chooser.selectOption('c1800')
  const gap = page.getByText('El atlas aún no documenta este lugar hacia 1800.')
  await expect(gap).toBeVisible()
  await page.goBack()
  await expect(chooser).toHaveValue('c1100')
  await page.goForward()
  await expect(gap).toBeVisible()
  await page.getByRole('button', { name: 'Ver en c. 1492' }).click()
  await expect(gate).toBeVisible()
  await expect(chooser).toHaveValue('c1492')
  await page.goBack()
  await page.getByRole('button', { name: 'Cerrar el panel informativo' }).click()
  expect(new URL(page.url()).searchParams.has('feature')).toBe(false)
  await page.reload()
  await openPeriodSelector(page)
  await expect(page.getByRole('slider', { name: 'Periodo histórico' })).toHaveValue('3')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('opens public sources for a place with an unmapped extent and handles unknown links', async ({ page }) => {
  await page.goto('?period=c1100&feature=royal.alhambra&lang=en')
  await expect(page.getByRole('heading', { name: 'Sources for c. 1100' })).toBeVisible()
  await expect(page.locator('.sources-section a').first()).toBeVisible()
  await expect(page.getByText('Research state — not approved for publication')).toHaveCount(0)
  await page.goto('?period=c9999&feature=unknown.place&lang=en')
  await openPeriodSelector(page)
  await expect(page.getByRole('slider', { name: 'Historical period' })).toHaveValue('1')
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('resolves a dated pilot place link and returns to it from the map', async ({ page }) => {
  await page.goto('place/mezquita-mayor/?period=c1550&lang=en')
  const church = page.getByRole('heading', { name: 'Cathedral church' })
  await expect(church).toBeVisible()
  await expect(page.getByText(/A plan from 1507/)).toBeVisible()
  await page.getByRole('button', { name: 'Close information panel' }).click()
  await expect(page).toHaveURL(/\/granada-historica\/\?period=c1550&lang=en$/)
  await page.goBack()
  await expect(church).toBeVisible()
})
