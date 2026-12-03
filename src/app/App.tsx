import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FeatureDrawer } from '../components/FeatureDrawer'
import { Header } from '../components/Header'
import { LayerControl } from '../components/LayerControl'
import { MapLocationControl } from '../components/MapLocationControl'
import { PeriodSelector } from '../components/PeriodSelector'
import { SourcesPanel } from '../components/SourcesPanel'
import { PlacePanel } from '../components/PlacePanel'
import { CATEGORY_CONFIG } from '../data/categories'
import {
  localizeEntityPresentation,
  publicEntityPresentationsById,
} from '../data/entityPresentation'
import {
  geometryAuditSummary,
  gazetteerByFeatureId,
  historicalFeatureCollection,
  sourcesById,
} from '../data/historicalData'
import {
  localizeInternalComparison,
  type InternalComparisonDataset,
  type InternalComparisonLoader,
  type PeriodUnavailableSelection,
} from '../data/internalComparisonTypes'
import {
  localizeFeature,
  localizeFeatures,
  pilotRoute,
  placeById,
  placePath,
  resolveLocale,
  routePath,
  type AppRoute,
} from '../data/pilot'
import type { Locale, PlaceStop } from '../data/pilotSchema'
import { defaultPeriodId, excavationNamesById, getPeriodDefinition, locatedSiteCollection, publicPeriods } from '../data/periods'
import { placePeriodSources, readMapNavigation, writeMapNavigation } from '../data/mapNavigation'
import type { AtlasMapCollection, AtlasMapFeature, FeatureCategory } from '../data/schema'
import { publicPeriodData } from '../data/publicPeriodsData'
import type { SearchPlace } from '../data/search'
import { messages } from '../i18n/messages'
import { useMapLocation } from '../location/useMapLocation'

const MapView = lazy(() => import('../map/MapView').then((module) => ({ default: module.MapView })))
const NO_PILOT_PLACES: readonly PlaceStop[] = []
const DEFAULT_INTERNAL_COMPARISON_LOADER: InternalComparisonLoader | null = __ENABLE_INTERNAL_C1550__
  ? () => import('../data/internalComparisonData').then((module) => module.internalComparisonDataset)
  : null

interface AppProps {
  internalComparisonLoader?: InternalComparisonLoader | null
}

