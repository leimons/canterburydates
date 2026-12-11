// ============================================================
// COMPONENT: ProfileCard (one swipeable card)
//   - c       -> candidate (see data.js)
//   - fly     -> null | 'left' | 'right' (button-triggered swipe)
//   - onSwipe -> called with 'left' | 'right' after a drag
// The card is an image frame (mobile / desktop) with the picture and
// text on top. Rounded corners come from rounded-3xl + overflow-hidden.
// Mobile: top 60% photo edge to edge, bottom 40% description.
// Desktop: left 60% photo edge to edge, right 40% description.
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
      {/* --- Card image: mobile below 768px, desktop from 768px up --- */}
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

      {/* --- Content on top ---
          Mobile: 2-row grid, 3fr photo : 2fr text = 60% / 40% top-to-bottom.
          Desktop: 2-column grid, 3fr photo : 2fr text = 60% / 40% left-to-right. */}
      <div className="absolute inset-0 grid grid-rows-[3fr_2fr] md:grid-cols-[3fr_2fr] md:grid-rows-1">
        {/* Picture (top 60% on mobile, left 60% on desktop) */}
        <div
          className="min-h-0 overflow-hidden md:min-w-0"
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

        {/* Text (bottom 40% on mobile, right 40% on desktop) */}
        <div className="flex min-h-0 flex-col justify-center px-6 py-4 md:min-w-0 md:py-8 md:pl-8 md:pr-16">
          <h3 className="font-display text-3xl md:text-4xl">
            {c.name}, {c.age}
          </h3>
          <p className="text-sm">
            {c.job}, {c.distance}
          </p>
          <p className="mt-2 leading-relaxed md:text-base">{c.bio}</p>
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
        className="absolute left-8 top-8 rounded-lg border-2 border-[color:var(--color-9)] px-3 py-1 text-xl font-bold text-[color:var(--color-9)] md:left-28 md:top-16"
        style={{ opacity: Math.max(0, dx / 100) }}
      >
        Match?
      </span>
      <span
        className="absolute right-8 top-8 rounded-lg border-2 border-[color:var(--color-10)] px-3 py-1 text-xl font-bold text-[color:var(--color-10)] md:right-24 md:top-16"
        style={{ opacity: Math.max(0, -dx / 100) }}
      >
        Pass
      </span>
    </article>
  );
}
