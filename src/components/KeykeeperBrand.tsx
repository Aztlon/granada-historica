import { useEffect, useRef } from 'react'
import type { Locale } from '../data/pilotSchema'

function KeykeeperIllustration() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 108" aria-hidden="true" focusable="false">
    <defs>
     <pattern id="rind-speckle" width="13" height="11" patternUnits="userSpaceOnUse"><path d="M2 3l1 .6m5 5 .8-.4" fill="none" stroke="#741e32" strokeWidth="1.1" opacity=".42"/></pattern>
     <path id="fruit-body" d="M53 29c-15-5-32 4-36 19-4 14 2 32 13 40 6 4 14 6 21 6 21 0 36-14 36-35 0-19-11-31-26-31l-4 1z"/>
    </defs>
    <ellipse cx="54" cy="101" rx="38" ry="3" fill="#042f24" opacity=".8"/>
    <g stroke="#402735" strokeLinecap="round" strokeLinejoin="round">
     <g className="keeper-hop">
      <g fill="#eaa457" strokeWidth="2.4"><path d="m38 85-4 10 5 2 5-10m17 0 3 10 6-1-3-11"/></g>
      <g fill="#5a3433" strokeWidth="2"><path d="M33 93c-4 4-11 0-14 5-2 4 5 5 11 4l11-2-2-7zM63 93l-2 7c5 3 13 3 20 1 4-3 0-7-6-6l-7-3z"/></g>
      <path d="m20 101 19-2m24 2 16 .3" fill="none" stroke="#f3bf72" strokeWidth="1.6"/>
      <path d="M21 63q-7 9-12 5" fill="none" stroke="#402735" strokeWidth="6"/><path d="M21 63q-7 9-12 5" fill="none" stroke="#d99866" strokeWidth="3"/>
      <path d="M11 68c-1-4-3-6-5-5-1 1 0 3 0 4-4-3-6 0-3 3-3 2 0 6 4 6 4 0 6-5 4-8z" fill="#ffdb9c" strokeWidth="1.8"/>
      <use href="#fruit-body" fill="var(--keeper-rind)" strokeWidth="2.6"/>
      <path d="M19 54c2 14 8 26 21 30 18 6 36-3 45-18-2 15-14 27-32 27-22 0-35-16-34-39z" fill="#a72640" stroke="none"/>
      <use href="#fruit-body" fill="url(#rind-speckle)" stroke="none"/>
      <path d="M24 50c2-7 7-12 14-14m-17 20 1-2" fill="none" stroke="#fc917d" strokeWidth="3.3"/>
      <path d="m53 31-2-10 7 5 5-12 2 11 8-4-8 12" fill="#b62c46" strokeWidth="1.8"/>
      <g className="keeper-crown" transform="rotate(-13 39 28)">
       <path d="M22 29 18 10l10 7 5-12 7 11 10-10-2 21z" fill="#ecaa3d" strokeWidth="2"/>
       <path d="m21 13 7 7 5-11 6 10 8-9-3 12-20 2z" fill="#ffe397" stroke="none"/>
       <path d="M22 25q12-4 26-2l.2 6q-15-2-25 3z" fill="#e8a43e" strokeWidth="1.8"/>
       <path d="m25 27 3-1m11-1 4-.1" stroke="#ffe8a3" strokeWidth="2"/>
       <circle cx="34" cy="26" r="2" fill="#a82a40" stroke="none"/>
      </g>
      <g fill="#412634" stroke="none"><ellipse cx="47" cy="54" rx="3.1" ry="4.3"/><ellipse cx="67" cy="51" rx="3.1" ry="4.3"/></g>
      <path d="m43 47 5-1m15-3q4-1 6 1" strokeWidth="1.9" fill="none"/>
      <g fill="#ffe6bd" stroke="none"><circle cx="48" cy="53" r="1.1"/><circle cx="68" cy="50" r="1.1"/></g>
      <g fill="#f88577" stroke="none"><ellipse cx="38" cy="62" rx="6" ry="3.5" transform="rotate(-8 38 62)"/><ellipse cx="75" cy="58" rx="5" ry="3.2"/></g>
      <path d="M47 64q10 3 19-5c0 10-5 16-11 15-4-1-7-5-8-10z" fill="#482634" strokeWidth="1.8"/>
      <path d="M52 70q6-5 11-2-5 9-11 2z" fill="#ef857e" stroke="none"/>
      <g className="keeper-arm">
       <path d="M80 66q8 6 14-3" fill="none" strokeWidth="6"/>
       <path d="M80 66q8 6 14-3" fill="none" stroke="#efaf70" strokeWidth="3"/>
       <g className="keeper-key" transform="rotate(-16 98 62)">
        <path d="M99 58h25v-4h5v9h-5v4h-5v-6H99z" fill="#f4be57" strokeWidth="1.7"/>
        <path d="M89 66q-7-3-4-9 1-4 6-5l4-5 5 5q8 1 8 8 0 5-5 7v3H89z" fill="#e5a440" strokeWidth="2"/>
        <path d="M92 62q-5-2-2-5l5-4 5 4q4 4-1 6v2h-7z" fill="#24533b" strokeWidth="1.5"/>
        <path d="m105 59 16-.1m-33-4 5-5" fill="none" stroke="#ffeaab" strokeWidth="1.6"/>
       </g>
       <path d="M89 65c-3-2-3-4-1-5 2-1 3 1 5 2l3-1c3 0 4 3 2 5-2 3-6 3-9-1z" fill="#ffda9d" strokeWidth="1.6"/>
      </g>
     </g>
    </g></svg>
  )
}

export function KeykeeperBrand({ locale }: { locale: Locale }) {
  const brand = useRef<HTMLDivElement>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function turnKey() {
    const element = brand.current
    if (!element) return
    window.clearTimeout(timer.current)
    element.classList.remove('keeper-playing')
    // Restart the short animation even if the previous turn is still playing.
    void element.offsetWidth
    element.classList.add('keeper-playing')
    timer.current = window.setTimeout(() => element.classList.remove('keeper-playing'), 980)
  }

  return (
    <div className="brand-lockup keeper-brand" ref={brand}>
      <button
        type="button"
        className="keeper-button"
        aria-label={locale === 'en' ? 'Turn the golden key' : 'Girar la llave de oro'}
        onPointerEnter={event => { if (event.pointerType === 'mouse') turnKey() }}
        onFocus={event => { if (event.currentTarget.matches(':focus-visible')) turnKey() }}
        onClick={turnKey}
      >
        <KeykeeperIllustration />
      </button>
      <h1 className="keeper-title" aria-label="Granada Histórica">
        <span className="keeper-initial">g</span><span className="keeper-seeded-word">ranada histórica<svg
          className="keeper-arils" viewBox="0 0 76 72" aria-hidden="true" focusable="false"
        >
          <path d="M37 1Q60 20 50 32Q39 44 26 34Q14 23 37 1Z" />
          <path d="M16 39Q34 42 32 57Q31 72 16 70Q0 68 1 54Q2 43 16 39Z" />
          <path d="M59 38Q75 40 75 55Q75 69 60 70Q44 71 44 57Q43 44 59 38Z" />
        </svg></span>
      </h1>
    </div>
  )
}
