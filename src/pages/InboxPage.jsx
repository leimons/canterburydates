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
        <div className="flex min-h-0 flex-1 flex-col px-[20px]">
          {/* --- Header: back button + title --- */}
          <PanelHeader onBack={onBack} title="Inbox" />

          {/* --- empty --- */}
          {matches.length === 0 && (
            <p className="m-auto text-center text-[color:var(--text-muted)]">
              Noon ysene. Kepe on fyndynge.
            </p>
          )}

          {/* --- conversation list --- */}
          <ul className="min-h-0 flex-1 space-y-1.5 overflow-y-auto overflow-x-hidden">
            {matches.map((id) => {
              const c = byId[id];
              const msgs = chats[id].msgs;
              return (
                <li key={id}>
                  <button
                    onClick={() => onOpenChat(id)}
                    className="flex w-full items-center gap-3 rounded-xl bg-[color:var(--surface)] px-3 py-2 text-left hover:bg-[color:var(--surface-hover)] sm:py-2.5"
                  >
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full text-xl sm:h-11 sm:w-11 sm:text-2xl"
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
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block truncate font-uncial text-sm sm:text-base">
                        {c.name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[color:var(--text-muted)] sm:text-sm">
                        {msgs[msgs.length - 1].text}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </Panel>
    </main>
  );
}
