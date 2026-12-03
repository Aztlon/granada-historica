import type { CatalogAssociation } from './schema.ts'

// The compiled catalog uses the same column order for every association.
export function packAssociation(entry: CatalogAssociation) {
  const places = entry.places.map(({ id, name }) => [id, name] as const)
  return [entry.role, entry.stop_ids, entry.represented_dates, places,
    entry.geographic_scope, entry.supports, entry.locator, entry.uncertainty] as const
}

export function unpackAssociation([role, stop_ids, represented_dates, placePairs, geographic_scope,
  supports, locator, uncertainty]: ReturnType<typeof packAssociation>): CatalogAssociation {
  const places = placePairs.map(([id, name]) => ({ id, name }))
  return { role, stop_ids, represented_dates, places, geographic_scope, supports, locator, uncertainty }
}
