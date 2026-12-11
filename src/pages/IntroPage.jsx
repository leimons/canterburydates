// ============================================================
// landing page
// ============================================================
export default function IntroPage({ leaving, onStart }) {
  return (
    <main className="grid h-full place-items-center p-6">
      <div
        className={`text-center transition-all duration-500 ${leaving ? "-translate-y-6 opacity-0" : ""}`}
      >
        <h1 className="font-display text-5xl leading-none sm:text-7xl">
          Mete The Candidats.
        </h1>
        <p className="mx-auto max-w-sm text-[color:var(--text-muted)]">
          Fynde love on the wey to Caunterbury.
        </p>
        <button
          onClick={onStart}
          className="mt-8 rounded-full bg-[color:var(--gold)] px-10 py-3 text-lg font-medium text-[color:var(--bg)] hover:bg-[color:var(--gold-hover)]"
        >
          go forth
        </button>
      </div>
    </main>
  );
}
