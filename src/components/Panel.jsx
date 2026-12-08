// ============================================================
// COMPONENT: Panel
// The floating, centered, desktop-wide box used by the Inbox and
// Conversation pages. Change its size here:
//   max-w-4xl  -> how wide it gets on desktop
//   max-h-[36rem] -> how tall it gets
// ============================================================
export default function Panel({ children }) {
  return (
    <div className="grid min-h-0 min-w-0 flex-1 grid-cols-[minmax(0,1fr)] place-items-center py-2">
      <section className="flex h-full max-h-[36rem] min-h-0 w-full min-w-0 max-w-4xl flex-col rounded-3xl bg-[color:var(--surface)] p-3 shadow-2xl ring-1 ring-[color:var(--line)] sm:p-5">
        {children}
      </section>
    </div>
  )
}
