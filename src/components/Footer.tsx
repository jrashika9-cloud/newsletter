export function Footer() {
  return (
    <footer className="border-t border-ink-800 bg-ink-900/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-xs text-ink-300 sm:flex-row sm:items-center sm:justify-between">
        <div>© {new Date().getFullYear()} Briefly</div>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <span>Powered by AI</span>
          <span className="text-ink-500">•</span>
          <span>Summaries may contain errors</span>
        </div>
      </div>
    </footer>
  );
}