export function App({ internalComparisonLoader = DEFAULT_INTERNAL_COMPARISON_LOADER }: AppProps = {}) {
  const isInternalComparison = internalComparisonLoader !== null
  const routeReopenRef = useRef<HTMLButtonElement>(null)
  const restoreRouteFocusRef = useRef(false)
  const initialUrl = useMemo(() => new URL(window.location.href), [])
  const { featureId: initialFeatureId, period: initialPeriod, route: initialRoute } = useMemo(
    () => readMapNavigation(initialUrl, isInternalComparison),
    [initialUrl, isInternalComparison],
  )
  const [locale, setLocale] = useState<Locale>(() => resolveLocale(initialUrl, navigator.languages))
  const [appRoute, setAppRoute] = useState<AppRoute>(initialRoute)
  const [isDrawerOpen, setIsDrawerOpen] = useState(Boolean(initialFeatureId))
  const [isPlacePanelOpen, setIsPlacePanelOpen] = useState(
    !initialFeatureId && (initialRoute.kind === 'route' || initialRoute.kind === 'place'),
  )
  const [isLayerControlOpen, setIsLayerControlOpen] = useState(false)
  const [isHistoricalVisible, setIsHistoricalVisible] = useState(true)
  const [isModernVisible, setIsModernVisible] = useState(true)
  const [modernStrength, setModernStrength] = useState(0.55)
  const [historicalOpacity, setHistoricalOpacity] = useState(0.85)
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(initialFeatureId)
  const [comparisonPeriod, setComparisonPeriod] = useState(initialPeriod)
  // undefined closes the catalog; null opens the period list; an ID opens that record.
  const [catalogSource, setCatalogSource] = useState<string | null>()
  const [internalDataset, setInternalDataset] = useState<InternalComparisonDataset | null>(null)
  const [internalDataError, setInternalDataError] = useState(false)
  const [visibleCategories, setVisibleCategories] = useState<Set<FeatureCategory>>(
    () => new Set(Object.keys(CATEGORY_CONFIG) as FeatureCategory[]),
  )
  const mapLocation = useMapLocation()
  const [isFollowingLocation, setIsFollowingLocation] = useState(false)
  const [locationRecenterRequest, setLocationRecenterRequest] = useState(0)
  const text = useMemo(() => messages(locale), [locale])

  useEffect(() => {
    if (!internalComparisonLoader) return
    let cancelled = false
    internalComparisonLoader()
      .then((dataset) => {
        if (!cancelled) setInternalDataset(dataset)
      })
      .catch(() => {
        if (!cancelled) setInternalDataError(true)
      })
    return () => { cancelled = true }
  }, [internalComparisonLoader])

  const localizedFeatures = useMemo(
    () => localizeFeatures(historicalFeatureCollection.features, locale),
    [locale],
  )
  const internalView = useMemo(
    () => internalDataset ? localizeInternalComparison(internalDataset, locale) : null,
    [internalDataset, locale],
  )
  const privateReview = isInternalComparison && comparisonPeriod === 'c1550'
  const period = getPeriodDefinition(comparisonPeriod)
  const localizedFeaturesById = useMemo(
    () => new Map(localizedFeatures.map((feature) => [feature.id, feature])),
    [localizedFeatures],
  )
  const siteCollection = useMemo(() => locatedSiteCollection(period, localizedFeaturesById, locale),
    [period, localizedFeaturesById, locale])
  const datedFeatures = useMemo(() => publicPeriodData.features(comparisonPeriod, locale), [comparisonPeriod, locale])
  const periodStates = publicPeriodData.states.get(comparisonPeriod)
  const selectedState = selectedFeatureId ? periodStates?.get(selectedFeatureId) : undefined
  const activeCollection = useMemo<AtlasMapCollection>(() => {
    const baseline = comparisonPeriod === defaultPeriodId ? localizedFeatures : []
    const features = new Map<string, AtlasMapFeature>(baseline.map(feature => [feature.id, feature]))
    for (const feature of datedFeatures) features.set(feature.id, feature)
    if (privateReview) for (const feature of internalView?.collection.features ?? []) features.set(feature.id, feature)
    for (const site of siteCollection.features) if (!features.has(site.id)) features.set(site.id, site)
    return { type: 'FeatureCollection', features: [...features.values()] }
  }, [comparisonPeriod, localizedFeatures, datedFeatures, privateReview, internalView, siteCollection])
  const activeFeatures = activeCollection.features
  const searchPlaces = useMemo(() => {
    const results = new Map<string, SearchPlace>(activeFeatures.map(f => [f.id, f]))
    for (const site of siteCollection.features) {
      const place = results.get(site.id)
      if (place && place !== site) {
        results.set(site.id, { ...place, properties: { ...place.properties,
          modern_search_terms: [...place.properties.modern_search_terms, ...site.properties.modern_search_terms],
        } })
      }
    }
    function add(id: string, name: string, aliases: string[]) {
      if (!results.has(id)) results.set(id, { id, properties: {
        name, aliases, historical_name: null, modern_name: null, modern_search_terms: [],
      } })
    }
    for (const state of periodStates?.values() ?? []) add(state.place_id, state.name[locale], [...state.aliases, state.name.es, state.name.en])
    for (const [id, record] of placePeriodSources) {
      if (record.periods[comparisonPeriod]?.length) add(id, record.name, [])
    }
    return [...results.values()]
  }, [activeFeatures, comparisonPeriod, locale, periodStates, siteCollection])
  const selectedOriginalFeature = useMemo(
    () => comparisonPeriod === 'c1492'
      ? historicalFeatureCollection.features.find((feature) => feature.id === selectedFeatureId) ?? null
      : null,
    [comparisonPeriod, selectedFeatureId],
  )
  const selectedLocalization = useMemo(
    () => selectedOriginalFeature ? localizeFeature(selectedOriginalFeature, locale) : null,
    [locale, selectedOriginalFeature],
  )
  const selectedPresentation = useMemo(() => {
    if (!selectedFeatureId) return null
    const presentation = publicEntityPresentationsById.get(selectedFeatureId)
    return presentation ? localizeEntityPresentation(presentation, locale) : null
  }, [locale, selectedFeatureId])
  const selectedFeature = activeFeatures.find((feature) => feature.id === selectedFeatureId) ?? null
  const coverage = selectedFeatureId ? placePeriodSources.get(selectedFeatureId) : undefined
  const placeName = selectedFeatureId && (
    selectedState?.name[locale] ?? selectedPresentation?.canonicalName ?? excavationNamesById.get(selectedFeatureId)?.[locale]
    ?? coverage?.name ?? localizedFeaturesById.get(selectedFeatureId)?.properties.name
    ?? internalView?.detailsById.get(selectedFeatureId)?.localizedFeature.properties.name
    ?? publicPeriodData.names.get(selectedFeatureId)?.[locale]
  )
  const documentedStops = publicPeriods.filter(stop => {
    if (!selectedFeatureId) return false
    if (publicPeriodData.states.get(stop.id)?.has(selectedFeatureId)) return true
    if (coverage?.periods[stop.id]?.length) return true
    if (stop.id === defaultPeriodId) return localizedFeaturesById.has(selectedFeatureId)
    return stop.id === internalDataset?.period.id && internalView?.detailsById.has(selectedFeatureId)
  })
  const periodSources = (coverage?.periods[comparisonPeriod] ?? []).flatMap(id => sourcesById.get(id) ?? [])
  const selectedPeriodDetail = comparisonPeriod === 'c1550' && selectedFeatureId
    ? internalView?.detailsById.get(selectedFeatureId) ?? null
    : null
  const unavailableSelection = useMemo<PeriodUnavailableSelection | null>(() => {
    if (!selectedFeatureId || selectedFeature || !internalView) return null
    if (comparisonPeriod !== 'c1550' && comparisonPeriod !== 'c1492') return null
    if (comparisonPeriod === 'c1550') {
      const publicFeature = localizedFeatures.find((feature) => feature.id === selectedFeatureId)
      if (!publicFeature) return null
      return {
        featureId: selectedFeatureId,
        name: publicFeature.properties.name,
        currentPeriod: 'c1550',
        alternativePeriod: 'c1492',
        reason: 'outside_review_slice',
      }
    }
    const c1550Feature = internalView.collection.features.find((feature) => feature.id === selectedFeatureId)
    if (!c1550Feature) return null
    return {
      featureId: selectedFeatureId,
      name: c1550Feature.properties.name,
      currentPeriod: 'c1492',
      alternativePeriod: 'c1550',
      reason: 'not_yet_present',
    }
  }, [comparisonPeriod, internalView, localizedFeatures, selectedFeature, selectedFeatureId])

  const categoryCounts = useMemo(() => {
    const counts = Object.fromEntries(
      (Object.keys(CATEGORY_CONFIG) as FeatureCategory[]).map((category) => [category, 0]),
    ) as Record<FeatureCategory, number>
    for (const feature of activeFeatures) counts[feature.properties.category] += 1
    return counts
  }, [activeFeatures])

  const selectFeature = useCallback((featureId: string, targetPeriod = comparisonPeriod) => {
    const target = getPeriodDefinition(targetPeriod)
    const site = target.located_sites?.find(candidate => candidate.place_id === featureId)
    const reviewCategory = targetPeriod === 'c1550'
      ? internalView?.detailsById.get(featureId)?.localizedFeature.properties.category : undefined
    const record = publicPeriodData.states.get(targetPeriod)?.get(featureId)
    const category = reviewCategory ?? (record?.state === 'mapped' ? record.category : undefined) ?? site?.point_use?.category ?? site?.excavation?.category
      ?? (targetPeriod === defaultPeriodId || site ? localizedFeaturesById.get(featureId)?.properties.category : undefined)
    if (!category && !record && !placePeriodSources.get(featureId)?.periods[targetPeriod]?.length) return
    setComparisonPeriod(targetPeriod)
    setSelectedFeatureId(featureId)
    setIsDrawerOpen(true)
    setIsPlacePanelOpen(false)
    setIsHistoricalVisible(true)
    if (category) setVisibleCategories((current) => current.has(category)
      ? current
      : new Set(current).add(category))
    setAppRoute(writeMapNavigation(featureId, targetPeriod))
  }, [comparisonPeriod, internalView, localizedFeaturesById])

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false)
    setSelectedFeatureId(null)
    const route = writeMapNavigation(null, comparisonPeriod)
    setAppRoute(route)
    setIsPlacePanelOpen(route.kind === 'place' || route.kind === 'route')
  }, [comparisonPeriod])

  const selectPeriod = useCallback((period: string, replace = false) => {
    if (period === comparisonPeriod) return
    const site = getPeriodDefinition(period).located_sites?.find(candidate => candidate.place_id === selectedFeatureId)
    const record = selectedFeatureId ? publicPeriodData.states.get(period)?.get(selectedFeatureId) : undefined
    const category = (record?.state === 'mapped' ? record.category : undefined) ?? site?.point_use?.category ?? site?.excavation?.category
      ?? (selectedFeatureId && period === defaultPeriodId ? localizedFeaturesById.get(selectedFeatureId)?.properties.category : undefined)
    if (category) {
      setVisibleCategories(current => current.has(category) ? current : new Set(current).add(category))
    }
    setComparisonPeriod(period)
    setIsHistoricalVisible(true)
    setIsLayerControlOpen(false)
    const route = writeMapNavigation(selectedFeatureId, period, replace)
    setAppRoute(route)
    setIsPlacePanelOpen(!selectedFeatureId && period === defaultPeriodId && Boolean(route.place || route.kind === 'route'))
  }, [comparisonPeriod, selectedFeatureId, localizedFeaturesById])

  const selectPlace = useCallback((placeId: string) => {
    const place = placeById.get(placeId)
    if (!place) return
    const url = new URL(window.location.href)
    url.pathname = placePath(place.slug)
    url.searchParams.delete('feature')
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`)
    setAppRoute({ kind: 'place', place })
    setSelectedFeatureId(null)
    setIsDrawerOpen(false)
    setIsPlacePanelOpen(true)
  }, [])

  const openRoute = useCallback(() => {
    const url = new URL(window.location.href)
    url.pathname = routePath()
    url.searchParams.delete('feature')
    url.searchParams.delete('period')
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`)
    setAppRoute({ kind: 'route', place: null })
    setComparisonPeriod(defaultPeriodId)
    setSelectedFeatureId(null)
    setIsDrawerOpen(false)
    setIsPlacePanelOpen(true)
  }, [])

  const closePlacePanel = useCallback(() => {
    restoreRouteFocusRef.current = true
    setIsPlacePanelOpen(false)
  }, [])

  useEffect(() => {
    if (isPlacePanelOpen || !restoreRouteFocusRef.current) return
    routeReopenRef.current?.focus()
    restoreRouteFocusRef.current = false
  }, [isPlacePanelOpen])

  function openCatalog(sourceId: string | null, opener: HTMLButtonElement) {
    // The native dialog restores the previously focused element. Touching a
    // button in WebKit leaves focus elsewhere unless we set it before showModal.
    opener.focus({ preventScroll: true })
    setCatalogSource(sourceId)
  }

  const toggleLocale = useCallback(() => {
    const next: Locale = locale === 'es' ? 'en' : 'es'
    const url = new URL(window.location.href)
    url.searchParams.set('lang', next)
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`)
    setLocale(next)
  }, [locale])

  useEffect(() => {
    const restoreUrlState = () => {
      setCatalogSource(undefined)
      const url = new URL(window.location.href)
      const { route: restoredRoute, featureId, period: restoredPeriod } = readMapNavigation(url, isInternalComparison)
      setLocale(resolveLocale(url, navigator.languages))
      setAppRoute(restoredRoute)
      setSelectedFeatureId(featureId)
      setComparisonPeriod(restoredPeriod)
      setIsLayerControlOpen(false)
      setIsHistoricalVisible(true)
      setIsDrawerOpen(Boolean(featureId))
      setIsPlacePanelOpen(!featureId && (restoredRoute.kind === 'place' || restoredRoute.kind === 'route'))
    }
    window.addEventListener('popstate', restoreUrlState)
    return () => window.removeEventListener('popstate', restoreUrlState)
  }, [isInternalComparison])

  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'es-ES'
    document.title = appRoute.place
      ? `${appRoute.place.title[locale]} · Granada Histórica`
      : appRoute.kind === 'route'
        ? `${pilotRoute.title[locale]} · Granada Histórica`
        : 'Granada Histórica'
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) {
      description.content = appRoute.place?.introduction[locale]
        ?? (appRoute.kind === 'route' ? pilotRoute.description[locale] : text.metaDescription)
    }
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!robots) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      document.head.append(robots)
    }
    robots.content = isInternalComparison || (pilotRoute.status === 'preview' && appRoute.kind !== 'map')
      ? 'noindex,nofollow'
      : 'index,follow'
  }, [appRoute, isInternalComparison, locale, text.metaDescription])

  const toggleCategory = (category: FeatureCategory) => {
    setVisibleCategories((current) => {
      const next = new Set(current)
      if (next.has(category)) next.delete(category)
      else next.add(category)
      return next
    })
    if (selectedFeature?.properties.category === category && visibleCategories.has(category)) closeDrawer()
  }

  const activeLocation = mapLocation.state.status === 'active' ? mapLocation.state : null
  const showPilot = comparisonPeriod === 'c1492' && (appRoute.kind === 'route' || appRoute.kind === 'place')

  const activateLocation = () => {
    setIsLayerControlOpen(false)
    setIsFollowingLocation(true)
    if (mapLocation.state.status === 'active') {
      setLocationRecenterRequest((current) => current + 1)
    } else {
      mapLocation.request()
    }
  }

  const stopLocation = () => {
    mapLocation.stop()
    setIsFollowingLocation(false)
  }

  return (
    <main className="app-shell">
      <a className="skip-link" href="#map-canvas">{text.skipMap}</a>

      <Header
        features={searchPlaces}
        onSelectFeature={selectFeature}
        onOpenInfo={() => {
          setSelectedFeatureId(null)
          setIsPlacePanelOpen(false)
          setIsDrawerOpen(true)
          setAppRoute(writeMapNavigation(null, comparisonPeriod))
        }}
        onToggleLocale={toggleLocale}
        text={text}
      />

      <section className="map-workspace" aria-label={text.mapWorkspace}>
        <Suspense fallback={<div className="map-status" role="status">{text.loadingMap}</div>}>
          <MapView
            featureCollection={activeCollection}
            periodId={comparisonPeriod}
            historicalVisible={isHistoricalVisible}
            historicalOpacity={historicalOpacity}
            modernVisible={isModernVisible}
            modernStrength={modernStrength}
            selectedFeatureId={selectedFeatureId}
            visibleCategories={[...visibleCategories]}
            pilotPlaces={showPilot ? pilotRoute.stops : NO_PILOT_PLACES}
            activePlaceId={appRoute.place?.id ?? null}
            visitorLocation={activeLocation?.fix ?? null}
            visitorLocationTrackingId={activeLocation?.trackingId ?? null}
            isFollowingLocation={isFollowingLocation}
            locationRecenterRequest={locationRecenterRequest}
            onLocationFollowChange={setIsFollowingLocation}
            onSelectFeature={selectFeature}
            onSelectPlace={selectPlace}
            text={text}
          />
        </Suspense>

        {privateReview && !internalDataset && (
          <div className={`map-status ${internalDataError ? 'map-status--error' : ''}`} role="status">
            {internalDataError
              ? (locale === 'en' ? 'The internal c. 1550 slice could not be loaded.' : 'No se ha podido cargar el corte interno de c. 1550.')
              : (locale === 'en' ? 'Loading the internal c. 1550 slice…' : 'Cargando el corte interno de c. 1550…')}
          </div>
        )}

        <div className="map-period-tools">
          {appRoute.kind === 'map' || comparisonPeriod !== defaultPeriodId ? (
            <PeriodSelector
              locale={locale}
              periodId={comparisonPeriod}
              internal={isInternalComparison}
              onChange={selectPeriod}
              onOpenSource={openCatalog}
            />
          ) : (
            <div className="period-badge" aria-label={text.periodEyebrow}>
              <span className="period-badge__eyebrow">{text.periodEyebrow}</span>
              <strong>{getPeriodDefinition(comparisonPeriod).label[locale]}</strong>
            </div>
          )}

          <SourcesPanel periodId={comparisonPeriod} locale={locale} sourceId={catalogSource}
            onOpen={opener => openCatalog(null, opener)} onClose={() => setCatalogSource(undefined)}
            onSelectPlace={selectFeature} />

          {showPilot && !isPlacePanelOpen && !isDrawerOpen && (
            <button ref={routeReopenRef} className="route-reopen-button" type="button" onClick={() => setIsPlacePanelOpen(true)}>
              {appRoute.place ? appRoute.place.title[locale] : pilotRoute.title[locale]}
            </button>
          )}

          {pilotRoute.status === 'active' && appRoute.kind === 'map' && (
            <button ref={routeReopenRef} className="route-reopen-button" type="button" onClick={openRoute}>{pilotRoute.title[locale]}</button>
          )}
        </div>

        <div className="map-control-stack">
          <MapLocationControl
            locale={locale}
            state={mapLocation.state}
            isFollowing={isFollowingLocation}
            onActivate={activateLocation}
          />
          <LayerControl
            isOpen={isLayerControlOpen}
            historicalVisible={isHistoricalVisible}
            historicalOpacity={historicalOpacity}
            modernVisible={isModernVisible}
            modernStrength={modernStrength}
            visibleCategories={visibleCategories}
            categoryCounts={categoryCounts}
            onToggle={() => setIsLayerControlOpen((isOpen) => !isOpen)}
            onClose={() => setIsLayerControlOpen(false)}
            onToggleHistorical={() => setIsHistoricalVisible((visible) => !visible)}
            onToggleModern={() => setIsModernVisible((visible) => !visible)}
            onChangeModernStrength={setModernStrength}
            onChangeHistoricalOpacity={setHistoricalOpacity}
            onToggleCategory={toggleCategory}
            onShowAllCategories={() => setVisibleCategories(new Set(Object.keys(CATEGORY_CONFIG) as FeatureCategory[]))}
            onHideAllCategories={() => {
              setVisibleCategories(new Set())
              closeDrawer()
            }}
            text={text}
          />
        </div>

        <div className="map-note" role="note">
          <span className="map-note__mark" aria-hidden="true" />
          <span>{privateReview
            ? (locale === 'en'
                ? `M10.5 candidate · ${internalDataset?.records.length ?? 0} research features · specialist approval pending`
                : `Candidato M10.5 · ${internalDataset?.records.length ?? 0} entidades en investigación · aprobación especialista pendiente`)
            : comparisonPeriod === defaultPeriodId
              ? text.auditNote(geometryAuditSummary.verified + datedFeatures.length, geometryAuditSummary.total + datedFeatures.length)
              : activeFeatures.length
                ? (locale === 'en' ? 'Select a mapped place to see its evidence' : 'Selecciona un lugar del mapa para consultar sus fuentes')
                : (locale === 'en' ? 'Base map · historical geometry unavailable for this period' : 'Mapa base · sin geometría histórica publicada para este periodo')}</span>
        </div>
      </section>

      <PlacePanel
        isOpen={isPlacePanelOpen && showPilot}
        locale={locale}
        place={appRoute.place}
        featuresById={localizedFeaturesById}
        locationState={mapLocation.state}
        onClose={closePlacePanel}
        onSelectPlace={(place) => selectPlace(place.id)}
        onSelectFeature={selectFeature}
        onLocate={activateLocation}
        onClearLocation={stopLocation}
      />

      <FeatureDrawer
        isOpen={isDrawerOpen}
        feature={selectedLocalization?.feature ?? selectedPeriodDetail?.localizedFeature ?? null}
        gazetteerEntry={selectedOriginalFeature ? gazetteerByFeatureId.get(selectedOriginalFeature.id) ?? null : null}
        sourcesById={sourcesById}
        onClose={closeDrawer}
        isLanguageFallback={comparisonPeriod === 'c1492' ? selectedLocalization?.isFallback ?? false : false}
        presentation={selectedPresentation}
        periodDetail={selectedPeriodDetail}
        publicState={selectedState}
        unavailableSelection={periodSources.length || selectedState ? null : unavailableSelection}
        placeName={selectedFeature?.properties.name ?? placeName ?? undefined}
        documentedStops={documentedStops}
        periodSources={periodSources}
        site={period.located_sites?.find(site => site.place_id === selectedFeatureId)}
        onOpenSource={openCatalog}
        onSelectPeriod={selectPeriod}
        currentPeriod={comparisonPeriod}
        text={text}
      />
    </main>
  )
}
