export default function Loading() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="h-10 w-5/6 animate-pulse rounded-xl bg-ink-800/60" />
      <div className="h-5 w-2/3 animate-pulse rounded-xl bg-ink-800/40" />
      <div className="aspect-[16/9] animate-pulse rounded-2xl border border-ink-800 bg-ink-800/30" />
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-4 w-full animate-pulse rounded bg-ink-800/20" />
        ))}
      </div>
    </div>
  );
}

