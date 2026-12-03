/** Encode long coordinate lines only when seven decimal places reproduce every ordinate exactly. */
export function packCoordinateLine(values: unknown[]): string | undefined {
  if (values.length < 3) return
  const offsets: string[] = []
  let previousX = 0
  let previousY = 0
  for (const point of values) {
    if (!Array.isArray(point) || point.length !== 2) return
    const [lon, lat] = point
    if (typeof lon !== 'number' || typeof lat !== 'number' || Math.abs(lon) > 180 || Math.abs(lat) > 90) return
    const x = Math.round(lon * 1e7)
    const y = Math.round(lat * 1e7)
    if (x / 1e7 !== lon || y / 1e7 !== lat) return
    offsets.push((x - previousX).toString(36), (y - previousY).toString(36))
    previousX = x
    previousY = y
  }
  const packed = '~p' + offsets.join('.')
  return packed.length + 2 < JSON.stringify(values).length ? packed : undefined
}
