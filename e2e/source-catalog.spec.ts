import { openPeriodSelector } from './open-period-selector'
import { expect, test } from '@playwright/test'
import { useLocalBasemap } from './local-basemap'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'
import geometryAudit from '../data/geometry-audit-periods.json' with { type: 'json' }
import publicStates from '../data/periods/public-states.json' with { type: 'json' }
import ledger from '../data/research/source-coverage.json' with { type: 'json' }
import sources from '../data/sources.json' with { type: 'json' }
import registry from '../data/periods.json' with { type: 'json' }

test.beforeEach(async ({ page }) => { await useLocalBasemap(page) })

for (const locale of ['es', 'en'] as const) {
  test(`opens the dated Dalmau surveys and council index from the map in ${locale}`, { tag: '@release' }, async ({ page, hasTouch }) => {
    test.slow()
    await page.goto(`?lang=${locale}`)
    await openPeriodSelector(page)
    await page.getByRole('button', { name: 'c. 1800', exact: true }).click()
    const records = page.getByRole('list', { name: locale === 'es' ? 'Fichas de archivo' : 'Archive records' })
    const panel = page.getByRole('dialog', { name: locale === 'es' ? 'Fuentes' : 'Sources' })
    const examples = [
      { id: 'source.amgr-cartografia-3-1796', label: { es: '1796 · Plano de la ciudad', en: '1796 · City plan' },
        dates: '1796', scope: 'Ciudad de Granada, ámbito urbano del plano de Dalmau.' },
      { id: 'source.amgr-cartografia-6-1819', label: { es: '1819 · Ciudad y término municipal', en: '1819 · City and municipal territory' },
        dates: '1819', scope: 'Ciudad y término municipal de Granada, incluidos los pagos del término.' },
      { id: 'source.granada-archive-cabildo-index', label: { es: '1800–1810 · Índice de actas del Cabildo', en: '1800–1810 · Council minutes index' },
        dates: 'Índices disponibles para 1497–1618 y 1800–1810', scope: 'Municipio de Granada, acuerdos del Cabildo' },
    ]
    for (const { id, label, dates, scope } of examples) {
      const opener = records.getByRole('button', { name: label[locale], exact: true })
      if (hasTouch) await opener.tap()
      else {
        await opener.focus()
        await page.keyboard.press('Enter')
      }
      const record = panel.locator(`details[open][data-source-id="${id}"]`)
      await expect(record.locator('summary')).toBeFocused()
      await expect(record.getByText(dates, { exact: true })).toBeVisible()
      await expect(record.getByText(scope, { exact: true })).toBeVisible()
      await expect(record.getByText(scope, { exact: true })).toHaveAttribute('lang', 'es')
      await expect(record.getByRole('link')).toHaveAttribute('href', sources.find(source => source.id === id)!.url)
      if (id === 'source.amgr-cartografia-3-1796') {
        const audit = await new AxeBuilder({ page }).include('.catalog-panel').analyze()
        expect(audit.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([])
      }
      if (hasTouch) await panel.getByRole('button', { name: locale === 'es' ? 'Cerrar fuentes' : 'Close sources' }).tap()
      else {
        await page.keyboard.press('Tab')
        await expect(record.getByRole('link')).toBeFocused()
        await page.keyboard.press('Escape')
      }
      await expect(opener).toBeFocused()
      await expect(page).toHaveURL(/period=c1800/)
    }
    await page.getByRole('button', { name: 'c. 1492', exact: true }).click()
    await expect(records).toHaveCount(0)
  })
}

test('lists each audited work once across the whole catalog and each map stop', { tag: '@release' }, async ({ page }) => {
  const audited = Object.entries(ledger.reviews).filter(([, review]) => review.status === 'audited')
  const registered = new Set(sources.map(source => source.id))
  for (const [id] of audited) expect(registered.has(id), id).toBe(true)
  await page.goto('?lang=en')
  const trigger = page.getByRole('button', { name: 'Sources', exact: true })
  const panel = page.getByRole('dialog', { name: 'Sources' })
  const records = panel.locator('[data-source-id]')
  const contents = () => records.evaluateAll(rows => rows.map(row => ({
    id: row.getAttribute('data-source-id'),
    claims: Array.from(row.querySelectorAll('.catalog-evidence dt'))
      .filter(field => field.textContent === 'What it documents')
      .map(field => field.nextElementSibling?.textContent).sort(),
  })).sort((a, b) => a.id!.localeCompare(b.id!)))
  const expectedContents = (stop?: string) => audited.map(([id, review]) => ({
    id, claims: review.associations.filter(a => !stop || a.stop_ids.includes(stop)).map(a => a.supports).sort(),
  })).filter(row => row.claims.length).sort((a, b) => a.id.localeCompare(b.id))
  await openPeriodSelector(page)
  for (const stop of registry.periods.filter(p => p.source_access === 'public')) {
    await page.getByRole('button', { name: stop.short_label.en, exact: true }).click()
    await trigger.click()
    const expected = expectedContents(stop.id)
    await expect(panel.getByRole('status')).toHaveText(`${expected.length} sources`)
    expect(await contents(), stop.id).toEqual(expected)
    if (stop.id === registry.default_period_id) {
      await panel.getByRole('radio', { name: 'Whole catalog' }).check()
      await expect(panel.getByRole('status')).toHaveText(`${audited.length} sources`)
      expect(await contents()).toEqual(expectedContents())
    }
    await panel.getByRole('button', { name: 'Close sources' }).click()
    await expect(trigger).toBeFocused()
  }
})

test('reconciles mapped places and reports dated associations awaiting a slider stop', { tag: '@release' }, async ({ page }, testInfo) => {
  test.skip(process.env.RECONCILE_SOURCES !== '1' && !testInfo.config.metadata.liveAtlas, 'Run with npm run sources:reconcile or npm run test:e2e:live')
  const entries = Object.entries(ledger.reviews).filter(([, r]) => r.status === 'audited')
    .flatMap(([source, r]) => r.associations.map(a => ({ source, ...a })))
  const publicStops = registry.periods.filter(p => p.source_access === 'public')
  const stopIds = new Set([...entries.flatMap(a => a.stop_ids), ...publicStops.map(p => p.id)])
  await page.goto('?lang=en')
  await openPeriodSelector(page)
  for (const id of [...stopIds].sort()) {
    const associations = entries.filter(a => a.stop_ids.includes(id))
    const works = new Set(associations.map(a => a.source))
    const places = new Set(associations.flatMap(a => a.place_ids))
    const stop = publicStops.find(p => p.id === id)
    const links = new Set(associations.flatMap(a => a.place_ids.map(place => a.source + ' → ' + place)))
    const counts = `${id}: ${works.size} works, ${places.size} linked places, ${links.size} source–place links`
    if (!stop) {
      await expect(page.getByRole('button', { name: `c. ${id.slice(1)}`, exact: true })).toHaveCount(0)
      console.log(counts + ' (catalog only)')
      for (const source of works) {
        const index = ledger.baseline_source_ids.indexOf(source)
        const batch = index < 0 ? 'new source' : `batch ${Math.floor(index / 10) + 1}`
        const sourcePlaces = associations.filter(a => a.source === source).flatMap(a => a.place_ids)
        console.log(`  ${batch} · ${source} → ${[...new Set(sourcePlaces)].join(", ") || "period filter only"}`)
      }
      continue
    }
    const reviewed = new Set<string>()
    if (stop.status === 'published') {
      const verified = new Set(geometryAudit.filter(a => a.period_id === id && a.status === 'verified').map(a => a.feature_id))
      for (const layer of ['points', 'lines', 'areas']) {
        const path = `data/periods/${id}/${layer}.geojson`
        const { features } = JSON.parse(readFileSync(path, 'utf8'))
        for (const feature of features) {
          if (verified.has(feature.id) && feature.properties.publication_status === 'publishable') reviewed.add(feature.id)
        }
      }
    }
    for (const state of publicStates) if (state.period_id === id && state.state === 'mapped') reviewed.add(state.place_id)
    const mapped = new Set([...reviewed, ...(stop.located_sites ?? []).map(site => site.place_id)])
    await page.getByRole('button', { name: stop.short_label.en, exact: true }).click()
    await page.getByRole('button', { name: 'Layers', exact: true }).click()
    const categories = page.locator('#layer-panel .category-count')
    await expect(categories.first()).toBeVisible()
    const mapTotal = (await categories.allTextContents()).reduce((sum, count) => sum + Number(count), 0)
    expect(mapTotal, id).toBe(mapped.size)
    console.log(counts + `, ${mapTotal} mapped places, ${reviewed.size} reviewed geometries`)
    await page.keyboard.press('Escape')
  }
})

test('finds a city survey and an unlocated study by their citations and represented dates', async ({ page }) => {
  await page.goto('?period=c1800&lang=es')
  await page.getByRole('button', { name: 'Fuentes', exact: true }).click()
  const panel = page.getByRole('dialog', { name: 'Fuentes' })
  const search = panel.getByRole('searchbox', { name: 'Buscar fuentes' })
  await search.fill('dalmau 1796')
  const plan = panel.locator('[data-source-id="source.amgr-cartografia-3-1796"]')
  await plan.locator('summary').click()
  await expect(plan.getByText('1796', { exact: true })).toBeVisible()
  await expect(plan.getByText(/registro 3, signatura 00.000.01/).first()).toBeVisible()
  await expect(plan.getByText('Ciudad de Granada, ámbito urbano del plano de Dalmau.')).toBeVisible()
  await expect(plan.getByRole('link', { name: 'Abrir la fuente' })).toHaveAttribute('href',
    sources.find(s => s.id === 'source.amgr-cartografia-3-1796')!.url)

  await search.fill('roman punzon 4107')
  await expect(panel.getByRole('status')).toHaveText('0 fuentes')
  await panel.getByRole('radio', { name: 'Catálogo completo' }).check()
  await expect(panel.getByRole('status')).toHaveText('1 fuente')
  const study = panel.locator('[data-source-id="source.roman-eliberri"]')
  await study.locator('summary').click()
  await expect(study.getByText('Siglos IV–VIII d. C.')).toBeVisible()
  await expect(study.getByText('Fecha de publicación · 2014')).toBeVisible()
  await expect(study.getByText('Eliberri y colina del actual Albaicín')).toBeVisible()
  await expect(study.getByRole('link')).toHaveAttribute('href', 'https://doi.org/10.30827/cpag.v24i0.4107')
  const audit = await new AxeBuilder({ page }).include('.catalog-panel').analyze()
  expect(audit.violations).toEqual([])
  await page.keyboard.press('Escape')
  await expect(panel).not.toBeVisible()
  await openPeriodSelector(page)
  await expect(page.getByRole('slider', { name: 'Periodo histórico' })).toHaveValue('3')
})

test('shows only the relevant evidence for a work that documents two building phases', async ({ page }) => {
  await page.goto('?period=c1550&lang=en')
  await page.getByRole('button', { name: 'Sources', exact: true }).click()
  const panel = page.getByRole('dialog', { name: 'Sources' })
  await panel.getByRole('searchbox').fill('chancilleria')
  const record = panel.locator('[data-source-id="source.granada-chancilleria"]')
  await record.locator('summary').click()
  await expect(record.getByText('Desde 1505; patio hacia 1540')).toBeVisible()
  await expect(record.getByText('1587, diseño de la fachada')).toHaveCount(0)
  await panel.getByRole('radio', { name: 'Whole catalog' }).check()
  await expect(record.getByText('1587, diseño de la fachada')).toBeVisible()
})
