// ============================================================
// COMPONENT: Panel (floating centered box for Inbox + Conversation)
//   max-w-4xl -> width on desktop     max-h-[36rem] -> height
// ============================================================
export default function Panel({ children }) {
  return (
    <div className="grid min-h-0 min-w-0 flex-1 grid-cols-[minmax(0,1fr)] place-items-center px-4 py-3 sm:px-8">
      <section className="flex h-full max-h-[34rem] min-h-0 w-full min-w-0 max-w-3xl flex-col rounded-3xl bg-[color:var(--panel)] p-3 shadow-2xl ring-1 ring-[color:var(--panel-line)] sm:p-5">
        {children}
      </section>
    </div>
  );
}
