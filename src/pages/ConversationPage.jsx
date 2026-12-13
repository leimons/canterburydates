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

  const roundData =
    !typing && chat.round < c.rounds.length ? c.rounds[chat.round] : null;
  const options = Array.isArray(roundData) ? roundData : roundData?.options;
  const done = chat.round >= c.rounds.length && !typing;

  return (
    <main className="flex h-full flex-col overflow-hidden">
      <Nav title="Canterbury" />
      <Panel>
        <div className="flex min-h-0 flex-1 flex-col px-5">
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
                    <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pb-3">
            {chat.msgs.map((m, i) =>
              m.from === "system" ? (
                <p
                  key={i}
                  className="py-1 text-center text-xs italic text-(--text-muted)"
                >
                  {m.text}
                </p>
              ) : (
                <div
                  key={i}
                  className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`max-w-[85%] wrap-break-word rounded-2xl px-4 py-2 sm:max-w-[75%] ${m.from === "me" ? "bg-(--gold) text-(--color-6)" : "bg-(--surface) text-(--color-6)"}`}
                  >
                    {m.text}
                  </p>
                </div>
              ),
            )}
            {typing && (
              <p className="text-sm text-(--text-muted)">{c.name} is typing…</p>
            )}
            <div ref={end} />
          </div>

          <div className="shrink-0 space-y-2 pt-2">
            {options?.map((o, idx) => (
              <button
                key={idx}
                onClick={() => onChoose(o)}
                className="block w-full rounded-2xl border border-[color:var(--gold)] px-4 py-3 text-left hover:bg-[color:var(--gold-soft)]"
              >
                {Array.isArray(o.me) ? o.me.join(" ") : o.me}
              </button>
            ))}
            {done && (
              <p className="text-center text-sm text-(--text-muted)">
                The communyng is ended. Speke with mo peple.
              </p>
            )}
          </div>
        </div>
      </Panel>
    </main>
  );
}
