import { z } from 'zod'
import type { PeriodDefinition } from '../src/data/periodSchema.ts'
import { featureIdSchema, periodIdSchema, sourceIdSchema } from '../src/data/schema.ts'

const label = z.string().trim().min(1)
const year = z.number().int()
const range = z.tuple([year, year]).refine(([start, end]) => start <= end, 'Reversed historical range')
// A named phase can support an explicitly selected stop without inventing precise years.
const phaseStops = {
  medieval_granada: ['c1100', 'c1492'],
  zirid: ['c1100'],
  nasrid: ['c1492'],
  post_conquest: ['c1550', 'c1600'],
  mid_sixteenth_century: ['c1550'],
  turn_of_seventeenth_century: ['c1600'],
}
const association = z.strictObject({
  stop_ids: z.array(periodIdSchema).default([]),
  role: z.enum(['place', 'area', 'context', 'modern_reference', 'research_notice']),
  represented_dates: label.nullable(),
  historical_basis: z.array(z.union([year, range, z.enum(Object.keys(phaseStops) as (keyof typeof phaseStops)[])])).min(1).optional(),
  context_for: z.record(periodIdSchema, label).optional(),
  follow_up: z.strictObject({ date: label.optional(), location: label.optional() }).optional(),
  place_ids: z.array(featureIdSchema),
  geographic_scope: label,
  supports: label,
  locator: label,
  uncertainty: label,
})
const reviewSchema = z.discriminatedUnion('status', [
  z.strictObject({ status: z.literal('pending'), associations: z.array(association) }),
  z.strictObject({ status: z.literal('audited'), associations: z.array(association).min(1) }),
  z.strictObject({ status: z.literal('held'), reason: label, associations: z.array(association) }),
])
const ledgerSchema = z.strictObject({
  candidate_windows: z.record(periodIdSchema, range),
  baseline_source_ids: z.array(sourceIdSchema).length(150),
  reviews: z.record(sourceIdSchema, reviewSchema),
})

export function validateSourceLedger(raw: unknown, registered: Set<string>, places: ReadonlyMap<string, string>, periods: PeriodDefinition[]) {
  const ledger = ledgerSchema.parse(raw)
  const windows = new Map(periods.map(p => [p.id, [p.evidence_window.from_year, p.evidence_window.to_year]]))
  for (const [stop, [start, end]] of Object.entries(ledger.candidate_windows)) {
    const circa = Number(stop.slice(1))
    if (windows.has(stop) || circa < start || circa > end) throw new Error(`Invalid candidate window: ${stop}`)
    windows.set(stop, [start, end])
  }
  if (new Set(ledger.baseline_source_ids).size !== ledger.baseline_source_ids.length) throw new Error('Duplicate coverage baseline ID')
  for (const id of [...ledger.baseline_source_ids, ...Object.keys(ledger.reviews)]) {
    if (!registered.has(id)) throw new Error(`Unknown coverage source: ${id}`)
  }
  const supported = new Set<string>()
  for (const [id, review] of Object.entries(ledger.reviews)) {
    for (const [index, a] of review.associations.entries()) {
      const location = `${id}.associations[${index}]`
      const exact = a.represented_dates?.match(/^(\d{3,4})(?:\s*[-–]\s*(\d{3,4}))?$/)
      if (exact) {
        const from = Number(exact[1])
        const to = Number(exact[2] ?? exact[1])
        if (from > to) throw new Error(`${location}: reversed represented dates`)
        if (a.historical_basis && !a.historical_basis.some(date =>
          Array.isArray(date) ? date[0] === from && date[1] === to : date === from && from === to)) {
          throw new Error(`${location}: represented dates disagree with historical basis`)
        }
      }
      if (new Set(a.stop_ids).size !== a.stop_ids.length || new Set(a.place_ids).size !== a.place_ids.length) {
        throw new Error(`${location}: duplicate period or place`)
      }
      for (const place of a.place_ids) {
        if (!places.has(place)) throw new Error(`${location}: unknown place ${place}`)
      }
      for (const stop of Object.keys(a.context_for ?? {})) {
        if (!a.stop_ids.includes(stop)) throw new Error(`${location}: unused contextual link to ${stop}`)
      }
      for (const stop of a.stop_ids) {
        const window = windows.get(stop)
        if (!window) throw new Error(`${location}: unknown stop ${stop}`)
        if (!a.represented_dates || !a.historical_basis || a.role === 'research_notice' || a.role === 'modern_reference') {
          throw new Error(`${location}: ${stop} requires represented historical evidence`)
        }
        const overlaps = a.historical_basis.some(date => {
          if (typeof date === 'string') return phaseStops[date].includes(stop)
          const [start, end] = typeof date === 'number' ? [date, date] : date
          return start <= window[1] && end >= window[0]
        })
        if (!overlaps && !a.context_for?.[stop]) throw new Error(`${location}: historical dating does not support ${stop}`)
        if (review.status === 'audited') supported.add(stop)
      }
    }
  }
  for (const p of periods) {
    if (p.source_access === 'public' && !supported.has(p.id)) throw new Error(`No audited source supports ${p.id}`)
  }
  return ledger
}
