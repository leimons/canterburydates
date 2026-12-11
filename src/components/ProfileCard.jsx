// ============================================================
// COMPONENT: ProfileCard (one swipeable card)
//   - c       -> candidate (see data.js)
//   - fly     -> null | 'left' | 'right' (button-triggered swipe)
//   - onSwipe -> called with 'left' | 'right' after a drag
// The card is a PNG frame (mobile / desktop) with the picture and
// text on top. Rounded corners come from rounded-3xl + overflow-hidden.
// ============================================================
import { useState, useRef } from "react";
import cardMobile from "../assets/card-mobile.jpg";
import cardDesktop from "../assets/card-desktop.jpg";

const THRESHOLD = 60; // px of drag that counts as a swipe
const FLICK_MIN = 25; // a quick flick only needs this much...
const FLICK_SPEED = 0.4; // ...at this speed (px per ms)

export default function ProfileCard({ c, fly, onSwipe }) {
  const [dx, setDx] = useState(0);
  const [drag, setDrag] = useState(false);
  const startX = useRef(null);
  const startT = useRef(0);
  const dxRef = useRef(0);

  const x = fly ? (fly === "right" ? 1400 : -1400) : dx;
  const tilt = Math.max(-25, Math.min(25, x / 20));

  // --- Drag handling ---
  const onDown = (e) => {
    startX.current = e.clientX;
    startT.current = Date.now();
    dxRef.current = 0;
    setDrag(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (startX.current === null) return;
    dxRef.current = e.clientX - startX.current;
    setDx(dxRef.current);
  };
  const onUp = () => {
    if (startX.current === null) return;
    startX.current = null;
    setDrag(false);
    const d = dxRef.current;
    const speed = Math.abs(d) / Math.max(1, Date.now() - startT.current);
    if (
      Math.abs(d) > THRESHOLD ||
      (Math.abs(d) > FLICK_MIN && speed > FLICK_SPEED)
    )
      onSwipe(d > 0 ? "right" : "left");
    else setDx(0);
  };
  const onCancel = () => {
    startX.current = null;
    setDrag(false);
    setDx(0);
  };

  return (
    <article
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onCancel}
      style={{
        transform: `translateX(${x}px) rotate(${tilt}deg)`,
        transition: drag ? "none" : "transform .3s",
        touchAction: "pan-y",
      }}
      className="absolute inset-0 cursor-grab select-none overflow-hidden rounded-3xl bg-[color:var(--color-1)] text-[color:var(--bg)] shadow-2xl active:cursor-grabbing"
    >
      {/* --- Card PNG: mobile below 768px, desktop from 768px up --- */}
      <img
        src={cardMobile}
        alt=""
        draggable={false}
        className="absolute inset-0 h-full w-full object-fill md:hidden"
      />
      <img
        src={cardDesktop}
        alt=""
        draggable={false}
        className="absolute inset-0 hidden h-full w-full object-fill md:block"
      />

      {/* --- Content on top (raise p-* if it touches your PNG's border) --- */}
      <div className="absolute inset-0 flex flex-col gap-4 p-8 md:flex-row md:p-14">
        {/* Picture (top on mobile, left on desktop) */}
        <div
          className="min-h-0 flex-1 overflow-hidden rounded-sm md:w-2/5 md:flex-none"
          style={{ background: c.color }}
        >
          {c.image ? (
            <img
              src={c.image}
              alt=""
              draggable={false}
              className="h-full w-full object-cover sepia"
            />
          ) : (
            <div className="grid h-full place-items-center text-8xl text-[color:var(--text)]">
              {c.emoji}
            </div>
          )}
        </div>

        {/* Text (below on mobile, right on desktop) */}
        <div className="flex min-h-0 flex-col justify-center md:flex-1">
          <h3 className="font-display text-3xl md:text-5xl">
            {c.name}, {c.age}
          </h3>
          <p className="text-sm md:text-base">
            {c.job}, {c.distance}
          </p>
          <p className="mt-2 leading-relaxed md:text-lg">{c.bio}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {c.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[color:var(--color-7)] px-3 py-1 text-sm"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* --- Swipe stamps --- */}
      <span
        className="absolute left-8 top-8 rounded-lg border-2 border-[color:var(--color-9)] px-3 py-1 text-xl font-bold text-[color:var(--color-9)]"
        style={{ opacity: Math.max(0, dx / 100) }}
      >
        Match?
      </span>
      <span
        className="absolute right-8 top-8 rounded-lg border-2 border-[color:var(--color-10)] px-3 py-1 text-xl font-bold text-[color:var(--color-10)]"
        style={{ opacity: Math.max(0, -dx / 100) }}
      >
        Pass
      </span>
    </article>
  );
}
