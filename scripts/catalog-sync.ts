import { z } from 'zod'
import type { HistoricalSource as Source } from '../src/data/schema.ts'
import type { buildSourceIndexes, getSourceCoverage } from './place-period-sources.ts'

type Coverage = ReturnType<typeof getSourceCoverage>
type Indexes = ReturnType<typeof buildSourceIndexes>

const fold = (s: string) => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

function identifiers(source: Source) {
  const keys = new Set<string>()
  for (const raw of [source.url, ...source.identifier.split(';')]) {
    const text = raw.trim().toLowerCase()
    const doi = text.match(/(?:^|doi:\s*|doi\.org\/)(10\.\d{4,9}\/[^\s?#]+)/)
    const handle = text.match(/(?:^|hdl:\s*|hdl\.handle\.net\/|\/handle\/)(\d+(?:\.\d+)*\/[^\s?#/]+)/)
    if (doi) keys.add('doi:' + doi[1])
    else if (handle) keys.add('hdl:' + handle[1])
    else if (text && !/^https?:/.test(text)) keys.add(fold(source.publisher) + ':' + fold(text))
  }
  return keys
}

// Several DERA datasets share a landing page. Vico editions share a title.
export function matchFindings(registry: Source[], findings: Source[]) {
  const works = [...registry]
  return findings.map(finding => {
    const keys = identifiers(finding)
    const matches = new Set<string>()
    const conflicts = new Set<string>()
    for (const work of works) {
      const other = identifiers(work)
      const shared = [...keys].some(key => other.has(key))
      // A DOI and a repository handle can identify the same publication.
      const differentKeys = !shared && [...keys].some(key =>
        [...other].some(value => value.split(':')[0] === key.split(':')[0]))
      const unmatchedIdentifiers = keys.size > 0 && other.size > 0 && !shared
      const sameTitle = fold(finding.title) === fold(work.title)
      const sameEdition = sameTitle && finding.year === work.year && fold(finding.author) === fold(work.author)
      const sameUrl = Boolean(finding.url && finding.url === work.url)
      if (shared || (sameEdition && !unmatchedIdentifiers && (finding.year !== null || sameUrl || finding.id === work.id))) {
        matches.add(work.id)
      } else if (finding.id === work.id || (sameTitle && !differentKeys && (!finding.year || !work.year || finding.year === work.year))
        || (sameUrl && !differentKeys)) {
        conflicts.add(work.id)
      }
    }
    const ids = [...new Set([...matches, ...conflicts])]
    if (conflicts.size || ids.length > 1) return { id: finding.id, status: 'needs_review', matches: ids } as const
    if (matches.size) return { id: finding.id, status: 'existing', matches: ids } as const
    works.push(finding)
    return { id: finding.id, status: 'new', matches: ids } as const
  })
}

export const snapshotSchema = z.strictObject({
  version: z.literal(1),
  registered: z.array(z.string()),
  public_catalog: z.record(z.string(), z.record(z.string(), z.array(z.string()))),
})
type Snapshot = z.infer<typeof snapshotSchema>

export function catalogSnapshot(registry: Source[], { catalog, periods }: Indexes): Snapshot {
  const active = new Set(periods.periods.filter(p => p.source_access === 'public' || p.status === 'published').map(p => p.id))
  const publicCatalog: Snapshot['public_catalog'] = {}
  for (const [source, associations] of Object.entries(catalog)) {
    const stops = new Map<string, Set<string>>()
    for (const a of associations) {
      for (const stop of a.stop_ids.filter(id => active.has(id))) {
        const places = stops.get(stop) ?? new Set<string>()
        for (const place of a.places) places.add(place.id)
        stops.set(stop, places)
      }
    }
    publicCatalog[source] = Object.fromEntries([...stops].map(([stop, places]) => [stop, [...places].sort()]))
  }
  return { version: 1, registered: registry.map(s => s.id), public_catalog: publicCatalog }
}

export function syncReport(previous: Snapshot, current: Snapshot, ledger: Coverage['ledger']) {
  const previouslyRegistered = new Set(previous.registered)
  const periodLinks = []
  for (const [id, stops] of Object.entries(current.public_catalog)) {
    for (const [stop, places] of Object.entries(stops)) {
      const before = previous.public_catalog[id]?.[stop]
      const added = places.filter(place => !before?.includes(place))
      if (!before || added.length) periodLinks.push({ id, stop, new_stop: !before, added_place_ids: added })
    }
  }
  const pending = [], needsDate = [], needsLocation = [], held = []
  for (const id of current.registered) {
    const review = ledger.reviews[id]
    if (review?.status === 'held') held.push({ id, reason: review.reason })
    if (!review || review.status === 'pending') pending.push(id)
    if (!review?.associations.length) {
      if (review?.status === 'held') continue
      needsDate.push({ id, reason: 'Represented date unreviewed' })
      needsLocation.push({ id, reason: 'Geographic scope unreviewed' })
      continue
    }
    for (const [index, a] of review.associations.entries()) {
      const historical = a.role !== 'modern_reference' && a.role !== 'research_notice'
      if (a.follow_up?.date || (historical && !a.represented_dates)) {
        needsDate.push({ id, association: index + 1, reason: a.follow_up?.date ?? a.uncertainty })
      }
      if (a.follow_up?.location || (a.role === 'place' && !a.place_ids.length)) {
        needsLocation.push({ id, association: index + 1, scope: a.geographic_scope, reason: a.follow_up?.location ?? a.uncertainty })
      }
    }
  }
  return {
    registered_total: current.registered.length, public_catalog_total: Object.keys(current.public_catalog).length,
    registered_additions: current.registered.filter(id => !previouslyRegistered.has(id)),
    public_catalog_additions: Object.keys(current.public_catalog).filter(id => !(id in previous.public_catalog)),
    period_links_added: periodLinks, pending, needs_date: needsDate, needs_location: needsLocation, held,
  }
}
