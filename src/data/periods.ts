import type { PeriodDefinition } from './periodSchema'
import type { AtlasMapCollection, AtlasMapFeature } from './schema'
import type { Locale } from './pilotSchema'

const registry = __PERIOD_REGISTRY__
export const defaultPeriodId = registry.default_period_id

// A source-only stop can be offered before its city reconstruction is published.
export const publicPeriods = registry.periods
  .filter(period => period.source_access === 'public' || period.status === 'published')
  .sort((a, b) => a.representative_year - b.representative_year)

// A coverage gap can still name the excavated site in the visitor's language.
export const excavationNamesById = new Map<string, Record<Locale, string>>()
for (const period of publicPeriods) {
  for (const site of period.located_sites ?? []) {
    if (site.excavation) excavationNamesById.set(site.place_id, site.excavation.name)
  }
}

export function getPeriodDefinition(id: string) {
  const period = registry.periods.find(period => period.id === id)
  if (!period) throw new Error(`Periodo desconocido: ${id}`)
  return period
}

export function locatedSiteCollection(period: PeriodDefinition, existing: ReadonlyMap<string, AtlasMapFeature>, locale: Locale): AtlasMapCollection {
  const features: AtlasMapFeature[] = []
  for (const site of period.located_sites ?? []) {
    const parcel = site.excavation
    const use = site.point_use
    const coordinates = parcel?.coordinates ?? use?.parcel?.coordinates
    const point = parcel ?? use
    if (point && coordinates) {
      features.push({
        type: 'Feature', id: site.place_id, geometry: { type: 'Point', coordinates },
        properties: {
          name: point.name[locale], historical_name: null, modern_name: null, aliases: parcel?.aliases ?? [],
          modern_search_terms: [point.name.es, point.name.en, parcel?.parcel_reference ?? use?.parcel?.reference ?? '',
            ...(site.phase ? [site.phase.es, site.phase.en] : [])],
          category: point.category, subtype: use?.subtype ?? 'excavation_site', confidence: { location: 'approximate' },
        },
      })
    } else {
      const feature = existing.get(site.place_id)
      if (feature?.geometry.type !== 'Point') continue
      features.push(use ? {
        ...feature,
        properties: {
          ...feature.properties, name: use.name[locale], category: use.category, subtype: use.subtype,
          aliases: [...feature.properties.aliases, feature.properties.name, use.name.es, use.name.en],
        },
      } : feature)
    }
  }
  return { type: 'FeatureCollection', features }
}
