import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import type { Locale } from '../data/pilotSchema'

const SourceCatalog = lazy(() => import('./SourceCatalog'))

interface SourcesPanelProps {
  periodId: string
  locale: Locale
  sourceId: string | null | undefined
  onOpen: (opener: HTMLButtonElement) => void
  onClose: () => void
  onSelectPlace: (id: string, period: string) => void
}

export function SourcesPanel({ periodId, locale, sourceId, onOpen, onClose, onSelectPlace }: SourcesPanelProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const open = sourceId !== undefined
  useLayoutEffect(() => {
    if (open) dialog.current?.showModal()
    else if (dialog.current?.open) dialog.current.close()
  }, [open])
  const en = locale === 'en'
  const title = en ? 'Sources' : 'Fuentes'

  return (
    <>
      <button type="button" className="catalog-trigger" aria-haspopup="dialog" onClick={event => onOpen(event.currentTarget)}>{title}</button>
      <dialog ref={dialog} className="catalog-panel" aria-labelledby="catalog-title" onClose={onClose}>
        <header className="catalog-heading">
          <h2 id="catalog-title">{title}</h2>
          <form method="dialog">
            <button type="submit" className="icon-button" aria-label={en ? 'Close sources' : 'Cerrar fuentes'}>
              <span aria-hidden="true">×</span>
            </button>
          </form>
        </header>
        {open && (
          <Suspense fallback={<p role="status">{en ? 'Loading sources…' : 'Cargando fuentes…'}</p>}>
            <SourceCatalog periodId={periodId} locale={locale} sourceId={sourceId} onSelectPlace={(id, stop) => {
              dialog.current?.close()
              onSelectPlace(id, stop)
            }} />
          </Suspense>
        )}
      </dialog>
    </>
  )
}
