// ============================================================
// PAGE 2: Dating (the swipe deck)
//   - deck        -> array of candidate ids, first = top card
//   - onSwipe     -> (id, 'left' | 'right') handled in App.jsx
//   - inboxCount  -> number of matches (badge)
//   - onOpenInbox -> go to Inbox page
//   - toast       -> short message after a failed right-swipe
// ============================================================
import { useState } from 'react'
import { byId } from '../data'
import { DISPLAY, PAGE } from '../theme'
import Nav, { InboxButton } from '../components/Nav'
import ProfileCard from '../components/ProfileCard'

export default function DatingPage({ deck, onSwipe, inboxCount, onOpenInbox, toast }) {
  const [fly, setFly] = useState(null) // direction while the card flies off
  const [turn, setTurn] = useState(0) // changes the card's key so it resets
  const top = byId[deck[0]]
  const next = byId[deck[1]]

  // Fly the card off, then tell App what happened
  const go = (dir) => {
    if (fly || !top) return
    setFly(dir)
    setTimeout(() => {
      setFly(null)
      setTurn((t) => t + 1)
      onSwipe(top.id, dir)
    }, 250)
  }

  return (
    <main className={`${PAGE} flex flex-col px-4 py-3 sm:px-8`}>
      {/* --- Nav --- */}
      <Nav title="Canterbury" right={<InboxButton count={inboxCount} onClick={onOpenInbox} />} />

      {/* --- Card stack --- */}
      <div className="grid min-h-0 flex-1 place-items-center py-2">
        {/* Floating card area: change max-w-3xl / max-h-[38rem] to resize the cards */}
        <div className="relative h-full max-h-[38rem] w-full max-w-3xl">
        {/* Empty state */}
        {!top && (
          <div className="grid h-full place-items-center text-center text-[color:var(--text-muted)]">
            <div>
              <p className={`${DISPLAY} text-3xl text-[color:var(--text)]`}>No one left on the road</p>
              <p className="mt-2">Check your inbox for the ones who said yes.</p>
            </div>
          </div>
        )}
        {/* Peek of the next card */}
        {next && <div className="absolute inset-0 scale-95 rounded-3xl bg-[color:var(--surface-strong)]" />}
        {/* Top card */}
        {top && <ProfileCard key={turn} c={top} fly={fly} onSwipe={go} />}
        </div>
      </div>

      {/* --- Pass / Like buttons --- */}
      {top && (
        <div className="my-4 flex shrink-0 justify-center gap-8">
          <button onClick={() => go('left')} className="h-16 w-16 rounded-full bg-[color:var(--surface)] text-2xl hover:bg-[color:var(--surface-hover)]" aria-label="Pass">
            ✕
          </button>
          <button onClick={() => go('right')} className="h-16 w-16 rounded-full bg-[color:var(--love)] text-2xl hover:brightness-110" aria-label="Like">
            ♥
          </button>
        </div>
      )}

      {/* --- Toast --- */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-[color:var(--text)] px-5 py-2 text-[color:var(--bg)] shadow-lg">{toast}</div>
      )}
    </main>
  )
}
