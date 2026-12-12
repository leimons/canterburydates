// ============================================================
// inboxpage
// ============================================================
import { byId } from "../data";
import Nav from "../components/Nav";
import Panel, { PanelHeader } from "../components/Panel";

export default function InboxPage({ matches, chats, onOpenChat, onBack }) {
  return (
    <main className="flex h-full flex-col overflow-hidden">
      {/* Nav is the same on every page now (no back button) */}
      <Nav title="Canterbury" />
      <Panel>
        {/* --- Header: back button + title --- */}
        <PanelHeader onBack={onBack} title="Inbox" />

        {/* --- empty --- */}
        {matches.length === 0 && (
          <p className="m-auto text-center text-[color:var(--text-muted)]">
            Noon ysene. Kepe on fyndynge.
          </p>
        )}

        {/* --- conversation list --- */}
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto overflow-x-hidden">
          {matches.map((id) => {
            const c = byId[id];
            const msgs = chats[id].msgs;
            return (
              <li key={id}>
                <button
                  onClick={() => onOpenChat(id)}
                  className="flex w-full items-center gap-3 rounded-2xl bg-[color:var(--surface)] p-3 text-left hover:bg-[color:var(--surface-hover)] sm:gap-4 sm:p-4"
                >
                  <span
                    className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full text-2xl sm:h-14 sm:w-14 sm:text-3xl"
                    style={{ background: c.color }}
                  >
                    {c.image ? (
                      <img
                        src={c.image}
                        alt={c.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      c.emoji
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-medium sm:text-lg">
                      {c.name}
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
