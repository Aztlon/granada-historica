import { useEffect, useMemo, useRef, useState } from 'react'
import { getPeriodDefinition, publicPeriods } from '../data/periods'
import type { Locale } from '../data/pilotSchema'
import type { CatalogAssociation } from '../data/schema'
import { browseSources } from '../data/sourceCatalog'

const typeLabels: Record<string, Record<Locale, string>> = {
  archaeological_report: { es: 'Informe arqueológico', en: 'Archaeological report' },
  archival_document: { es: 'Documento de archivo', en: 'Archival document' },
  archival_finding_aid: { es: 'Instrumento de descripción', en: 'Archival finding aid' },
  collaborative_geospatial_dataset: { es: 'Datos cartográficos colaborativos', en: 'Collaborative map data' },
  conference_paper: { es: 'Comunicación a congreso', en: 'Conference paper' },
  doctoral_thesis: { es: 'Tesis doctoral', en: 'Doctoral thesis' },
  historical_map: { es: 'Cartografía histórica', en: 'Historical map' },
  institutional_catalogue: { es: 'Catálogo institucional', en: 'Institutional catalog' },
  institutional_guide: { es: 'Guía institucional', en: 'Institutional guide' },
  institutional_plan: { es: 'Plan institucional', en: 'Institutional plan' },
  institutional_report: { es: 'Informe institucional', en: 'Institutional report' },
  institutional_webpage: { es: 'Página institucional', en: 'Institutional webpage' },
  official_geospatial_dataset: { es: 'Datos geográficos oficiales', en: 'Official geospatial data' },
  official_orthophoto_service: { es: 'Servicio oficial de ortofotografía', en: 'Official orthophoto service' },
  press_report: { es: 'Crónica de prensa', en: 'Press report' },
  scholarly_article: { es: 'Artículo académico', en: 'Scholarly article' },
  scholarly_article_summary: { es: 'Resumen académico', en: 'Scholarly abstract' },
  scholarly_cartographic_study: { es: 'Estudio cartográfico', en: 'Cartographic study' },
  scholarly_chapter: { es: 'Capítulo de libro', en: 'Book chapter' },
  scholarly_monograph: { es: 'Monografía', en: 'Scholarly monograph' },
}

const roleLabels: Record<string, Record<Locale, string>> = {
  place: { es: 'Evidencia local', en: 'Place evidence' },
  area: { es: 'Evidencia territorial', en: 'Area evidence' },
  context: { es: 'Contexto histórico', en: 'Historical context' },
  modern_reference: { es: 'Referencia actual', en: 'Modern reference' },
  research_notice: { es: 'Anuncio de investigación', en: 'Research notice' },
}

type SelectPlace = (id: string, period: string) => void

function Association({ entry, locale, selectedStop, onSelectPlace }: {
  entry: CatalogAssociation; locale: Locale; selectedStop: string | null; onSelectPlace: SelectPlace
}) {
  const en = locale === 'en'
  const stops = publicPeriods.filter(stop => entry.stop_ids.includes(stop.id) && (!selectedStop || stop.id === selectedStop))
  return (
    <section className="catalog-evidence">
      <h3>{roleLabels[entry.role]?.[locale] ?? entry.role}</h3>
      <dl>
        <dt>{en ? 'Represented dates' : 'Fechas representadas'}</dt>
        <dd lang={entry.represented_dates ? 'es' : locale}>{entry.represented_dates ?? (en ? 'Undetermined' : 'Sin determinar')}</dd>
        {entry.stop_ids.length > 0 && <>
          <dt>{en ? 'Associated periods' : 'Periodos relacionados'}</dt>
          <dd>{entry.stop_ids.map(id => {
            const stop = publicPeriods.find(period => period.id === id)
            return stop?.short_label[locale] ?? `c. ${id.slice(1)} (${en ? 'catalog only' : 'solo catálogo'})`
          }).join(' · ')}</dd>
        </>}
        <dt>{en ? 'Geographic scope' : 'Ámbito geográfico'}</dt>
        <dd lang="es">{entry.geographic_scope}</dd>
        {entry.places.length > 0 && <>
          <dt>{en ? 'Related places' : 'Lugares relacionados'}</dt>
          <dd className="catalog-place-list">{entry.places.map(place => stops.length ? stops.map(stop =>
            <button type="button" className="catalog-place-link" key={place.id + stop.id}
              onClick={() => onSelectPlace(place.id, stop.id)}>{place.name} · {stop.short_label[locale]}</button>
          ) : <span key={place.id} lang="es">{place.name}</span>)}</dd>
        </>}
        <dt>{en ? 'What it documents' : 'Qué documenta'}</dt>
        <dd lang="es">{entry.supports}</dd>
        <dt>{en ? 'Source locator' : 'Localizador'}</dt>
        <dd lang="es">{entry.locator}</dd>
        <dt>{en ? 'Limits of the evidence' : 'Límites de la evidencia'}</dt>
        <dd lang="es">{entry.uncertainty}</dd>
      </dl>
    </section>
  )
}

