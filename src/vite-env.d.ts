/// <reference types="vite/client" />

declare const __ENABLE_INTERNAL_C1550__: boolean
declare const __SOURCE_CITATIONS__: import('./data/schema').SourceCitation[]
declare const __PERIOD_REGISTRY__: import('./data/periodSchema').PeriodRegistry
declare const __PLACE_PERIOD_SOURCES__: Record<string, { name: string; periods: Record<string, string[]> }>
declare const __SOURCE_CATALOG__: Record<string, import('./data/schema').CatalogAssociation[]>
