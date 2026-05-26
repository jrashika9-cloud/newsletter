export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-2/3 animate-pulse rounded-xl bg-ink-800/60" />
      <div className="h-5 w-1/2 animate-pulse rounded-xl bg-ink-800/40" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-ink-800 bg-ink-900/60">
            <div className="aspect-[16/10] animate-pulse bg-ink-800/40" />
            <div className="space-y-2 p-4">
              <div className="h-4 w-2/3 animate-pulse rounded bg-ink-800/40" />
              <div className="h-4 w-full animate-pulse rounded bg-ink-800/30" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-ink-800/20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

