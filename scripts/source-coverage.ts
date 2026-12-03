import { readdir, readFile } from 'node:fs/promises'
import { getSourceCoverage } from './place-period-sources'
import { sourceRegistrySchema } from '../src/data/schema'

const dataRoot = new URL('../data/', import.meta.url)
const ledgerPath = 'research/source-coverage.json'

async function readJson(path: string): Promise<unknown> {
  return JSON.parse(await readFile(new URL(path, dataRoot), 'utf8'))
}

const registry = sourceRegistrySchema.parse(await readJson('sources.json'))
const { ledger } = getSourceCoverage()
const registryIds = registry.map(source => source.id)
const registered = new Set(registryIds)
const baseline = new Set(ledger.baseline_source_ids)

type Seed = {
  path: string
  record_ids: Record<string, string>
  locator?: string
  supports?: string
}
const seeds = new Map<string, Seed[]>(registryIds.map(id => [id, []]))

// Keep the occurrence so reviewers can distinguish a claim, a survey control
// and a research lead even when they cite the same work.
function collect(value: unknown, path: string, parentIds: Record<string, string> = {}) {
  if (!value || typeof value !== 'object') return
  if (Array.isArray(value)) {
    value.forEach((item, index) => collect(item, `${path}/${index}`, parentIds))
    return
  }
  const record = value as Record<string, unknown>
  const ids = { ...parentIds }
  for (const key of ['id', 'feature_id', 'entity_id', 'proposed_id', 'claim_id', 'theme_id', 'layer_id']) {
    if (typeof record[key] === 'string') ids[key] = record[key]
  }
  function add(id: unknown, location: string) {
    const bucket = typeof id === 'string' && seeds.get(id)
    if (!bucket) throw new Error(`Unknown source ${String(id)} at ${location}`)
    const seed: Seed = { path: location, record_ids: ids }
    if (typeof record.locator === 'string') seed.locator = record.locator
    if (typeof record.supports === 'string') seed.supports = record.supports
    bucket.push(seed)
  }
  for (const [key, child] of Object.entries(record)) {
    const location = path + '/' + key.replaceAll('~', '~0').replaceAll('/', '~1')
    if (key === 'source_id') {
      add(child, location)
    } else if (key === 'source_refs' || key === 'geometry_source_refs') {
      if (!Array.isArray(child)) throw new Error(`Expected source list at ${location}`)
      child.forEach((id, index) => add(id, `${location}/${index}`))
    } else {
      collect(child, location, ids)
    }
  }
}

const files = await readdir(dataRoot, { recursive: true })
for (const name of files.map(file => file.replaceAll('\\', '/')).sort()) {
  if (/\.(geojson|json)$/.test(name) && name !== 'sources.json' && name !== ledgerPath) {
    collect(await readJson(name), `data/${name}#`)
  }
}
const additions = registryIds.filter(id => !baseline.has(id))
const rows = [...baseline, ...additions].map((id, index) => ({
  source_id: id,
  baseline_position: baseline.has(id) ? index + 1 : null,
  ...(ledger.reviews[id] ?? { status: 'pending', associations: [] }),
  seed_links: seeds.get(id)!,
}))
const totals = { pending: 0, audited: 0, held: 0 }
for (const row of rows) totals[row.status]++
const sourcesByStop = new Map<string, Set<string>>()
for (const row of rows) {
  if (row.status !== 'audited') continue
  for (const association of row.associations) {
    for (const stop of association.stop_ids) {
      if (!sourcesByStop.has(stop)) sourcesByStop.set(stop, new Set())
      sourcesByStop.get(stop)!.add(row.source_id)
    }
  }
}
const stops = [...sourcesByStop].sort(([a], [b]) => Number(a.slice(1)) - Number(b.slice(1)))
  .map(([stop_id, ids]) => ({ stop_id, sources: ids.size, source_ids: [...ids] }))
const summary = {
  baseline: baseline.size, new_sources: additions.length, total: rows.length, ...totals,
  with_seed_links: rows.filter(row => row.seed_links.length > 0).length,
  audited_associations: rows.reduce((count, row) =>
    count + (row.status === 'audited' ? row.associations.length : 0), 0),
  audited_without_stop: rows.filter(row => row.status === 'audited'
    && row.associations.every(association => association.stop_ids.length === 0)).length,
}
const args = process.argv.slice(2)
if (args.length === 0) {
  console.table(summary)
  console.table(stops.map(({ stop_id, sources }) => ({ stop_id, sources })))
  console.table(rows.map(row => ({
    position: row.baseline_position ?? 'new', source: row.source_id,
    status: row.status, seed_links: row.seed_links.length,
  })))
} else if (args.length === 1 && args[0] === '--json') {
  console.log(JSON.stringify({ summary, stops, sources: rows }, null, 2))
} else if (args.length === 1 && registered.has(args[0])) {
  console.log(JSON.stringify(rows.find(row => row.source_id === args[0]), null, 2))
} else {
  throw new Error('Usage: npm run sources:coverage -- [--json | source.<id>]')
}
