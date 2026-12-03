import { describe, expect, it } from 'vitest'
import { buildSourceIndexes, getSourceCoverage, validateMapReferences } from '../../scripts/place-period-sources'
import { validateSourceLedger } from '../../scripts/source-ledger'
import { geometryAudit, historicalFeatureCollection, sources } from './historicalData'
import { periodDefinitionSchema } from './periodSchema'

const { ledger, periods, placeNames } = getSourceCoverage()
const registered = new Set(sources.map(source => source.id))
const indexes = buildSourceIndexes()
const features = new Map(historicalFeatureCollection.features.map(feature => [feature.id, feature]))
const validate = (raw: unknown) => validateSourceLedger(raw, registered, placeNames, periods.periods)

describe('atlas source chronology', () => {
  it.each([
    ['study publication', 'source.ugr-vico-2023', 2023],
    ['later impression', 'source.amgr-cartografia-2-1795', 1795],
    ['excavation campaign', 'source.junta-placeta-escuelas-2011', 2011],
  ])('rejects a stop assigned from the %s year', (_label, id, year) => {
    const copy = structuredClone(ledger)
    const stop = `c${year}`
    copy.candidate_windows[stop] = [Number(year), Number(year)]
    copy.reviews[id].associations[0].stop_ids.push(stop)
    expect(() => validate(copy)).toThrow(`historical dating does not support ${stop}`)
  })

  it('accepts a contemporary survey and preserves a gap between two documentary series', () => {
    expect(indexes.catalog['source.amgr-cartografia-3-1796'][0].stop_ids).toEqual(['c1800'])
    const copy = structuredClone(ledger)
    copy.candidate_windows.c1700 = [1690, 1710]
    copy.reviews['source.granada-archive-cabildo-index'].associations[0].stop_ids.push('c1700')
    expect(() => validate(copy)).toThrow('historical dating does not support c1700')
  })

  it('requires an explicit reason for an event outside the window', () => {
    const copy = structuredClone(ledger)
    const reform = copy.reviews['source.granada-san-matias'].associations.find(a => a.stop_ids.includes('c1800'))!
    expect(reform.historical_basis).toEqual([1775])
    delete reform.context_for
    expect(() => validate(copy)).toThrow('historical dating does not support c1800')
  })

  it('requires represented dates and historical evidence, even for an otherwise valid stop', () => {
    const copy = structuredClone(ledger)
    const survey = copy.reviews['source.amgr-cartografia-3-1796'].associations[0]
    survey.represented_dates = null
    expect(() => validate(copy)).toThrow('requires represented historical evidence')
    survey.represented_dates = '1796'
    delete survey.historical_basis
    expect(() => validate(copy)).toThrow('requires represented historical evidence')
    survey.historical_basis = [1819]
    expect(() => validate(copy)).toThrow('disagree with historical basis')
  })

  it('rejects dangling and duplicate IDs, including draft records and unpublished stops', () => {
    const copy = structuredClone(ledger)
    const source = copy.reviews['source.ugr-vico-2023']
    const claim = source.associations[0]
    claim.stop_ids.push('c1601')
    expect(() => validate(copy)).toThrow('unknown stop c1601')
    claim.stop_ids = ['c1600', 'c1600']
    expect(() => validate(copy)).toThrow('duplicate period or place')
    claim.stop_ids = ['c1600']
    copy.reviews['source.ugr-vico-2023'] = { ...source, status: 'pending' }
    claim.place_ids.push('gate.unknown')
    expect(() => validate(copy)).toThrow('unknown place gate.unknown')
    copy.reviews['source.missing'] = { status: 'held', reason: 'Unresolved', associations: [] }
    expect(() => validate(copy)).toThrow('Unknown coverage source: source.missing')
  })
})

describe('atlas map publication', () => {
  it('requires a published reference point, a unique site and a period ID matching the circa year', () => {
    const early = structuredClone(periods.periods.find(p => p.id === 'c1100')!)
    const site = early.located_sites![0]
    for (const publication_status of [undefined, 'research']) {
      const invalid = { ...early, located_sites: [{ ...site, publication_status }] }
      expect(periodDefinitionSchema.safeParse(invalid).success).toBe(false)
    }
    early.located_sites!.push(site)
    expect(periodDefinitionSchema.safeParse(early).success).toBe(false)
    early.located_sites!.pop()
    early.id = 'c1101'
    expect(periodDefinitionSchema.safeParse(early).success).toBe(false)
  })

  it('checks the exact place, period and source and requires a verified, publishable inherited point', () => {
    const early = structuredClone(periods.periods.find(p => p.id === 'c1100')!)
    const site = early.located_sites![0]
    const point = features.get(site.place_id)!
    expect(validateMapReferences([early], indexes, features, geometryAudit)).toEqual([])
    expect(validateMapReferences([early], indexes, features, [])).toContainEqual(expect.stringContaining('punto público verificado'))
    const unpublished = new Map(features)
    unpublished.set(point.id, { ...point, properties: { ...point.properties, publication_status: 'research' } })
    expect(validateMapReferences([early], indexes, unpublished, geometryAudit)).toContainEqual(expect.stringContaining('punto público verificado'))
    site.source_id = 'source.amgr-cartografia-3-1796'
    expect(validateMapReferences([early], indexes, features, geometryAudit)).toContainEqual(expect.stringContaining('falta una fuente auditada'))
  })
})
