import { historicalFeatureCollection } from './historicalData'
import { indexPublicPeriods } from './publicPeriodIndex'
import { publicPeriodStateSchema, type PublicPeriodState } from './publicPeriodSchema'
import { searchHistoricalFeatures } from './search'

const baseline = new Map(historicalFeatureCollection.features.map(f => [f.id, f.geometry]))

it('distinguishes the Zirid road approach, proposed settlement and surviving bath site from the Nasrid shapes', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const features = index.features('c1100', 'en')
  for (const [id, type, location] of [
    ['route.elvira-axis', 'LineString', 'probable'],
    ['quarter.garnata-al-yahud', 'Polygon', 'disputed'],
    ['water.banuelo', 'Point', 'secure'],
  ]) {
    const feature = features.find(f => f.id === id)
    expect(feature?.geometry.type).toBe(type)
    expect(feature?.properties.confidence.location).toBe(location)
    expect(feature?.geometry).not.toEqual(baseline.get(id))
  }
})

it('distinguishes the probable Nasrid plaza edge and the enlarged square from both later surveys', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const square = (period: string) => index.features(period, 'es').find(f => f.id === 'urban.plaza-bib-rambla')
  const early = square('c1492')
  const enlarged = square('c1550')
  expect(early?.geometry.type).toBe('LineString')
  expect(early?.properties.confidence.location).toBe('probable')
  expect(enlarged?.geometry.type).toBe('Polygon')
  expect(enlarged?.properties.confidence.location).toBe('approximate')
  for (const stop of ['c1800', 'c1850']) expect(enlarged?.geometry).not.toEqual(square(stop)?.geometry)
})

it('shows the Vistillas approach and the post-demolition south range at their dated stops', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const gate = index.features('c1800', 'es').find(f => f.id === 'gate.molinos')
  expect(baseline.get('gate.molinos')?.type).toBe('Point')
  expect(gate?.properties.confidence.location).toBe('approximate')
  if (gate?.geometry.type !== 'LineString') throw Error('Missing Vistillas approach')
  expect(gate.geometry.coordinates.at(-1)).toEqual([-3.587478, 37.16888])

  const wing = index.features('c1850', 'es').find(f => f.id === 'civic.maristan')
  const hospital = baseline.get('civic.maristan')
  expect(wing?.properties.confidence.location).toBe('probable')
  if (wing?.geometry.type !== 'Polygon' || hospital?.type !== 'Polygon') throw Error('Missing Maristán outlines')
  // The surviving southern range shares the rear boundary and stops before the central courtyard.
  const latitudes = (ring: number[][]) => ring.map(position => position[1])
  const entireSite = latitudes(hospital.coordinates[0])
  const southRange = latitudes(wing.geometry.coordinates[0])
  expect(Math.min(...southRange)).toBeCloseTo(Math.min(...entireSite), 6)
  expect(Math.max(...southRange)).toBeLessThan((Math.max(...entireSite) + Math.min(...entireSite)) / 2)
})

it('maps the measured trench sections separately from the 1492 enclosures', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  for (const [id, confidence, metres] of [
    ['walls.axares-inner', 'approximate', 2.5],
    ['walls.medina-lower', 'probable', 1.6],
  ] as const) {
    const section = index.features('c1100', 'en').find(feature => feature.id === id)
    expect(section?.properties.confidence.location).toBe(confidence)
    if (section?.geometry.type !== 'LineString') throw Error(`Missing trench section: ${id}`)
    expect(section.geometry.coordinates).toHaveLength(2)
    const [a, b] = section.geometry.coordinates
    const length = Math.hypot((a[0] - b[0]) * 88800, (a[1] - b[1]) * 111000)
    expect(length).toBeCloseTo(metres, 1)
    expect(section.geometry).not.toEqual(baseline.get(id))
  }
})

it('preserves the Bibarrambla gate site while drawing the dated palace, river and district shapes', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const at = (period: string, id: string) => index.features(period, 'en').find(f => f.id === id)?.geometry
  for (const id of ['quarter.alcazaba-qadima', 'quarter.axares', 'urban.lower-medina']) {
    expect(at('c1100', id)?.type).toBe('Polygon')
    expect(at('c1100', id)).not.toEqual(baseline.get(id))
  }
  for (const stop of ['c1550', 'c1800', 'c1850']) {
    for (const id of ['royal.alhambra', 'royal.generalife']) {
      expect(at(stop, id)).toBe(baseline.get(id))
    }
    expect(at(stop, 'gate.bib-rambla')).toEqual(baseline.get('gate.bib-rambla'))
  }
  expect(at('c1550', 'royal.palace-charles-v')?.type).toBe('Point')
  for (const [id, type] of [['royal.palace-charles-v', 'Polygon'], ['water.genil', 'LineString']]) {
    expect(at('c1800', id)?.type).toBe(type)
    expect(at('c1850', id)?.type).toBe(type)
    expect(at('c1800', id)).not.toEqual(at('c1850', id))
  }
})

