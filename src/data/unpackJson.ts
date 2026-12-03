/** Restore the raw JSON text served by the compact-geojson build plugin. */
export function unpackJson(packed: unknown, layouts: string[][], strings: string[]) {
  return JSON.stringify(packed, (_, value) => {
    if (Number.isInteger(value) && value < 0) return strings[-1 - value]
    if (typeof value === 'string' && value.startsWith('~')) {
      if (value.startsWith('~p')) {
        const offsets = value.slice(2).split('.')
        const points: number[][] = []
        let longitude = 0
        let latitude = 0
        for (let i = 0; i < offsets.length; i += 2) {
          longitude += parseInt(offsets[i], 36)
          latitude += parseInt(offsets[i + 1], 36)
          points.push([longitude / 1e7, latitude / 1e7])
        }
        return points
      }
      return value.startsWith('~~') ? value.slice(1) : Number(value.slice(1))
    }
    if (!Array.isArray(value)) return value
    const layout = value[0]
    if (layout === null) return value.slice(1)
    if (!Number.isInteger(layout) || layout < 0) return value
    return Object.fromEntries(layouts[layout].map((key, index) => [key, value[index + 1]]))
  })
}
