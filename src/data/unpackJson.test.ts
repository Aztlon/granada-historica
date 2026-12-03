import { packCoordinateLine } from '../../scripts/pack-coordinate-line'
import { unpackJson } from './unpackJson'

it('round trips coordinate deltas and preserves higher precision and literal escape strings', () => {
  const ring = [[-3.5981234, 37.1712345], [-3.5981234, 37.1712345], [-3.5985432, 37.1711111], [-3.5981234, 37.1712345]]
  const encoded = packCoordinateLine(ring)
  expect(encoded).toBeDefined()
  expect(JSON.parse(unpackJson([encoded, '~~point'], [], []))).toEqual([ring, '~point'])
  expect(packCoordinateLine([...ring, [-3.59812345, 37.1712345]])).toBeUndefined()
})
