/// <reference types="vite/client" />

declare const __ENABLE_INTERNAL_C1550__: boolean
declare const __PUBLIC_PERIOD_STATES__: import('./data/publicPeriodSchema').PublicPeriodState[]
declare module 'virtual:source-citations' {
  const citations: import('./data/schema').SourceCitation[]
  export default citations
}
declare const __PERIOD_REGISTRY__: import('./data/periodSchema').PeriodRegistry
declare module 'virtual:place-period-sources' {
  const places: Record<string, { name: string; periods: Record<string, string[]> }>
  export default places
}
declare const __SOURCE_CATALOG__: Record<string, ReturnType<typeof import('./data/catalogEncoding').packAssociation>[]>
declare module 'virtual:candidate-items' {
  const items: unknown
  export default items
}
