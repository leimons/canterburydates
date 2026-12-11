// ============================================================
// APP: state + page switching + site background
// Flow: Intro -> Dating -> (match) Conversation -> Inbox -> Dating
//   view    which page is showing
//   deck    candidate ids still to swipe (first = top card)
//   matches ids you've matched with
//   chats   { [id]: { msgs, round } } conversation progress
// ============================================================
import { useState } from "react";
import { CANDIDATES, byId } from "./data";
import background from "./assets/background.jpg"; // <- your background image
import IntroPage from "./pages/IntroPage";
import DatingPage from "./pages/DatingPage";
import InboxPage from "./pages/InboxPage";
import ConversationPage from "./pages/ConversationPage";

export default function App() {
  // --- State ---
  const [view, setView] = useState({ name: "intro" }); // intro | dating | inbox | chat (+ id)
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

  // --- Intro: fade out, then go to dating ---
  const start = () => {
    setLeaving(true);
    setTimeout(() => setView({ name: "dating" }), 600);
  };

  // --- Dating: handle a swipe ---
  const swipe = (id, dir) => {
    const c = byId[id];
    // matchable + rejected -> back of the pile; everyone else leaves the deck
    setDeck((d) => {
      const rest = d.filter((x) => x !== id);
      return dir === "left" && c.match ? [...rest, id] : rest;
    });
    if (dir === "right" && c.match) {
      setMatches((m) => [...m, id]);
      setChats((s) => ({
        ...s,
        [id]: { msgs: [{ from: "them", text: c.open }], round: 0 },
      }));
      setView({ name: "chat", id });
    } else if (dir === "right") {
      flash(`${c.name} ne fyndeth yow nat fair.`);
    }
  };

  // --- Conversation: user picks a reply ---
  // Messages per chat: 1 opener + 3 x (pick + reply) + 1 closer = 8 (max 10)
  const choose = (id, opt) => {
    const c = byId[id];
    const round = chats[id].round;
    const add = (m) =>
      setChats((s) => ({ ...s, [id]: { ...s[id], msgs: [...s[id].msgs, m] } }));
    setChats((s) => ({
      ...s,
      [id]: {
        msgs: [...s[id].msgs, { from: "me", text: opt.me }],
        round: round + 1,
      },
    }));
    setTyping(id);
    setTimeout(() => {
      add({ from: "them", text: opt.reply });
      if (round + 1 === c.rounds.length) {
        setTimeout(() => {
          add({ from: "them", text: c.close });
          setTyping(null);
        }, 1000);
      } else setTyping(null);
    }, 1000);
  };

  // --- Which page to show ---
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

  // --- Site background (image + dark tint), behind every page ---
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
