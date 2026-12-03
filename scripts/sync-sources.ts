import { mkdir, mkdtemp, readFile, readdir, rename, rmdir, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { catalogSnapshot, matchFindings, snapshotSchema, syncReport } from './catalog-sync.ts'
import { sourceRegistrySchema } from '../src/data/schema.ts'

const root = fileURLToPath(new URL('../', import.meta.url))
const directory = join(root, 'research-local', 'catalog-sync')
const args = process.argv.slice(2)
const record = args.length === 1 && args[0] === '--record'
const match = args.length === 2 && args[0] === '--match'
if (args.length && !record && !match) throw new Error('Usage: npm run sources:sync -- [--match findings.json | --record]')

if (record) await mkdir(directory, { recursive: true })
let checkpoints: string[] = []
if (!match) {
  try {
    checkpoints = (await readdir(directory)).filter(name => /^\d{8}$/.test(name)).sort()
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
  }
}
const latest = checkpoints.at(-1)
const registry = sourceRegistrySchema.parse(JSON.parse(await readFile(join(root, 'data/sources.json'), 'utf8')))

if (match) {
  const findings = sourceRegistrySchema.parse(JSON.parse(await readFile(args[1], 'utf8')))
  console.log(JSON.stringify(matchFindings(registry, findings), null, 2))
} else {
  const { buildSourceIndexes, getSourceCoverage } = await import('./place-period-sources.ts')
  const coverage = getSourceCoverage()
  const current = catalogSnapshot(registry, buildSourceIndexes(coverage))
  const baseline = new Set(coverage.ledger.baseline_source_ids)
  const previous = latest
    ? snapshotSchema.parse(JSON.parse(await readFile(join(directory, latest, 'snapshot.json'), 'utf8')))
    : { version: 1 as const, registered: [...baseline],
        public_catalog: Object.fromEntries(Object.entries(current.public_catalog).filter(([id]) => baseline.has(id))) }
  const report = syncReport(previous, current, coverage.ledger)
  const additions = new Set(report.registered_additions)
  const matches = matchFindings(registry.filter(source => !additions.has(source.id)), registry.filter(source => additions.has(source.id)))
  const identityConflicts = matches.filter(row => row.status !== 'new')
  console.log(JSON.stringify({ compared_with: latest ?? 'Job 1 baseline', ...report, identity_conflicts: identityConflicts }, null, 2))
  if (identityConflicts.length) throw new Error('Resolve the listed catalog identities before recording this run.')
  if (record && (!latest || JSON.stringify(previous) !== JSON.stringify(current))) {
    // Atomically publish one complete checkpoint. Concurrent runs cannot overwrite each other.
    const target = join(directory, String(Number(latest ?? 0) + 1).padStart(8, '0'))
    const temp = await mkdtemp(join(directory, 'pending-'))
    const file = join(temp, 'snapshot.json')
    try {
      await writeFile(file, JSON.stringify(current) + '\n')
      await rename(temp, target)
    } catch (error) {
      await unlink(file).catch(err => { if (err.code !== 'ENOENT') throw err })
      await rmdir(temp)
      throw error
    }
  }
}
