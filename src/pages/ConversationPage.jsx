// ============================================================
// PAGE 4: Conversation (one scripted chat) in a floating Panel
//   c -> candidate   chat -> { msgs, round }   typing -> bool
//   onChoose(option)   onBack -> to Inbox
// ============================================================
import { useRef, useEffect } from "react";
import Nav from "../components/Nav";
import Panel from "../components/Panel";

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
      <Nav title={c.name} onBack={onBack} />
      <Panel>
        {/* --- Message list --- */}
        <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pb-3">
          {chat.msgs.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
            >
              <p
                className={`max-w-[85%] break-words rounded-2xl px-4 py-2 sm:max-w-[75%] ${m.from === "me" ? "bg-[color:var(--gold)] text-[color:var(--bg)]" : "bg-[color:var(--surface)]"}`}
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
              ayaw nya sayo. hanap ka pa
            </p>
          )}
        </div>
      </Panel>
    </main>
  );
}
