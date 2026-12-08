// ============================================================
// PAGE 1: Intro ("Meet the candidates")
// Title + button fade out when `leaving` is true, then App
// swaps to the Dating page.
// ============================================================
import { DISPLAY, PAGE } from '../theme'

export default function IntroPage({ leaving, onStart }) {
  return (
    <main className={`${PAGE} grid place-items-center p-6`}>
      <div className={`text-center transition-all duration-500 ${leaving ? 'opacity-0 -translate-y-6' : ''}`}>
        {/* --- Title --- */}
        <h1 className={`${DISPLAY} text-5xl sm:text-7xl leading-tight`}>Meet the candidates</h1>

        {/* --- Tagline --- */}
        <p className="mt-4 max-w-sm mx-auto text-[color:var(--text-muted)]">
          Six pilgrims on the road to Canterbury. Swipe right on the ones worth your time.
        </p>

        {/* --- Start button --- */}
        <button
          onClick={onStart}
          className="mt-8 rounded-full bg-[color:var(--gold)] px-10 py-3 text-lg font-medium text-[color:var(--bg)] hover:bg-[color:var(--gold-hover)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[color:var(--text-muted)]"
        >
          Let&apos;s go
        </button>
      </div>
    </main>
  )
}
