// ============================================================
// PAGE 1: Intro ("Meet the candidates") - uses the whole page
// ============================================================
export default function IntroPage({ leaving, onStart }) {
  return (
    <main className="grid h-full place-items-center p-6">
      <div className={`text-center transition-all duration-500 ${leaving ? '-translate-y-6 opacity-0' : ''}`}>
        {/* --- Title --- */}
        <h1 className="font-display text-5xl leading-tight sm:text-7xl">Meet the candidates</h1>
        {/* --- Tagline --- */}
        <p className="mx-auto mt-4 max-w-sm text-[color:var(--text-muted)]">Six pilgrims on the road to Canterbury. Swipe right on the ones worth your time.</p>
        {/* --- Start button --- */}
        <button
          onClick={onStart}
          className="mt-8 rounded-full bg-[color:var(--gold)] px-10 py-3 text-lg font-medium text-[color:var(--bg)] hover:bg-[color:var(--gold-hover)]"
        >
          Let&apos;s go
        </button>
      </div>
    </main>
  )
}
