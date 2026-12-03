import indexedPlaces from 'virtual:place-period-sources'
import { historicalFeatureCollection } from './historicalData'
import { defaultPeriodId, publicPeriods } from './periods'
import { mapPath, parseAppRoute } from './pilot'
import { featureIdSchema } from './schema'
import { publicPeriodData } from './publicPeriodsData'

export const placePeriodSources = new Map(Object.entries(indexedPlaces))
const mappedPlaces = new Set(historicalFeatureCollection.features.map(feature => feature.id))

export function readMapNavigation(url: URL, internal: boolean) {
  const route = parseAppRoute(url.pathname)
  const requested = url.searchParams.get('period')
  const period = publicPeriods.find(stop => stop.id === requested)?.id ?? defaultPeriodId
  const candidate = url.searchParams.get('feature')
    ?? (period !== defaultPeriodId ? route.place?.primary_feature_id : null)
  const featureId = candidate && (mappedPlaces.has(candidate) || publicPeriodData.names.has(candidate) || placePeriodSources.has(candidate)
    || (internal && featureIdSchema.safeParse(candidate).success)) ? candidate : null
  return { route, period, featureId }
}

export function writeMapNavigation(featureId: string | null, period: string, replace = false) {
  const url = new URL(window.location.href)
  const route = parseAppRoute(url.pathname)
  // The QR itinerary has its own c. 1492 stops. Continue other periods on the atlas.
  if (period !== defaultPeriodId && (route.kind === 'place' || route.kind === 'route')) {
    url.pathname = mapPath()
  }
  if (featureId) url.searchParams.set('feature', featureId)
  else url.searchParams.delete('feature')
  url.searchParams.set('period', period)
  if (url.href !== window.location.href) {
    if (replace) window.history.replaceState(window.history.state, '', url)
    else window.history.pushState(null, '', url)
  }
  return parseAppRoute(url.pathname)
}
