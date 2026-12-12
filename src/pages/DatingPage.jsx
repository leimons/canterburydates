// ============================================================
// datepage
// ============================================================
import { useState } from "react";
import { byId } from "../data";
import Nav, { InboxButton } from "../components/Nav";
import ProfileCard from "../components/ProfileCard";

export default function DatingPage({
  deck,
  onSwipe,
  inboxCount,
  onOpenInbox,
  toast,
}) {
  const [fly, setFly] = useState(null); // direction card
  const [turn, setTurn] = useState(0); // change card key
  const top = byId[deck[0]];
  const next = byId[deck[1]];

  const go = (dir) => {
    if (fly || !top) return;
    setFly(dir);
    setTimeout(() => {
      setFly(null);
      setTurn((t) => t + 1);
      onSwipe(top.id, dir);
    }, 250);
  };

  return (
    <main className="flex h-full flex-col overflow-hidden">
      {/* --- Nav --- */}
      <Nav
        title="Canterbury"
        right={<InboxButton count={inboxCount} onClick={onOpenInbox} />}
      />

      {/* --- card area: change max-w-3xl / max-h-[38rem] to resize the cards --- */}
      <div className="grid min-h-0 flex-1 place-items-center px-4 py-3 sm:px-8">
        <div className="relative h-full w-full max-w-4xl md:max-h-[32rem]">
          {!top && (
            <div className="grid h-full place-items-center text-center text-[color:var(--text-muted)]">
              <div>
                <p className="font-display text-3xl text-[color:var(--text)]">
                  No one left on the road
                </p>
                <p className="mt-2">
                  Check your inbox for the ones who said yes.
                </p>
              </div>
            </div>
          )}
          {next && (
            <div className="absolute inset-0 scale-95 rounded-3xl bg-[color:var(--surface-strong)]" />
          )}
          {top && <ProfileCard key={turn} c={top} fly={fly} onSwipe={go} />}
        </div>
      </div>

      {/* --- pass / like buttons --- */}
      {top && (
        <div className="mb-5 flex shrink-0 justify-center gap-8">
          <button
            onClick={() => go("left")}
            className="h-16 w-16 rounded-full bg-[color:var(--surface)] text-2xl hover:bg-[color:var(--surface-hover)]"
            aria-label="Pass"
          >
            ✕
          </button>
          <button
            onClick={() => go("right")}
            className="h-16 w-16 rounded-full bg-[color:var(--love)] text-2xl hover:brightness-110"
            aria-label="Like"
          >
            ♥
          </button>
        </div>
      )}

      {/* --- toast --- */}
      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2 rounded-full bg-[color:var(--text)] px-5 py-2 text-center text-[color:var(--bg)] shadow-lg">
          {toast}
        </div>
      )}
    </main>
  );
}