export default function SourceCatalog({ periodId, locale, sourceId, onSelectPlace }: {
  periodId: string; locale: Locale; sourceId: string | null; onSelectPlace: SelectPlace
}) {
  const requestedRecord = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    if (!requestedRecord.current) return
    requestedRecord.current.open = true
    requestedRecord.current.querySelector('summary')?.focus()
  }, [sourceId])
  const [allPeriods, setAllPeriods] = useState(() => Boolean(sourceId &&
    !browseSources(periodId, '').some(record => record.source.id === sourceId)))
  const [query, setQuery] = useState('')
  const results = useMemo(() => browseSources(allPeriods ? null : periodId, query), [allPeriods, periodId, query])
  const en = locale === 'en'
  const period = getPeriodDefinition(periodId)
  return (
    <>
      <div className="catalog-filters">
        <fieldset>
          <legend className="sr-only">{en ? 'Catalog scope' : 'Ámbito del catálogo'}</legend>
          <label><input type="radio" name="catalog-scope" checked={!allPeriods} onChange={() => setAllPeriods(false)} />
            {period.short_label[locale]}</label>
          <label><input type="radio" name="catalog-scope" checked={allPeriods} onChange={() => setAllPeriods(true)} />
            {en ? 'Whole catalog' : 'Catálogo completo'}</label>
        </fieldset>
        <label>
          <span className="sr-only">{en ? 'Search sources' : 'Buscar fuentes'}</span>
          <input type="search" value={query} onChange={event => setQuery(event.target.value)}
            placeholder={en ? 'Title, author, place or identifier' : 'Título, autor, lugar o identificador'} />
        </label>
        <p role="status">{results.length} {en
          ? (results.length === 1 ? 'source' : 'sources')
          : (results.length === 1 ? 'fuente' : 'fuentes')}</p>
      </div>
      <div className="catalog-results">
        {results.length === 0 && <p>{en ? 'No sources match this selection.' : 'No hay fuentes para esta selección.'}</p>}
        {results.map(({ source, associations }) => (
          <details key={source.id} className="catalog-record" data-source-id={source.id} name="catalog-record"
            ref={source.id === sourceId ? requestedRecord : undefined}>
            <summary>
              <strong>{source.title}</strong>
              <span>{source.author} · {source.year ?? (en ? 'n.d.' : 's. f.')}</span>
            </summary>
            <div className="catalog-record-body">
              <p>{typeLabels[source.type]?.[locale] ?? source.type} · {source.publisher}</p>
              <p>{en ? 'Publication date' : 'Fecha de publicación'} · {source.year ?? (en ? 'Unrecorded' : 'Sin registrar')}</p>
              {source.identifier && <p>{en ? 'Identifier' : 'Identificador'} · {source.identifier}</p>}
              {source.url && <a href={source.url} target="_blank" rel="noreferrer">{en ? 'Open source record' : 'Abrir la fuente'}</a>}
              {associations.map((entry, index) => <Association key={index} entry={entry} locale={locale}
                selectedStop={allPeriods ? null : periodId} onSelectPlace={onSelectPlace} />)}
            </div>
          </details>
        ))}
      </div>
    </>
  )
}
