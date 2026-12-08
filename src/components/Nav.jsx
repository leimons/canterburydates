// ============================================================
// COMPONENT: Nav
// Top bar used on every screen except the intro.
//   - onBack  -> shows a "Back" button on the left
//   - title   -> centered heading
//   - right   -> anything on the right (e.g. <InboxButton />)
// ============================================================
import { DISPLAY } from '../theme'

export default function Nav({ title, onBack, right }) {
  return (
    <nav className="flex shrink-0 items-center justify-between py-2" aria-label="Main">
      {/* --- Left: back button --- */}
      <div className="w-24">
        {onBack && (
          <button onClick={onBack} className="rounded-full px-3 py-1 hover:bg-[color:var(--surface)]">
            ‹ Back
          </button>
        )}
      </div>

      {/* --- Center: title --- */}
      <h2 className={`${DISPLAY} text-2xl`}>{title}</h2>

      {/* --- Right: custom slot --- */}
      <div className="flex w-24 justify-end">{right}</div>
    </nav>
  )
}

// --- Inbox button with match-count badge (used on the dating page) ---
export function InboxButton({ count, onClick }) {
  return (
    <button onClick={onClick} className="relative rounded-full bg-[color:var(--surface)] px-4 py-2 hover:bg-[color:var(--surface-hover)]">
      Inbox
      {count > 0 && (
        <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[color:var(--gold)] text-xs text-[color:var(--bg)]">
          {count}
        </span>
      )}
    </button>
  )
}
