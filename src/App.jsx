import { useState } from "react";
import { CANDIDATES, byId } from "./data";
import background from "./assets/background.jpg";
import IntroPage from "./pages/IntroPage";
import DatingPage from "./pages/DatingPage";
import InboxPage from "./pages/InboxPage";
import ConversationPage from "./pages/ConversationPage";

export default function App() {
  // --- state --- //
  const [view, setView] = useState({ name: "intro" });
  const [leaving, setLeaving] = useState(false);
  const [deck, setDeck] = useState(CANDIDATES.map((c) => c.id));
  const [matches, setMatches] = useState([]);
  const [chats, setChats] = useState({});
  const [typing, setTyping] = useState(null);
  const [toast, setToast] = useState("");

  const flash = (m) => {
    setToast(m);
    setTimeout(() => setToast(""), 2500);
  };

  // --- intro --- //
  const start = () => {
    setLeaving(true);
    setTimeout(() => setView({ name: "dating" }), 600);
  };

  // --- swipe handling --- //
  const swipe = (id, dir) => {
    const c = byId[id];
    // matchable + rejected -> back of the pile; everyone else leaves the deck
    setDeck((d) => {
      const rest = d.filter((x) => x !== id);
      return dir === "left" && c.match ? [...rest, id] : rest;
    });
    if (dir === "right" && c.match) {
      setMatches((m) => [id, ...m]);
      const openMsgs = Array.isArray(c.open) ? c.open : [c.open];
      setChats((s) => ({
        ...s,
        [id]: {
          msgs: openMsgs.map((text) => ({ from: "them", text })),
          round: 0,
        },
      }));
      setView({ name: "chat", id });
    } else if (dir === "right") {
      flash(`${c.name} ne fyndeth yow nat fair.`);
    }
  };

  // --- convo reply pick --- //
  const choose = (id, opt) => {
    const c = byId[id];
    const round = chats[id].round;
    const isLastRound = round + 1 === c.rounds.length;
    const replies = Array.isArray(opt.reply) ? opt.reply : [opt.reply];
    const myMsgs = (Array.isArray(opt.me) ? opt.me : [opt.me]).map((text) => ({
      from: "me",
      text,
    }));

    const add = (m) =>
      setChats((s) => ({ ...s, [id]: { ...s[id], msgs: [...s[id].msgs, m] } }));

    setChats((s) => ({
      ...s,
      [id]: {
        msgs: [...s[id].msgs, ...myMsgs],
        round: round + 1,
      },
    }));

    setTyping(id);

    replies.forEach((text, idx) => {
      setTimeout(
        () => {
          add({ from: "them", text });

          // Once the last reply bubble is sent, either send c.close or stop typing
          if (idx === replies.length - 1) {
            if (isLastRound) {
              setTimeout(() => {
                add({ from: "them", text: c.close });
                setTyping(null);
              }, 1000);
            } else {
              setTyping(null);
            }
          }
        },
        1000 * (idx + 1),
      );
    });
  };

  // --- which page to show --- //
  let page;
  if (view.name === "intro")
    page = <IntroPage leaving={leaving} onStart={start} />;
  else if (view.name === "chat")
    page = (
      <ConversationPage
        c={byId[view.id]}
        chat={chats[view.id]}
        typing={typing === view.id}
        onChoose={(opt) => choose(view.id, opt)}
        onBack={() => setView({ name: "inbox" })}
      />
    );
  else if (view.name === "inbox")
    page = (
      <InboxPage
        matches={matches}
        chats={chats}
        onOpenChat={(id) => setView({ name: "chat", id })}
        onBack={() => setView({ name: "dating" })}
      />
    );
  else
    page = (
      <DatingPage
        deck={deck}
        onSwipe={swipe}
        inboxCount={matches.length}
        onOpenInbox={() => setView({ name: "inbox" })}
        toast={toast}
      />
    );

  // --- site bg--- //
  return (
    <div
      className="h-[100dvh] w-full overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(var(--overlay), var(--overlay)), url(${background})`,
      }}
    >
      {page}
    </div>
  );
}
