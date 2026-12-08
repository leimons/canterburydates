// ============================================================
// COMPONENT: ProfileCard
// One dating-profile card. The picture fills the whole card and
// the text sits on top of it.
//   - c       -> candidate object (see data.js)
//   - fly     -> null | 'left' | 'right' (programmatic swipe)
//   - onSwipe -> called with 'left' | 'right' after a drag
//
// Real photos: add `image: '/images/alisoun.jpg'` to a candidate in
// data.js (file goes in /public/images). Without it, the card uses
// the candidate's colour + a big emoji.
// ============================================================
import { useState, useRef } from 'react'
import { DISPLAY } from '../theme'

const THRESHOLD = 60 // px of drag that counts as a swipe
const FLICK_MIN = 25 // px: a quick flick only needs this much...
const FLICK_SPEED = 0.4 // ...at this speed (px per ms)

export default function ProfileCard({ c, fly, onSwipe }) {
  const [dx, setDx] = useState(0) // how far it's been dragged
  const [drag, setDrag] = useState(false)
  const startX = useRef(null) // null = not dragging
  const dxRef = useRef(0) // latest dx, safe to read inside handlers
  const startT = useRef(0) // when the drag began (for flick speed)

  const x = fly ? (fly === 'right' ? 1400 : -1400) : dx
  const tilt = Math.max(-25, Math.min(25, x / 20))

  // --- Drag handling ---
  const onDown = (e) => {
    startX.current = e.clientX
    startT.current = Date.now()
    dxRef.current = 0
    setDrag(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e) => {
    if (startX.current === null) return
    dxRef.current = e.clientX - startX.current
    setDx(dxRef.current)
  }
  const onUp = () => {
    if (startX.current === null) return
    startX.current = null
    setDrag(false)
    const d = dxRef.current
    const speed = Math.abs(d) / Math.max(1, Date.now() - startT.current)
    if (Math.abs(d) > THRESHOLD || (Math.abs(d) > FLICK_MIN && speed > FLICK_SPEED)) onSwipe(d > 0 ? 'right' : 'left')
    else setDx(0)
  }
  const onCancel = () => {
    startX.current = null
    setDrag(false)
    setDx(0)
  }

  return (
    <article
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onCancel}
      style={{
        transform: `translateX(${x}px) rotate(${tilt}deg)`,
        transition: drag ? 'none' : 'transform .3s',
        touchAction: 'pan-y',
      }}
      className="absolute inset-0 cursor-grab select-none overflow-hidden rounded-3xl text-[color:var(--text)] shadow-2xl active:cursor-grabbing"
    >
      {/* --- Picture (fills the whole card) --- */}
      <div className="absolute inset-0" style={{ background: c.color }}>
        {c.image ? (
          <img src={c.image} alt="" draggable={false} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-3/5 place-items-center text-[8rem] leading-none sm:text-[12rem]">{c.emoji}</div>
        )}
      </div>

      {/* --- Dark fade so the text stays readable --- */}
      <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--scrim)] via-[color:var(--scrim-mid)] to-transparent" />

      {/* --- Swipe stamps --- */}
      <span className="absolute left-6 top-6 rounded-lg border-2 border-[color:var(--gold)] px-3 py-1 text-xl font-bold text-[color:var(--gold)]" style={{ opacity: Math.max(0, dx / 100) }}>
        Match?
      </span>
      <span className="absolute right-6 top-6 rounded-lg border-2 border-[color:var(--text)] px-3 py-1 text-xl font-bold text-[color:var(--text)]" style={{ opacity: Math.max(0, -dx / 100) }}>
        Pass
      </span>

      {/* --- Text over the picture: name, job, bio, tags --- */}
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
        <h3 className={`${DISPLAY} text-4xl sm:text-6xl`}>
          {c.name}, {c.age}
        </h3>
        <p className="mt-1 text-sm text-[color:var(--text-muted)] sm:text-base">
          {c.job}, {c.distance}
        </p>
        <p className="mt-3 max-w-2xl leading-relaxed sm:text-lg">{c.bio}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {c.tags.map((t) => (
            <span key={t} className="rounded-full border border-[color:var(--line)] bg-[color:var(--scrim-soft)] px-3 py-1 text-sm">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
