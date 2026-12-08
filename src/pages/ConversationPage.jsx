// ============================================================
// PAGE 4: Conversation (one scripted chat) - floating Panel
//   - c        -> candidate object (script lives in data.js)
//   - chat     -> { msgs: [{from, text}], round }
//   - typing   -> true while they "type" a reply
//   - onChoose -> (option) => user picked a reply
//   - onBack   -> back to Inbox page
// ============================================================
import { useRef, useEffect } from "react";
import { PAGE } from "../theme";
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
    end.current?.scrollIntoView({ behavior: "smooth" }); // braces: an effect must not return a value
  }, [chat.msgs.length, typing]);

  const options =
    !typing && chat.round < c.rounds.length ? c.rounds[chat.round] : null;
  const done = chat.round >= c.rounds.length && !typing;

  return (
    <main className={`${PAGE} flex flex-col px-4 py-3 sm:px-8`}>
      {/* --- Nav --- */}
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
                className={`max-w-[85%] break-words rounded-2xl sm:max-w-[75%] px-4 py-2 ${m.from === "me" ? "bg-[color:var(--gold)] text-[color:var(--bg)]" : "bg-[color:var(--surface)]"}`}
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

        {/* --- Reply choices / end-of-chat note --- */}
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
              End of convo. ayaw na nya sayo
            </p>
          )}
        </div>
      </Panel>
    </main>
  );
}
