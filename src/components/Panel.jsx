// ============================================================
// panel
// ============================================================
export default function Panel({ children }) {
  return (
    <div className="grid min-h-0 min-w-0 flex-1 grid-cols-[minmax(0,1fr)] place-items-center px-4 py-3 sm:px-8">
      <section className="-mt-[75px] flex h-full max-h-[78dvh] min-h-0 w-full min-w-0 max-w-3xl flex-col rounded-xl bg-[color:var(--panel)] p-3 shadow-2xl ring-1 ring-[color:var(--panel-line)] sm:p-5 md:max-h-[32rem]">
        {children}
      </section>
    </div>
  );
}

export function PanelHeader({ title, onBack, avatar }) {
  return (
    <header className="mb-3 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-[color:var(--panel-line)] pb-3">
      {/* --- Left: back button --- */}
      <div className="justify-self-start">
        <button
          onClick={onBack}
          className="rounded-full px-3 py-1 hover:bg-[color:var(--surface)]"
        >
          ‹ Back
        </button>
      </div>

      {/* --- Center: avatar + name --- */}
      {/* --- style={{ color: "var(--color-9)" }} --- */}
      <div className="flex items-center justify-center gap-3">
        <h2 className="sigItems whitespace-nowrap pt-1 text-xl font-bold leading-none sm:text-2xl">
          {title}
        </h2>
      </div>

      {/* --- Right: empty spacer --- */}
      <div />
    </header>
  );
}