it('extends the 1850 Genil across the atlas corridor through both registered bridge crossings', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const river = index.features('c1850', 'es').find(feature => feature.id === 'water.genil')
  const reference = baseline.get('water.genil')
  if (river?.geometry.type !== 'LineString' || reference?.type !== 'LineString') throw Error('Missing Genil corridor')
  const vertices = river.geometry.coordinates
  expect(vertices[0]).toEqual(reference.coordinates[0])
  expect(vertices.at(-1)).toEqual(reference.coordinates.at(-1))
  expect(vertices).toContainEqual([-3.58945, 37.16724])
  expect(vertices).toContainEqual([-3.5961409, 37.1682918])
  expect(river.properties.confidence.location).toBe('approximate')
})

it('redraws the post-fire square, market and open river in 1853 while retaining the original gate', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const shapes = (period: string) => new Map(index.features(period, 'en').map(f => [f.id, f.geometry]))
  const earlier = shapes('c1800')
  const later = shapes('c1850')
  for (const id of ['urban.plaza-bib-rambla', 'commerce.alcaiceria']) {
    expect(later.get(id)?.type).toBe('Polygon')
    expect(later.get(id)).not.toEqual(earlier.get(id))
  }
  const river = later.get('water.darro')
  if (river?.type !== 'MultiLineString') throw Error('Missing open reaches from the 1853 plan')
  const darro = index.features('c1850', 'en').find(f => f.id === 'water.darro')!
  expect(darro.properties.covered_parts).toEqual([1, 3, 5, 7])
  expect(river.coordinates).toHaveLength(9)
  for (const [part, reach] of river.coordinates.entries()) {
    if (part > 0) expect(reach[0]).toEqual(river.coordinates[part - 1].at(-1))
  }
  const genil = later.get('water.genil')
  if (genil?.type !== 'LineString') throw Error('Missing Genil')
  expect(genil.coordinates).toContainEqual(river.coordinates.at(-1)!.at(-1))
  expect(later.get('gate.bib-rambla')).toBe(earlier.get('gate.bib-rambla'))
})

it('publishes the dated square, market sector and open river reaches alongside the original gate', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const shapes = new Map(index.features('c1800', 'en').map(f => [f.id, f.geometry]))
  expect(shapes.get('urban.plaza-bib-rambla')?.type).toBe('Polygon')
  expect(shapes.get('commerce.alcaiceria')?.type).toBe('Polygon')
  expect(shapes.get('commerce.alcaiceria')).not.toEqual(baseline.get('commerce.alcaiceria'))
  const river = shapes.get('water.darro')
  if (river?.type !== 'MultiLineString') throw Error('Expected the open reaches of the Darro')
  expect(river.coordinates).toHaveLength(7)
  expect(shapes.get('gate.bib-rambla')).toBe(baseline.get('gate.bib-rambla'))
})

it('maps the full river corridors and a connected confluence at each non-Nasrid stop', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const referenceDarro = baseline.get('water.darro')
  const referenceGenil = baseline.get('water.genil')
  if (referenceDarro?.type !== 'LineString' || referenceGenil?.type !== 'LineString') throw Error('Missing reference rivers')
  for (const [stop, covered] of [
    ['c1100', undefined], ['c1550', [1]], ['c1800', [1, 3, 5]], ['c1850', [1, 3, 5, 7]],
  ] as const) {
    const features = index.features(stop, 'es')
    const darro = features.find(f => f.id === 'water.darro')
    const genil = features.find(f => f.id === 'water.genil')?.geometry
    if (!darro || genil?.type !== 'LineString') throw Error('Missing rivers at ' + stop)
    const geom = darro.geometry
    if (geom.type !== 'LineString' && geom.type !== 'MultiLineString') throw Error('Missing Darro axis')
    const reaches = geom.type === 'LineString' ? [geom.coordinates] : geom.coordinates
    expect(reaches[0][0]).toEqual(referenceDarro.coordinates[0])
    expect(genil.coordinates[0]).toEqual(referenceGenil.coordinates[0])
    expect(genil.coordinates.at(-1)).toEqual(referenceGenil.coordinates.at(-1))
    expect(genil.coordinates).toContainEqual(reaches.at(-1)!.at(-1))
    expect(darro.properties.covered_parts).toEqual(covered)
    for (let i = 1; i < reaches.length; i++) expect(reaches[i][0]).toEqual(reaches[i - 1].at(-1))
  }
})

