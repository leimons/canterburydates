// ============================================================
// profiles of the people
// ============================================================
import { useState, useRef } from "react";
import cardMobile from "../assets/card-mobile.jpg";
import cardDesktop from "../assets/card-desktop.jpg";

const THRESHOLD = 60;
const FLICK_MIN = 25;
const FLICK_SPEED = 0.4;

export default function ProfileCard({ c, fly, onSwipe }) {
  const [dx, setDx] = useState(0);
  const [drag, setDrag] = useState(false);
  const startX = useRef(null);
  const startT = useRef(0);
  const dxRef = useRef(0);

  const x = fly ? (fly === "right" ? 1400 : -1400) : dx;
  const tilt = Math.max(-25, Math.min(25, x / 20));

  // --- drag handling ---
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

      <div className="absolute inset-0 grid grid-rows-[3fr_2fr] md:grid-cols-[3fr_2fr] md:grid-rows-1">
        <div
          className="min-h-0 overflow-hidden md:min-w-0"
          style={{ background: c.color }}
        >
          {c.image ? (
            <img
              src={c.image}
              alt=""
              draggable={false}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center text-8xl text-[color:var(--text)]">
              {c.emoji}
            </div>
          )}
        </div>

        <div className="flex min-h-0 flex-col justify-center px-6 py-4 md:min-w-0 md:py-8 md:pl-8 md:pr-16">
          <h3 className="font-display text-2xl md:text-3xl font-bold">
            {c.name}
            {c.age && `, ${c.age}`}
          </h3>
          {(c.job || c.location) && (
            <p className="text-sm">
              {[c.job, c.location].filter(Boolean).join(" · ")}
            </p>
          )}
          <p className="mt-2 leading-relaxed text-xs md:text-base">{c.bio}</p>
          {c.lf && (
            <p className="mt-3 text-sm">
              <span className="font-display text-base font-bold">LF:</span>{" "}
              {c.lf}
            </p>
          )}
        </div>
      </div>

      {/* --- swipes --- */}
      <span
        className="absolute left-12 top-8 rounded-lg border-2 border-[color:var(--color-9)] px-3 py-1 text-xl font-bold text-[color:var(--color-9)] md:left-28 md:top-16"
        style={{ opacity: Math.max(0, dx / 100) }}
      >
        Match?
      </span>
      <span
        className="absolute right-12 top-8 rounded-lg border-2 border-[color:var(--color-10)] px-3 py-1 text-xl font-bold text-[color:var(--color-10)] md:right-24 md:top-16"
        style={{ opacity: Math.max(0, -dx / 100) }}
      >
        Pass
      </span>
    </article>
  );
}
