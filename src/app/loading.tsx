export default function Loading() {
  return (
    <div className="grid gap-6">
      <div className="animate-pulse rounded-[1.5rem] border border-border/70 bg-card/70 p-6 shadow-panel">
        <div className="h-3 w-32 rounded bg-muted" />
        <div className="mt-4 h-10 w-80 rounded bg-muted" />
        <div className="mt-3 h-4 w-[28rem] rounded bg-muted" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse rounded-[1.5rem] border border-border/70 bg-card/70 p-6 shadow-panel"
          >
            <div className="h-4 w-24 rounded bg-muted" />
            <div className="mt-6 h-10 w-20 rounded bg-muted" />
            <div className="mt-4 h-3 w-36 rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
