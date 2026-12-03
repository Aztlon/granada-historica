import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { z } from 'zod'
import registry from '../data/sources.json' with { type: 'json' }
import audit from '../data/research/c1550/geometry-audit.json' with { type: 'json' }
import review from '../data/research/c1550/m10.5-candidate.json' with { type: 'json' }
import register from '../data/research/continuity-register.json' with { type: 'json' }
import publicStates from '../data/periods/public-states.json' with { type: 'json' }
import { buildSourceIndexes, getSourceCoverage } from './place-period-sources'

const stops = ['c1100', 'c1550', 'c1800', 'c1850'] as const
const text = z.string().trim().min(1)
const entrySchema = z.strictObject({
  existence: z.enum(['attested', 'uncertain', 'later_phase', 'removed', 'replaced', 'period_specific_model',
    'research_assessment', 'dated_association', 'open']),
  extent: z.enum(['approved_geometry', 'reference_point', 'partial_evidence', 'candidate_in_review', 'phase_inapplicable', 'no_dated_attestation', 'extent_unresolved']),
  finding: text.optional(),
  finding_source_id: text.optional(),
  extent_note: text.optional(),
  audited_source_ids: z.array(text).optional(),
  public_reference_source_id: text.optional(),
  candidate_variant_id: text.optional(),
  candidate_audit_status: text.optional(),
  m10_5_decision: text.optional(),
  next_source_id: text,
  question: text,
})
const { places, spatial_batches: batches } = z.strictObject({
  places: z.record(text, z.strictObject({
    origin: z.enum(['c1492_reconstruction', 'additional_place']),
    periods: z.record(text, entrySchema),
  })),
  spatial_batches: z.record(text, z.strictObject({ period_id: z.enum(stops), place_ids: z.array(text).min(3).max(5) })),
}).parse(register)

function readLayers(directory: string) {
  const layer = z.object({ features: z.array(z.object({ id: text, properties: z.object({ geometry_variant_id: text.optional() }) })) })
  return ['points', 'lines', 'areas'].flatMap(kind => {
    const url = new URL(`../data/${directory}/${kind}.geojson`, import.meta.url)
    return layer.parse(JSON.parse(readFileSync(url, 'utf8'))).features
  })
}

const baseline = new Set(readLayers('periods/c1492').map(f => f.id))
const variants = new Map(readLayers('research/c1550').map(f => [f.id, f.properties.geometry_variant_id]))
const auditById = new Map(audit.map(a => [a.feature_id, a.status]))
const decisionById = new Map(review.inventory_decisions.map(d => [d.feature_id, d.decision]))
const sources = new Set(registry.map(s => s.id))
const coverage = getSourceCoverage()
const approved = new Set(publicStates.filter(s => s.state === 'mapped').map(s => `${s.place_id}/${s.period_id}`))
for (const state of publicStates) assert.ok(places[state.place_id]?.periods[state.period_id], `Missing public record: ${state.place_id}/${state.period_id}`)
const { places: indexed } = buildSourceIndexes(coverage)
const periods = coverage.periods.periods
for (const id of baseline) {
  for (const stop of stops) assert.ok(places[id]?.periods[stop], `Missing baseline entry: ${id}/${stop}`)
}
for (const id of variants.keys()) assert.ok(places[id]?.periods.c1550, `Missing c1550 candidate: ${id}`)
for (const [id, place] of Object.entries(indexed)) {
  for (const stop of stops) {
    if (place.periods[stop]) assert.ok(places[id]?.periods[stop], `Missing audited place: ${id}/${stop}`)
  }
}
for (const [id, place] of Object.entries(places)) {
  assert.ok(coverage.placeNames.has(id), `Unknown place: ${id}`)
  assert.equal(place.origin === 'c1492_reconstruction', baseline.has(id), id)
  for (const [stop, entry] of Object.entries(place.periods)) {
    const key = `${id}/${stop}`
    const period = periods.find(p => p.id === stop)
    assert.ok(period, key)
    const marker = period.located_sites?.find(site => site.place_id === id)
    const expectedSources = indexed[id]?.periods[stop] ?? []
    assert.deepEqual([...(entry.audited_source_ids ?? [])].sort(), [...expectedSources].sort(), key)
    for (const ref of [entry.next_source_id, entry.finding_source_id].filter(ref => ref !== undefined)) {
      assert.ok(sources.has(ref), `Unregistered source: ${ref} in ${key}`)
    }
    assert.equal(entry.public_reference_source_id, marker?.source_id, key)
    assert.equal(entry.candidate_variant_id, stop === 'c1550' ? variants.get(id) : undefined, key)
    assert.equal(entry.candidate_audit_status, stop === 'c1550' ? auditById.get(id) : undefined, key)
    assert.equal(entry.m10_5_decision, stop === 'c1550' ? decisionById.get(id) : undefined, key)
    if (entry.existence === 'dated_association') assert.ok(expectedSources.length, key)
    else if (entry.existence === 'research_assessment') assert.ok(entry.candidate_variant_id, key)
    else if (entry.existence !== 'open') assert.ok((entry.finding && entry.finding_source_id) || marker, key)
    if (entry.extent === 'partial_evidence') assert.ok(entry.extent_note && entry.finding_source_id, key)
    if (entry.extent === 'no_dated_attestation') {
      assert.equal(entry.existence, 'open', key)
      assert.equal(expectedSources.length, 0, key)
      assert.ok(entry.extent_note, key)
    }
    if (entry.extent === 'extent_unresolved') {
      assert.notEqual(entry.existence, 'open', key)
      assert.ok(entry.extent_note && (entry.finding_source_id || expectedSources.length), key)
    }
    if (entry.extent === 'reference_point') assert.ok(marker, key)
    assert.equal(entry.extent === 'approved_geometry', approved.has(key), key)
    if (!approved.has(key)) assert.equal(entry.extent === 'candidate_in_review', Boolean(entry.candidate_variant_id), key)
  }
}
assert.equal(Object.keys(batches).length, stops.length)
stops.forEach((stop, i) => {
  const batch = batches[`6c${i + 1}`]
  assert.equal(batch?.period_id, stop)
  assert.equal(new Set(batch.place_ids).size, batch.place_ids.length)
  for (const id of batch.place_ids) assert.ok(places[id]?.periods[stop], `Missing batch place: ${id}/${stop}`)
})
const total = Object.values(places).reduce((sum, p) => sum + Object.keys(p.periods).length, 0)
console.log(`Continuity register verified: ${baseline.size * stops.length} baseline comparisons, ${total} entries, ${variants.size} linked candidates, ${stops.length} spatial batches.`)