it('keeps the two documented c1550 canal reaches separate and reuses the precinct and building sites', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const shapes = new Map(index.features('c1550', 'es').map(f => [f.id, f.geometry]))
  const canal = shapes.get('water.acequia-real-alhambra')
  if (canal?.type !== 'MultiLineString') throw Error('Expected separate canal reaches')
  expect(canal.coordinates).toHaveLength(2)
  expect(Math.min(...canal.coordinates[0].map(p => p[1]))).toBeGreaterThan(Math.max(...canal.coordinates[1].map(p => p[1])))
  expect(shapes.get('royal.alhambra')?.type).toBe('Polygon')
  expect(shapes.get('royal.alhambra')).toEqual(baseline.get('royal.alhambra'))
  for (const id of ['religious.medina-great-mosque', 'religious.madraza-yusufiyya']) {
    expect(shapes.get(id)?.type).toBe('Point')
    expect(shapes.get(id)).toBe(baseline.get(id))
  }
})

it('limits the Zirid defenses to the northern stretch and Aynadamar to its incoming channel', () => {
  const index = indexPublicPeriods(__PUBLIC_PERIOD_STATES__, baseline, 'c1492')
  const early = new Map(index.features('c1100', 'en').map(f => [f.id, f.geometry]))
  const wallId = 'walls.alcazaba-qadima-inner'
  const canalId = 'water.acequia-aynadamar'
  const circuit = baseline.get(wallId)
  expect(circuit?.type).toBe('LineString')
  if (circuit?.type !== 'LineString') throw Error('Missing 1492 enclosure')
  expect(early.get(wallId)).toEqual({ type: 'LineString', coordinates: circuit.coordinates.slice(0, 5) })
  expect(early.get('gate.monaita')).toEqual({ type: 'Point', coordinates: circuit.coordinates[0] })
  const canal = early.get(canalId)
  expect(canal?.type).toBe('LineString')
  if (canal?.type !== 'LineString') throw Error('Missing Zirid canal')
  expect(canal.coordinates[0][1]).toBeGreaterThan(canal.coordinates.at(-1)![1])
  expect(baseline.get(canalId)?.type).toBe('MultiLineString')
})
const mapped = __PUBLIC_PERIOD_STATES__.find((state): state is Extract<PublicPeriodState, { state: 'mapped' }> => state.state === 'mapped')!
const shared = { ...mapped, place_id: 'commerce.alcaiceria', period_id: 'c1800', geometry: { reuse_from: 'c1492' } }
const changed = publicPeriodStateSchema.parse({
  ...shared, period_id: 'c1850', name: { es: 'Mercado de prueba', en: 'Test market' },
  geometry: { type: 'Polygon', coordinates: [[[-3.60, 37.17], [-3.61, 37.17], [-3.60, 37.18], [-3.60, 37.17]]] },
})

it('resolves an approved shared outline and replaces it with the dated polygon and searchable name', () => {
  const index = indexPublicPeriods([shared, changed], baseline, 'c1492')
  expect(index.features('c1800', 'es')[0].geometry).toBe(baseline.get(shared.place_id))
  for (const [locale, name] of [['es', 'Mercado de prueba'], ['en', 'Test market']] as const) {
    const features = index.features('c1850', locale)
    expect(features).toHaveLength(1)
    expect(features[0].geometry).toEqual(changed.state === 'mapped' && changed.geometry)
    expect(features[0].geometry).not.toEqual(baseline.get(shared.place_id))
    expect(searchHistoricalFeatures(features, name)[0].feature.properties.name).toBe(name)
  }
  expect(index.features('c1100', 'es')).toEqual([])
})

it('rejects duplicate states, unapproved geometry targets, circular references and spatial payload on absences', () => {
  expect(() => indexPublicPeriods([shared, shared], baseline, 'c1492')).toThrow(/Duplicate/)
  expect(() => indexPublicPeriods([{ ...shared, geometry: { reuse_from: 'c1550' } }], baseline, 'c1492')).toThrow(/Missing approved/)
  expect(() => indexPublicPeriods([{ ...shared, geometry: { reuse_from: 'c1800' } }], baseline, 'c1492')).toThrow(/Circular/)
  expect(publicPeriodStateSchema.safeParse({ ...shared, publication_status: 'research' }).success).toBe(false)
  expect(publicPeriodStateSchema.safeParse({ ...shared, audit_status: 'in_review' }).success).toBe(false)
  expect(publicPeriodStateSchema.safeParse({ ...shared, state: 'absent' }).success).toBe(false)
})
