/** Restore the raw JSON text served by the compact-geojson build plugin. */
export function unpackJson(packed: unknown, layouts: string[][], strings: string[]) {
  return JSON.stringify(packed, (_, value) => {
    if (Number.isInteger(value) && value < 0) return strings[-1 - value]
    if (typeof value === 'string' && value.startsWith('~')) {
      return value.startsWith('~~') ? value.slice(1) : Number(value.slice(1))
    }
    if (!Array.isArray(value)) return value
    const layout = value[0]
    if (layout === null) return value.slice(1)
    if (!Number.isInteger(layout) || layout < 0) return value
    return Object.fromEntries(layouts[layout].map((key, index) => [key, value[index + 1]]))
  })
}
