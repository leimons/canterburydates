import tapeBg from "../assets/tape.jpg";

// ============================================================
// COMPONENT: Nav (full-width top bar; touches top, left, right)
// h-20 on mobile for the two-line title, h-16 on desktop.
//   - title -> centered heading
//   - onBack -> shows a "Back" button on the left
//   - right -> anything on the right (e.g. <InboxButton />)
// ============================================================
export default function Nav({ title, onBack, right }) {
  return (
    <nav
      style={{
        backgroundImage: `linear-gradient(rgba(15, 12, 10, 0.65), rgba(15, 12, 10, 0.65)), url(${tapeBg})`,
        backgroundRepeat: "repeat",
        backgroundSize: "120px",
      }}
      className="grid h-20 w-full shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-[color:var(--panel-line)] px-3 backdrop-blur sm:h-16 sm:px-8"
    >
      {/* --- Left: back button or balanced empty track --- */}
      <div className="flex justify-start">
        {onBack && (
          <button
            onClick={onBack}
            className="rounded-full px-2 py-1 text-sm font-medium hover:bg-[color:var(--surface-hover)] sm:px-3"
          >
            ← <span className="hidden sm:inline">Back</span>
          </button>
        )}
      </div>

      {/* --- Center: stacked two lines on mobile, single line on sm+ --- */}
      <h2 className="sigItems text-center text-lg leading-tight sm:pt-3 sm:text-2xl sm:leading-none">
        Caunterbury
        <span className="block sm:inline sm:before:content-['_']">Dates</span>
      </h2>

      {/* --- Right: custom slot --- */}
      <div className="flex justify-end">{right}</div>
    </nav>
  );
}

// --- Inbox button with match-count badge (used on the dating page) ---
export function InboxButton({ count, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm font-bold hover:bg-[color:var(--surface-hover)] sm:px-4 sm:py-2 sm:text-base"
    >
      <span>𓅪</span>
      <span>Inbox</span>
      {count > 0 && (
        <span className="grid h-4 min-w-4 place-items-center rounded-full bg-[color:var(--gold)] px-1 text-[10px] leading-none text-[color:var(--bg)] sm:absolute sm:-right-1 sm:-top-1 sm:h-5 sm:w-5 sm:text-xs">
          {count}
        </span>
      )}
    </button>
  );
}
