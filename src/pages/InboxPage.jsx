// ============================================================
// PAGE 3: Inbox (list of matches) in a floating Panel
//   matches -> ids   chats -> { [id]: { msgs, round } }
// ============================================================
import { byId } from "../data";
import Nav from "../components/Nav";
import Panel from "../components/Panel";

export default function InboxPage({ matches, chats, onOpenChat, onBack }) {
  return (
    <main className="flex h-full flex-col overflow-hidden">
      <Nav title="Inbox" onBack={onBack} />
      <Panel>
        {/* --- Empty state --- */}
        {matches.length === 0 && (
          <p className="m-auto text-center text-[color:var(--text-muted)]">
            Noon ysene. Kepe on fyndynge.
          </p>
        )}

        {/* --- Conversation list --- */}
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto overflow-x-hidden">
          {matches.map((id) => {
            const msgs = chats[id].msgs;
            return (
              <li key={id}>
                <button
                  onClick={() => onOpenChat(id)}
                  className="flex w-full items-center gap-3 rounded-2xl bg-[color:var(--surface)] p-3 text-left hover:bg-[color:var(--surface-hover)] sm:gap-4 sm:p-4"
                >
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-2xl sm:h-14 sm:w-14 sm:text-3xl"
                    style={{ background: byId[id].color }}
                  >
                    {byId[id].emoji}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-medium sm:text-lg">
                      {byId[id].name}
                    </span>
                    <span className="block truncate text-sm text-[color:var(--text-muted)] sm:text-base">
                      {msgs[msgs.length - 1].text}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </Panel>
    </main>
  );
}
