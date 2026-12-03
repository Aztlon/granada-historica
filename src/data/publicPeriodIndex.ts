import type { Locale } from './pilotSchema'
import type { PublicPeriodState } from './publicPeriodSchema'
import type { AtlasMapFeature } from './schema'

export function indexPublicPeriods(records: PublicPeriodState[], baseline: ReadonlyMap<string, AtlasMapFeature['geometry']>, baselinePeriod: string) {
  const states = new Map<string, Map<string, PublicPeriodState>>()
  const names = new Map<string, PublicPeriodState['name']>()
  for (const record of records) {
    if (record.period_id === baselinePeriod && baseline.has(record.place_id))
      throw new Error(`Duplicate baseline reconstruction: ${record.place_id}`)
    const period = states.get(record.period_id) ?? new Map<string, PublicPeriodState>()
    if (period.has(record.place_id)) throw new Error(`Duplicate public state: ${record.period_id}/${record.place_id}`)
    period.set(record.place_id, record)
    states.set(record.period_id, period)
    names.set(record.place_id, record.name)
  }

  function resolveGeometry(record: Extract<PublicPeriodState, { state: 'mapped' }>) {
    const visited = new Set([record.period_id])
    let geometry = record.geometry
    while ('reuse_from' in geometry) {
      const period = geometry.reuse_from
      if (visited.has(period)) throw new Error(`Circular geometry reference for ${record.place_id}`)
      visited.add(period)
      const other = states.get(period)?.get(record.place_id)
      const previous = (period === baselinePeriod ? baseline.get(record.place_id) : undefined)
        ?? (other?.state === 'mapped' ? other.geometry : undefined)
      if (!previous) throw new Error(`Missing approved geometry for ${record.place_id} at ${period}`)
      geometry = previous
    }
    return geometry
  }

  const variants = new Map<PublicPeriodState, AtlasMapFeature['geometry']>()
  for (const record of records) {
    if (record.state === 'mapped') variants.set(record, resolveGeometry(record))
  }
  function features(periodId: string, locale: Locale): AtlasMapFeature[] {
    const result: AtlasMapFeature[] = []
    for (const record of states.get(periodId)?.values() ?? []) {
      const geometry = variants.get(record)
      if (record.state !== 'mapped' || !geometry) continue
      result.push({
        type: 'Feature', id: record.place_id, geometry,
        properties: {
          name: record.name[locale], aliases: record.aliases, historical_name: null, modern_name: null,
          modern_search_terms: [record.name.es, record.name.en, ...Object.values(record.mapped_detail ?? {})], category: record.category,
          subtype: record.subtype, confidence: { location: record.confidence },
          ...(record.covered_parts && { covered_parts: record.covered_parts }),
        },
      })
    }
    return result
  }
  return { states, names, features }
}
