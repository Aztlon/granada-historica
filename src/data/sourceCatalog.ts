import { unpackAssociation } from './catalogEncoding'
import { sources } from './historicalData'
import { normalizeSearchText } from './search'

const audited = __SOURCE_CATALOG__
const catalog = sources.flatMap(source => {
  const associations = audited[source.id]?.map(unpackAssociation)
  if (!associations?.length) return []
  const citation = normalizeSearchText([source.id, source.title, source.author, source.publisher,
    source.year, source.identifier].join(' '))
  return [{ source, citation, associations: associations.map(association => ({
    ...association,
    searchText: normalizeSearchText([association.represented_dates, association.geographic_scope,
      association.locator, association.supports, ...association.places.map(place => place.name),
      ...association.stop_ids.map(stop => stop.slice(1))].join(' ')),
  })) }]
}).sort((a, b) => a.source.title.localeCompare(b.source.title, 'es') || a.source.id.localeCompare(b.source.id))

export function browseSources(periodId: string | null, query: string) {
  const terms = normalizeSearchText(query).split(' ').filter(Boolean)
  return catalog.flatMap(({ source, citation, associations }) => {
    const relevant = periodId ? associations.filter(a => a.stop_ids.includes(periodId)) : associations
    if (!relevant.length || !terms.every(term =>
      citation.includes(term) || relevant.some(a => a.searchText.includes(term)))) return []
    return [{ source, associations: relevant }]
  })
}
