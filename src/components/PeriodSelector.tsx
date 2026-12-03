import { useId, useRef, useState } from 'react'
import { publicPeriods } from '../data/periods'
import type { Locale } from '../data/pilotSchema'

interface PeriodSelectorProps {
  locale: Locale
  periodId: string
  internal: boolean
  onChange: (id: string, replace?: boolean) => void
  onOpenSource: (id: string, opener: HTMLButtonElement) => void
}

export function PeriodSelector({ locale, periodId, internal, onChange, onOpenSource }: PeriodSelectorProps) {
  const [expanded, setExpanded] = useState(false)
  const inputId = useId()
  const drag = useRef<'start' | 'moving' | null>(null)
  const index = publicPeriods.findIndex(period => period.id === periodId)
  const period = publicPeriods[index]
  const { from_year, to_year } = period.evidence_window
  const en = locale === 'en'
  const spokenYear = `${en ? 'Circa' : 'Hacia'} ${period.representative_year}`

  return (
    <div className="period-selector">
      {internal && (
        <div className="period-selector__status">
          <span aria-hidden="true" />
          {en ? 'Internal review · not for publication' : 'Revisión interna · no publicar'}
        </div>
      )}
      <button
        type="button"
        className="period-selector__toggle"
        aria-expanded={expanded}
        aria-controls={`${inputId}-details`}
        aria-label={`${en ? 'Historical period' : 'Periodo histórico'}, ${period.short_label[locale]}`}
        onClick={() => setExpanded(!expanded)}
      >
        {period.short_label[locale]}
        <span aria-hidden="true" />
      </button>
      <div id={`${inputId}-details`} className="period-selector__details">
        <label className="period-selector__label" htmlFor={inputId}>
          {en ? 'Historical period' : 'Periodo histórico'}
        </label>
        <div className="period-selector__scale">
          <input
            id={inputId}
            type="range"
            min={0}
            max={publicPeriods.length - 1}
            step={1}
            value={index}
            style={{ width: `calc(100% - ${100 / publicPeriods.length}% + 16px)` }}
            aria-valuetext={`${spokenYear}. ${period.coverage[locale]}`}
            aria-describedby={`${inputId}-window`}
            onPointerDown={() => { drag.current = 'start' }}
            onPointerUp={() => { drag.current = null }}
            onPointerCancel={() => { drag.current = null }}
            onKeyDown={() => { drag.current = null }}
            onChange={event => {
              onChange(publicPeriods[event.currentTarget.valueAsNumber].id, drag.current === 'moving')
              if (drag.current !== null) drag.current = 'moving'
            }}
          />
          <div className="period-selector__stops">
            {publicPeriods.map(stop => (
              <button
                key={stop.id}
                type="button"
                aria-pressed={stop.id === periodId}
                onClick={() => onChange(stop.id)}
              >
                {stop.short_label[locale]}
              </button>
            ))}
          </div>
        </div>
        <strong className="period-selector__title">{period.label[locale]}</strong>
        <p className="period-selector__window" id={`${inputId}-window`}>
          {en ? 'Evidence window' : 'Ventana documental'} · {from_year}–{to_year}
        </p>
        <p className="period-selector__coverage">{period.coverage[locale]}</p>
        {period.featured_sources && (
          <ul className="period-source-list" aria-label={en ? 'Archive records' : 'Fichas de archivo'}>
            {period.featured_sources.map(source => (
              <li key={source.source_id}>
                <button type="button" aria-haspopup="dialog" onClick={event => onOpenSource(source.source_id, event.currentTarget)}>
                  {source.label[locale]}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
