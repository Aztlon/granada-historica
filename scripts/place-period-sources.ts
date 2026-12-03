import entities from '../data/entities.json' with { type: 'json' }
import registry from '../data/periods.json' with { type: 'json' }
import candidates from '../data/research/c1550-inventory.json' with { type: 'json' }
import coverage from '../data/research/source-coverage.json' with { type: 'json' }
import sources from '../data/sources.json' with { type: 'json' }
import type { CatalogAssociation, GeometryAuditEntry, HistoricalFeature } from '../src/data/schema.ts'
import { periodRegistrySchema, type PeriodDefinition } from '../src/data/periodSchema.ts'
import { validateSourceLedger } from './source-ledger.ts'

export function getSourceCoverage() {
  const periods = periodRegistrySchema.parse(registry)
  const placeNames = new Map(entities.entities.map(entity => [entity.id, entity.canonical_name]))
  for (const candidate of candidates.candidate_entities) {
    placeNames.set(candidate.proposed_id, candidate.canonical_name)
  }
  for (const period of periods.periods) {
    for (const site of period.located_sites ?? []) {
      if ('excavation' in site && site.excavation) placeNames.set(site.place_id, site.excavation.name.es)
    }
  }
  const registered = new Set(sources.map(source => source.id))
  if (registered.size !== sources.length) throw new Error('Duplicate source ID in registry')
  const ledger = validateSourceLedger(coverage, registered, placeNames, periods.periods)
  return { ledger, periods, placeNames }
}

export function buildSourceIndexes({ ledger, periods, placeNames } = getSourceCoverage()) {
  const publicStops = new Set(periods.periods.filter(p => p.source_access === 'public' || p.status === 'published').map(p => p.id))
  const places: Record<string, { name: string; periods: Record<string, string[]> }> = {}
  const catalog: Record<string, CatalogAssociation[]> = {}
  for (const [sourceId, review] of Object.entries(ledger.reviews)) {
    if (review.status !== 'audited') continue
    catalog[sourceId] = []
    for (const association of review.associations) {
      const relatedPlaces = association.place_ids.map(id => {
        const name = placeNames.get(id)
        if (!name) throw new Error(`Unknown place for ${sourceId}: ${id}`)
        return { id, name }
      })
      const stops = association.stop_ids
      catalog[sourceId].push({
        role: association.role,
        stop_ids: stops,
        represented_dates: association.represented_dates,
        places: relatedPlaces,
        geographic_scope: association.geographic_scope,
        supports: association.supports,
        locator: association.locator,
        uncertainty: association.uncertainty,
      })
      for (const period of stops.filter(id => publicStops.has(id))) {
        for (const { id: placeId, name } of relatedPlaces) {
          const place = places[placeId] ??= { name, periods: {} }
          const ids = place.periods[period] ??= []
          if (!ids.includes(sourceId)) ids.push(sourceId)
        }
      }
    }
  }
  return { places, catalog, periods }
}

export function validateMapReferences(
  periods: PeriodDefinition[], { places, catalog }: Pick<ReturnType<typeof buildSourceIndexes>, 'places' | 'catalog'>,
  features: ReadonlyMap<string, HistoricalFeature>, audits: GeometryAuditEntry[],
) {
  const errors: string[] = []
  const verified = new Set(audits.filter(entry => entry.status === 'verified').map(entry => entry.feature_id))
  for (const period of periods) {
    for (const source of period.featured_sources ?? []) {
      if (!catalog[source.source_id]?.some(entry => entry.stop_ids.includes(period.id))) {
        errors.push(`  - ${period.id}: la fuente destacada ${source.source_id} requiere una asociación auditada con este periodo.`)
      }
    }
    for (const site of period.located_sites ?? []) {
      const feature = features.get(site.place_id)
      if (!places[site.place_id]?.periods[period.id]?.includes(site.source_id)) {
        errors.push(`  - ${period.id}: falta una fuente auditada para ${site.place_id} (${site.source_id}).`)
      }
      if (site.excavation) {
        if (feature) errors.push(`  - ${period.id}: la excavación ${site.place_id} debe tener su propia identidad.`)
      } else if (!site.point_use?.parcel && (feature?.geometry.type !== 'Point' || feature.properties.publication_status !== 'publishable' || !verified.has(site.place_id))) {
        errors.push(`  - ${period.id}: ${site.place_id} requiere un punto público verificado.`)
      }
    }
  }
  return errors
}
