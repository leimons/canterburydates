// ============================================================
// COMPONENT: Panel (floating centered box for Inbox + Conversation)
//   max-w-4xl -> width on desktop     max-h-[36rem] -> height
// ============================================================
export default function Panel({ children }) {
  return (
    <div className="grid min-h-0 min-w-0 flex-1 grid-cols-[minmax(0,1fr)] place-items-center px-4 py-3 sm:px-8">
      <section className="flex h-full max-h-[34rem] min-h-0 w-full min-w-0 max-w-3xl flex-col rounded-3xl bg-[color:var(--panel)] p-3 shadow-2xl ring-1 ring-[color:var(--panel-line)] sm:p-5">
        {children}
      </section>
    </div>
  );
}

export function PanelHeader({ title, onBack, avatar }) {
  return (
    // 3 columns: Back | avatar + title (truly centered) | empty spacer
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

      {/* --- Center: avatar + name, lined up on the same midline --- */}
      <div className="flex items-center justify-center gap-3">
        <h2 className="font-display whitespace-nowrap pt-1 text-xl leading-none sm:text-2xl">
          {title}
        </h2>
      </div>

      {/* --- Right: empty, keeps the center column centered --- */}
      <div />
    </header>
  );
}
