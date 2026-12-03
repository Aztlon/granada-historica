import { describe, expect, it } from 'vitest'
import registry from '../../data/sources.json'
import { catalogSnapshot, matchFindings, syncReport } from '../../scripts/catalog-sync'
import { buildSourceIndexes, getSourceCoverage } from '../../scripts/place-period-sources'

const get = (id: string) => registry.find(source => source.id === id)!
const study = get('source.trillo-aynadamar-2012')
const coverage = getSourceCoverage()
const snapshot = () => catalogSnapshot(registry, buildSourceIndexes(coverage))

describe('Friday research intake', () => {
  it('recognises a DOI or handle under another ID and a second occurrence within a brief', () => {
    const alias = { ...study, id: 'source.alternate', title: 'Título abreviado', identifier: '', url: 'https://doi.org/' + study.identifier.toUpperCase() }
    expect(matchFindings([], [study, alias])).toEqual([
      { id: study.id, status: 'new', matches: [] },
      { id: alias.id, status: 'existing', matches: [study.id] },
    ])
    const report = get('source.junta-darro-reyes-catolicos')
    const handle = { ...report, id: alias.id, title: alias.title, url: '', identifier: 'hdl:20.500.11947/33590' }
    expect(matchFindings([report], [handle])[0].matches).toEqual([report.id])
    expect(matchFindings([study], [{ ...study, id: alias.id, identifier: 'hdl:10481/100', url: '' }])[0].status).toBe('needs_review')
  })

  it('keeps archive editions and datasets distinct and flags an ID collision', () => {
    const early = get('source.amgr-cartografia-1-1613')
    const late = get('source.amgr-cartografia-2-1795')
    expect(matchFindings([early], [late])[0].status).toBe('new')
    const rivers = get('source.dera-hydrology')
    const heritage = get('source.dera-protected-heritage')
    expect(matchFindings([rivers], [heritage])[0].status).toBe('new')
    expect(matchFindings([study], [{ ...late, id: study.id }])[0].status).toBe('needs_review')
  })

  it('reports an unreviewed addition, later publication, and an empty replay delta', () => {
    const before = snapshot()
    before.registered = before.registered.filter(id => id !== study.id)
    delete before.public_catalog[study.id]
    const unreviewed = structuredClone(coverage)
    delete unreviewed.ledger.reviews[study.id]
    const pending = catalogSnapshot(registry, buildSourceIndexes(unreviewed))
    const first = syncReport(before, pending, unreviewed.ledger)
    expect(first.registered_additions).toEqual([study.id])
    expect(first.pending).toContain(study.id)
    expect(first.needs_date).toContainEqual(expect.objectContaining({ id: study.id }))
    expect(first.needs_location).toContainEqual(expect.objectContaining({ id: study.id }))
    expect(first.public_catalog_additions).toEqual([])
    const visible = snapshot()
    const audited = syncReport(pending, visible, coverage.ledger)
    expect(audited.registered_additions).toEqual([])
    expect(audited.public_catalog_additions).toEqual([study.id])
    expect(audited.period_links_added).toEqual([{ id: study.id, stop: 'c1100', new_stop: true, added_place_ids: ['water.acequia-aynadamar'] }])
    expect(syncReport(visible, visible, coverage.ledger)).toMatchObject({
      registered_additions: [], public_catalog_additions: [], period_links_added: [],
    })
  })

  it('reports the reason for every hold and keeps dated area records useful without a marker', () => {
    const held = structuredClone(coverage)
    held.ledger.reviews[study.id] = { status: 'held', reason: 'Confirm the edition', associations: [] }
    const current = catalogSnapshot(registry, buildSourceIndexes(held))
    const report = syncReport(snapshot(), current, held.ledger)
    expect(report.held).toContainEqual({ id: study.id, reason: 'Confirm the edition' })
    expect(current.public_catalog).not.toHaveProperty([study.id])
    const survey = 'source.amgr-cartografia-3-1796'
    expect(current.public_catalog[survey].c1800).toEqual([])
    expect(report.needs_location.some(row => row.id === survey)).toBe(false)
    expect(report.needs_date).toContainEqual(expect.objectContaining({ id: 'source.granada-mauror-gate' }))
  })
})
