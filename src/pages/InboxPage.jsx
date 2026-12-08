// ============================================================
// PAGE 3: Inbox (list of matches) - floating centered Panel
//   - matches    -> array of candidate ids, in match order
//   - chats      -> { [id]: { msgs, round } }
//   - onOpenChat -> (id) => open Conversation page
//   - onBack     -> back to Dating page
// ============================================================
import { byId } from '../data'
import { PAGE } from '../theme'
import Nav from '../components/Nav'
import Panel from '../components/Panel'

export default function InboxPage({ matches, chats, onOpenChat, onBack }) {
  return (
    <main className={`${PAGE} flex flex-col px-4 py-3 sm:px-8`}>
      {/* --- Nav --- */}
      <Nav title="Inbox" onBack={onBack} />

      <Panel>
        {/* --- Empty state --- */}
        {matches.length === 0 && <p className="m-auto text-center text-[color:var(--text-muted)]">No matches yet. Keep swiping.</p>}

        {/* --- Conversation list --- */}
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto overflow-x-hidden">
          {matches.map((id) => {
            const msgs = chats[id].msgs
            return (
              <li key={id}>
                <button onClick={() => onOpenChat(id)} className="flex w-full items-center gap-3 rounded-2xl bg-[color:var(--surface)] p-3 text-left sm:gap-4 sm:p-4 hover:bg-[color:var(--surface-hover)]">
                  {/* Avatar */}
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-2xl sm:h-14 sm:w-14 sm:text-3xl" style={{ background: byId[id].color }}>
                    {byId[id].emoji}
                  </span>
                  {/* Name + last message preview */}
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-medium sm:text-lg">{byId[id].name}</span>
                    <span className="block truncate text-sm text-[color:var(--text-muted)] sm:text-base">{msgs[msgs.length - 1].text}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </Panel>
    </main>
  )
}
