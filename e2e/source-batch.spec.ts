import { expect, test } from '@playwright/test'
import { useLocalBasemap } from './local-basemap'
import ledger from '../data/research/source-coverage.json' with { type: 'json' }
import sources from '../data/sources.json' with { type: 'json' }
import entities from '../data/entities.json' with { type: 'json' }
import candidates from '../data/research/c1550-inventory.json' with { type: 'json' }
import registry from '../data/periods.json' with { type: 'json' }

const publicStops = new Set(registry.periods.filter(p => p.source_access === 'public').map(p => p.id))
const names = new Map(entities.entities.map(entity => [entity.id, entity.canonical_name]))
for (const place of candidates.candidate_entities) names.set(place.proposed_id, place.canonical_name)
for (const period of registry.periods) {
  for (const site of period.located_sites ?? []) {
    if ('excavation' in site && site.excavation) names.set(site.place_id, site.excavation.name.es)
  }
}

test.beforeEach(async ({ page }) => { await useLocalBasemap(page) })

const fullCatalog = process.env.RECONCILE_SOURCES === '1'
const firstBatch = ledger.baseline_source_ids.slice(0, 10)
for (const source of sources.filter(source => fullCatalog || firstBatch.includes(source.id))) {
  const { id } = source
  const review = ledger.reviews[id as keyof typeof ledger.reviews]
  if (review?.status !== 'audited') continue
  const index = ledger.baseline_source_ids.indexOf(id)
  const batch = index < 0 ? 'new sources' : `batch ${String(1 + Math.floor(index / 10)).padStart(2, '0')}`
  test(`${batch} exposes every audited association for ${id}`, async ({ page }) => {
    // One case follows every source/place round trip for this work.
    test.slow()
    expect(review?.status, `${id} requires an audit or a documented hold`).toBe('audited')
    await page.goto('?period=c1800&lang=en')
    await page.getByRole('button', { name: 'Sources', exact: true }).click()
    const panel = page.getByRole('dialog', { name: 'Sources' })
    const record = panel.locator(`[data-source-id="${id}"]`)
    const wholeCatalog = panel.getByRole('radio', { name: 'Whole catalog' })
    await wholeCatalog.check()
    await panel.getByRole('searchbox').fill(id)
    await record.locator('summary').click()
    if (source.url) await expect(record.getByRole('link', { name: 'Open source record' })).toHaveAttribute('href', source.url)
    else await expect(record.getByText(`Identifier · ${source.identifier}`, { exact: true })).toBeVisible()
    await expect(record.locator('.catalog-evidence')).toHaveCount(review.associations.length)
    for (const entry of review.associations) {
      const evidence = record.locator('.catalog-evidence').filter({
        has: page.getByText(entry.supports, { exact: true }),
      })
      const field = (name: string) => evidence.getByText(name, { exact: true }).locator('+ dd')
      await expect(field('Source locator')).toHaveText(entry.locator)
      await expect(field('Geographic scope')).toHaveText(entry.geographic_scope)
      await expect(field('Represented dates')).toHaveText(entry.represented_dates ?? 'Undetermined')
      await expect(field('Limits of the evidence')).toHaveText(entry.uncertainty)
      const activeStops = entry.stop_ids.filter(stop => publicStops.has(stop))
      await expect(evidence.getByRole('button')).toHaveCount(activeStops.length * entry.place_ids.length)
      if (entry.stop_ids.length) {
        await expect(field('Associated periods')).toHaveText(entry.stop_ids.map(stop =>
          `c. ${stop.slice(1)}${publicStops.has(stop) ? '' : ' (catalog only)'}`).join(' · '))
      }
      for (const placeId of entry.place_ids) {
        const name = names.get(placeId)!
        if (!activeStops.length) await expect(evidence.locator('.catalog-place-list').getByText(name, { exact: true })).toBeVisible()
        for (const stop of activeStops) {
          await test.step(`${id} ↔ ${placeId} at ${stop}`, async () => {
            const link = evidence.getByRole('button', { name: `${name} · c. ${stop.slice(1)}`, exact: true })
            await link.click()
            await expect(panel).not.toBeVisible()
            const url = new URL(page.url())
            expect(url.searchParams.get('feature')).toBe(placeId)
            expect(url.searchParams.get('period')).toBe(stop)
            await page.locator('.drawer-catalog-links').getByRole('button', { name: source.title, exact: true }).click()
            await expect(record.locator('summary')).toBeFocused()
            await expect(link).toBeVisible()
            await wholeCatalog.check()
          })
        }
      }
    }
  })
}
