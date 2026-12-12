// ============================================================
// convopage
// ============================================================
import { useRef, useEffect } from "react";
import Nav from "../components/Nav";
import Panel, { PanelHeader } from "../components/Panel";

export default function ConversationPage({
  c,
  chat,
  typing,
  onChoose,
  onBack,
}) {
  const end = useRef(null);
  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.msgs.length, typing]);

  const options =
    !typing && chat.round < c.rounds.length ? c.rounds[chat.round] : null;
  const done = chat.round >= c.rounds.length && !typing;

  return (
    <main className="flex h-full flex-col overflow-hidden">
      {/* Nav is the same on every page now (no back button) */}
      <Nav title="Canterbury" />
      <Panel>
        <div className="flex min-h-0 flex-1 flex-col px-[20px]">
          <PanelHeader
            onBack={onBack}
            title={c.name}
            avatar={
              <span
                className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full text-xl"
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
            }
          />

          {/* --- Message list --- */}
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pb-3">
            {chat.msgs.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[85%] break-words rounded-2xl px-4 py-2 sm:max-w-[75%] ${m.from === "me" ? "bg-[color:var(--gold)] text-[color:var(--color-6)]" : "bg-[color:var(--surface)] text-[color:var(--color-6)]"}`}
                >
                  {m.text}
                </p>
              </div>
            ))}
            {typing && (
              <p className="text-sm text-[color:var(--text-muted)]">
                {c.name} is typing…
              </p>
            )}
            <div ref={end} />
          </div>

          {/* --- Reply choices / end note --- */}
          <div className="shrink-0 space-y-2 pt-2">
            {options?.map((o) => (
              <button
                key={o.me}
                onClick={() => onChoose(o)}
                className="block w-full rounded-2xl border border-[color:var(--gold)] px-4 py-3 text-left hover:bg-[color:var(--gold-soft)]"
              >
                {o.me}
              </button>
            ))}
            {done && (
              <p className="text-center text-sm text-[color:var(--text-muted)]">
                The communyng is ended. Speke with mo peple.
              </p>
            )}
          </div>
        </div>
      </Panel>
    </main>
  );
}
