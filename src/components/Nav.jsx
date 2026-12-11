// ============================================================
// COMPONENT: Nav (full-width top bar; touches top, left, right)
// Fixed height (h-16) so it's identical on every page. Change h-16 to resize.
//   - title -> centered heading
//   - onBack -> shows a "Back" button on the left
//   - right -> anything on the right (e.g. <InboxButton />)
// ============================================================
export default function Nav({ title, onBack, right }) {
  return (
    <nav className="flex w-full shrink-0 items-center justify-between border-b border-[color:var(--panel-line)] bg-[color:var(--nav)] px-4 backdrop-blur h-16 sm:px-8">
      {/* --- Left: back button --- */}
      <div className="w-24">
        {onBack && (
          <button
            onClick={onBack}
            className="rounded-full px-3 hover:bg-[color:var(--surface)]"
          >
            ‹ Back
          </button>
        )}
      </div>
      {/* --- Center: title --- */}
      <h2 className="font-display text-2xl pt-3">Caunterbury Dates</h2>
      {/* --- Right: custom slot --- */}
      <div className="flex w-24 justify-end">{right}</div>
    </nav>
  );
}

// --- Inbox button with match-count badge (used on the dating page) ---
export function InboxButton({ count, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative rounded-full bg-[color:var(--surface)] px-4 py-2 hover:bg-[color:var(--surface-hover)]"
    >
      Inbox
      {count > 0 && (
        <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[color:var(--gold)] text-xs text-[color:var(--bg)]">
          {count}
        </span>
      )}
    </button>
  );
}
