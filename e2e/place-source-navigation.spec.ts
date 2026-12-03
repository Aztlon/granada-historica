import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { useLocalBasemap } from './local-basemap'
import ledger from '../data/research/source-coverage.json' with { type: 'json' }
import sources from '../data/sources.json' with { type: 'json' }

test('finds Monaita by alias, opens its source, and selects the gate on the c. 1100 map', async ({ page }) => {
  await useLocalBasemap(page)
  await page.goto('?period=c1100&lang=es')
  const search = page.getByRole('combobox', { name: 'Buscar en la Granada histórica' })
  if (!await search.isVisible()) await page.getByRole('button', { name: 'Buscar en la Granada histórica' }).click()
  await search.fill('Bab al-Unaydar')
  await page.getByRole('option', { name: /Monaita/ }).click()
  const drawer = page.getByRole('dialog', { name: 'Puerta Monaita' })
  const source = drawer.getByRole('button', { name: 'Puerta Monaita', exact: true })
  await expect(drawer.getByText(/El punto señala la puerta conservada/)).toBeVisible()
  await source.click()
  const panel = page.getByRole('dialog', { name: 'Fuentes' })
  const record = panel.locator('[data-source-id="source.granada-monaita"]')
  await expect(record.locator('summary')).toBeFocused()
  await expect(record.getByText('Historia y conservación de la puerta')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(panel).not.toBeVisible()
  await expect(source).toBeFocused()
  await source.click()
  await record.getByRole('button', { name: 'Puerta Monaita · c. 1100' }).click()
  await expect(drawer).toBeVisible()
  await expect(drawer.getByRole('combobox')).toHaveValue('c1100')
  expect(new URL(page.url()).searchParams.get('feature')).toBe('gate.monaita')
  await page.reload()
  await expect(drawer).toBeVisible()
  const canvas = page.locator('.maplibregl-canvas')
  await expect(canvas).toBeVisible()
  await expect(page.locator('.map-status')).toHaveCount(0)
  await drawer.getByRole('button', { name: 'Cerrar el panel informativo' }).click()
  await expect(async () => {
    await canvas.hover()
    await expect(canvas).toHaveCSS('cursor', 'pointer', { timeout: 500 })
  }).toPass({ timeout: 10000 })
  await canvas.click()
  await expect(drawer.getByRole('combobox')).toHaveValue('c1100')
})

async function checkDrawerAccessibility(page: Page) {
  const audit = await new AxeBuilder({ page }).include('.feature-drawer').analyze()
  expect(audit.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([])
}

for (const locale of ['es', 'en'] as const) {
  const es = locale === 'es'
  const searchLabel = es ? 'Buscar en la Granada histórica' : 'Search historical Granada'
  const closeLabel = es ? 'Cerrar el panel informativo' : 'Close information panel'
  const cadastralPoint = es ? /Punto catastral/ : /Cadastral point/
  const wall = es ? 'Muralla de la Placeta de las Escuelas, 1' : 'Excavated wall at 1 Placeta de las Escuelas'
  const workshopSite = es ? 'Horno del Vidrio y Monte de Piedad' : 'Horno del Vidrio and Monte de Piedad'
  const house = es ? 'Casa nazarí' : 'Nasrid house'
  const workshop = es ? 'Taller de vidrio morisco' : 'Morisco glass workshop'

  test(`locates the Escuelas parcel and traces its measured wall to both archaeological reports in ${locale}`, { tag: '@release' }, async ({ page, hasTouch }) => {
    test.slow()
    await useLocalBasemap(page)
    await page.goto(`?period=c1100&lang=${locale}`)
    const search = page.getByRole('combobox', { name: searchLabel })
    if (!await search.isVisible()) await page.getByRole('button', { name: searchLabel }).tap()
    await search.fill('Placeta de las Escuelas')
    if (hasTouch) await page.getByRole('option', { name: wall }).tap()
    else await search.press('Enter')
    const drawer = page.getByRole('dialog', { name: wall })
    if (!hasTouch) {
      await expect(drawer.getByRole('button', { name: closeLabel })).toBeFocused()
      await page.keyboard.press('Tab')
      await expect(drawer.getByRole('combobox')).toBeFocused()
    }
    await expect(drawer.getByText(es ? /8,5 m de tapial/ : /8.5 m of lime-and-stone/)).toContainText(es ? 'siglo XI' : 'eleventh century')
    await expect(drawer.getByText(es ? /El punto localiza la parcela excavada/ : /The point locates the excavation parcel/)).toContainText(es ? 'fuera del solar requiere' : 'beyond the plot is inferred')
    await expect(drawer.getByRole('link', { name: cadastralPoint })).toHaveAttribute('href', /RC=7552005VG4175B/)
    const panel = page.getByRole('dialog', { name: es ? 'Fuentes' : 'Sources', exact: true })
    for (const [title, id] of [
      [/Actividad arqueológica puntual/, 'source.junta-placeta-escuelas-2011'],
      [/Actividad arqueológica preventiva/, 'source.placeta-escuelas-demolicion'],
    ] as const) {
      const citation = drawer.getByRole('button', { name: title })
      if (hasTouch) await citation.tap()
      else await citation.press('Enter')
      const record = panel.locator(`[data-source-id="${id}"]`)
      await expect(record.locator('summary')).toBeFocused()
      const returnToPlace = record.getByRole('button', { name: /Muralla de la Placeta de las Escuelas, 1 · c. 1100/ })
      if (hasTouch) await returnToPlace.tap()
      else await returnToPlace.press('Enter')
      await expect(drawer).toBeVisible()
      expect(new URL(page.url()).searchParams.get('feature')).toBe('site.placeta-escuelas-1')
    }
    await checkDrawerAccessibility(page)
    await drawer.getByRole('combobox').selectOption('c1492')
    const gap = drawer.getByRole('status')
    await expect(gap).toHaveText(es ? 'El atlas aún no documenta este lugar hacia 1492.' : 'The atlas has no documented evidence for this place around 1492.')
    await expect(drawer.locator('.drawer-catalog-links')).toHaveCount(0)
    const recover = drawer.getByRole('button', { name: es ? 'Ver en c. 1100' : 'View in c. 1100' })
    if (hasTouch) await recover.tap()
    else await recover.press('Enter')
    await expect(drawer.getByRole('combobox')).toHaveValue('c1100')
    await page.goBack()
    await expect(gap).toBeVisible()
    await page.goBack()
    await page.reload()
    await expect(drawer.getByRole('combobox')).toHaveValue('c1100')
    const canvas = page.locator('.maplibregl-canvas')
    await expect(canvas).toBeVisible()
    await expect(page.locator('.map-status')).toHaveCount(0)
    await drawer.getByRole('button', { name: closeLabel }).click()
    await expect(drawer).toBeHidden()
    await expect(async () => {
      if (await drawer.isVisible()) return
      if (hasTouch) await canvas.tap({ timeout: 1000 })
      else {
        await canvas.hover({ timeout: 1000 })
        await expect(canvas).toHaveCSS('cursor', 'pointer', { timeout: 500 })
        await canvas.click({ timeout: 1000 })
      }
      await expect(drawer).toBeVisible({ timeout: 500 })
    }).toPass({ timeout: 10000 })

    await drawer.getByRole('combobox').selectOption('c1492')
    await drawer.getByRole('button', { name: closeLabel }).click()
    if (!await search.isVisible()) await page.getByRole('button', { name: searchLabel }).tap()
    await search.fill('Placeta de las Escuelas')
    await expect(page.getByRole('listbox')).toBeVisible()
    await expect(page.getByRole('option', { name: wall })).toHaveCount(0)
  })

  test(`follows one excavation from the Nasrid house to the Morisco glass workshop in ${locale}`, { tag: '@release' }, async ({ page, hasTouch }) => {
    test.slow()
    await useLocalBasemap(page)
    await page.goto(`?period=c1492&lang=${locale}`)
    const search = page.getByRole('combobox', { name: searchLabel })
    if (!await search.isVisible()) await page.getByRole('button', { name: searchLabel }).tap()
    await search.fill('Espino 1')
    if (hasTouch) await page.getByRole('option', { name: workshopSite }).tap()
    else await search.press('Enter')
    const drawer = page.getByRole('dialog', { name: workshopSite })
    const chooser = drawer.getByRole('combobox')
    const citations = drawer.locator('.drawer-catalog-links button')
    await expect(drawer.getByRole('heading', { name: house })).toBeVisible()
    await expect(drawer.getByText(es ? /El pórtico norte/ : /north portico opened/)).toContainText('Espino 1')
    await expect(drawer.getByRole('link', { name: cadastralPoint })).toHaveAttribute('href', /7752510VG4175B$/)
    await expect(citations).toHaveCount(2)
    await chooser.selectOption('c1550')
    await expect(drawer.getByRole('heading', { name: workshop })).toBeVisible()
    await expect(drawer.getByText(es ? /dos hornos cortan/ : /two furnaces cut/)).toContainText(es ? 'mismo par de hornos' : 'same pair of furnaces')
    await expect(drawer.getByRole('link', { name: cadastralPoint })).toHaveAttribute('href', /7752508VG4175B$/)
    await expect(citations).toHaveCount(3)
    await checkDrawerAccessibility(page)
    expect(new URL(page.url()).searchParams.get('feature')).toBe('site.horno-del-vidrio')
    const panel = page.getByRole('dialog', { name: es ? 'Fuentes' : 'Sources', exact: true })
    for (const [title, sourceId] of [
      [/llevadas a cabo/, 'source.horno-vidrio-espino'],
      [/sondeo , Monte de Piedad/, 'source.monte-piedad-hornos'],
    ] as const) {
      const citation = drawer.getByRole('button', { name: title })
      if (hasTouch) await citation.tap()
      else await citation.press('Enter')
      const record = panel.locator(`[data-source-id="${sourceId}"]`)
      await expect(record.locator('summary')).toBeFocused()
      const returnToPlace = record.getByRole('button', { name: 'Horno del Vidrio y Monte de Piedad · c. 1550' })
      if (hasTouch) await returnToPlace.tap()
      else await returnToPlace.press('Enter')
      await expect(chooser).toHaveValue('c1550')
    }
    await page.reload()
    await expect(drawer.getByRole('heading', { name: workshop })).toBeVisible()
    const canvas = page.locator('.maplibregl-canvas')
    await expect(canvas).toBeVisible()
    await expect(page.locator('.map-status')).toHaveCount(0)
    await drawer.getByRole('button', { name: closeLabel }).click()
    await expect(drawer).toBeHidden()
    await expect(async () => {
      if (await drawer.isVisible()) return
      if (hasTouch) await canvas.tap({ timeout: 1000 })
      else await canvas.click({ timeout: 1000 })
      await expect(drawer).toBeVisible({ timeout: 1000 })
    }).toPass({ timeout: 10000 })
    await expect(drawer.getByRole('heading', { name: workshop })).toBeVisible()
    await expect(chooser).toHaveValue('c1550')
    await chooser.selectOption('c1492')
    await expect(drawer.getByRole('heading', { name: house })).toBeVisible()
    await expect(citations).toHaveCount(2)
    await page.goBack()
    await expect(drawer.getByRole('heading', { name: workshop })).toBeVisible()
  })
}

test('locates the city council at the former Madraza and follows the same place back to 1492', async ({ page }) => {
  await useLocalBasemap(page)
  await page.goto('?period=c1550&lang=en')
  const search = page.locator('.search-shell input')
  if (!await search.isVisible()) await page.locator('.mobile-search-button').click()
  await search.fill('Cabildo')
  await page.getByRole('option', { name: /Granada city council .*former Madraza/ }).click()
  const heading = page.getByRole('heading', { name: 'Granada city council (former Madraza)' })
  await expect(heading).toBeVisible()
  await expect(page.getByText(/The point marks the Palacio de la Madraza/)).toBeVisible()
  await expect(page.locator('.map-status')).toHaveCount(0)
  await page.getByRole('button', { name: 'Close information panel' }).click()
  const canvas = page.locator('.maplibregl-canvas')
  await expect(async () => {
    await canvas.click({ timeout: 1000 })
    await expect(heading).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 10000 })
  const period = page.getByRole('combobox', { name: 'Period for this place' })
  await period.selectOption('c1492')
  await expect(page.getByRole('button', { name: 'Sobre el Palacio de la Madraza', exact: true })).toBeVisible()
  expect(new URL(page.url()).searchParams.get('feature')).toBe('religious.madraza-yusufiyya')
  await period.selectOption('c1550')
  await page.reload()
  await expect(heading).toBeVisible()
})

test('finds the four c. 1850 reference points and reopens the Darro excavation from the map', async ({ page }) => {
  await useLocalBasemap(page)
  await page.goto('?period=c1850&lang=en')
  await expect(page.getByText('Evidence window · 1831–1872')).toBeVisible()
  await page.getByRole('button', { name: /1853 · José Contreras/ }).click()
  const catalog = page.getByRole('dialog', { name: 'Sources' })
  await expect(catalog.getByRole('status')).toHaveText('9 sources')
  await expect(catalog.locator('[data-source-id="source.amgr-cartografia-9-1853"] summary')).toBeFocused()
  await catalog.getByRole('button', { name: 'Close sources' }).click()

  const search = page.locator('.search-shell input')
  const places = [
    ['Alcaicería', 'commerce.alcaiceria', '6947305VG4164F'],
    ['Santa Cruz', 'religious.santa-cruz-real', '7245307VG4174E'],
    ['Bib-Rambla', 'urban.plaza-bib-rambla', '6946802VG4164F'],
    ['Reyes Católicos 23', 'water.darro', '7047606VG4174F'],
  ]
  for (const [query, id, parcel] of places) {
    if (!await search.isVisible()) await page.locator('.mobile-search-button').click()
    await search.fill(query)
    await page.getByRole('option').click()
    expect(new URL(page.url()).searchParams.get('feature')).toBe(id)
    await expect(page.getByRole('combobox', { name: 'Period for this place' })).toHaveValue('c1850')
    await expect(page.getByRole('link', { name: /Cadastral reference point/ })).toHaveAttribute('href', new RegExp(parcel + '$'))
    await page.getByRole('button', { name: 'Close information panel' }).click()
  }
  await expect(page.locator('.map-status')).toHaveCount(0)
  await expect(async () => {
    await page.locator('.maplibregl-canvas').click({ timeout: 1000 })
    await expect(page.getByRole('heading', { name: /Darro vault/ })).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 10000 })
  await page.reload()
  await expect(page.getByText(/section from Plaza del Carmen to Puente del Carbón was completed in 1858/)).toBeVisible()
})

test('opens audited c. 1550 claims for a candidate and a geometry-deferred place in the public map', async ({ page }) => {
  await useLocalBasemap(page)
  await page.goto('?period=c1550&lang=en')
  await page.getByRole('button', { name: 'Layers', exact: true }).click()
  const counts = page.locator('#layer-panel .category-count')
  await expect(counts.first()).toBeVisible()
  expect((await counts.allTextContents()).reduce((sum, count) => sum + Number(count), 0)).toBe(2)
  await page.keyboard.press('Escape')
  for (const [place, id] of [
    ['royal.palace-charles-v', 'source.alhambra-charles-v-palace'],
    ['royal.casa-castril', 'source.granada-casa-castril'],
  ] as const) {
    await page.goto(`?period=c1550&feature=${place}&lang=en`)
    const drawer = page.locator('.feature-drawer')
    const source = sources.find(s => s.id === id)!
    const claim = ledger.reviews[id].associations.find(a => a.place_ids.includes(place) && a.stop_ids.includes('c1550'))!
    await expect(drawer.getByRole('heading', { name: 'Sources for c. 1550' })).toBeVisible()
    await expect(drawer.locator('.period-feature-details')).toHaveCount(0)
    await drawer.getByRole('button', { name: source.title, exact: true }).click()
    const record = page.locator(`details[open][data-source-id="${id}"]`)
    const evidence = record.locator('.catalog-evidence').filter({ hasText: claim.supports })
    await expect(evidence.getByText(claim.locator, { exact: true })).toBeVisible()
    await expect(evidence.getByText(claim.uncertainty, { exact: true })).toBeVisible()
    await expect(record.getByRole('link', { name: 'Open source record' })).toHaveAttribute('href', source.url)
  }
})

test('whole-catalog navigation selects the named place at the chosen year and leaves area evidence scoped', async ({ page }) => {
  await page.goto('?period=c1800&lang=en')
  await page.getByRole('button', { name: 'Sources', exact: true }).click()
  const panel = page.getByRole('dialog', { name: 'Sources' })
  await panel.getByRole('radio', { name: 'Whole catalog' }).check()
  const search = panel.getByRole('searchbox')
  await search.fill('roman punzon 4107')
  const study = panel.locator('[data-source-id="source.roman-eliberri"]')
  await study.locator('summary').click()
  await expect(study.getByText('Eliberri y colina del actual Albaicín')).toBeVisible()
  await expect(study.getByRole('button')).toHaveCount(0)
  await search.fill('Monaita')
  const record = panel.locator('[data-source-id="source.granada-monaita"]')
  await record.locator('summary').click()
  await record.getByRole('button', { name: 'Puerta Monaita · c. 1100' }).click()
  await expect(page.getByRole('combobox', { name: 'Period for this place' })).toHaveValue('c1100')
  await expect(page.getByText(/The point marks the surviving gate/)).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('slider')).toHaveValue('3')
  expect(new URL(page.url()).searchParams.has('feature')).toBe(false)
})
