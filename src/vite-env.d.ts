/// <reference types="vite/client" />

declare const __ENABLE_INTERNAL_C1550__: boolean
declare const __PUBLIC_PERIOD_STATES__: import('./data/publicPeriodSchema').PublicPeriodState[]
declare module 'virtual:source-citations' {
  const citations: import('./data/schema').SourceCitation[]
  export default citations
}
declare const __PERIOD_REGISTRY__: import('./data/periodSchema').PeriodRegistry
declare const __PLACE_PERIOD_SOURCES__: Record<string, { name: string; periods: Record<string, string[]> }>
declare const __SOURCE_CATALOG__: Record<string, import('./data/schema').CatalogAssociation[]>
declare module 'virtual:candidate-items' {
  const items: unknown
  export default items
}
