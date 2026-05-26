"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const CATEGORIES = ["AI", "Technology", "Business", "Entertainment", "India", "Internet Culture", "World", "Startups"];

export function Navbar() {
  const [dark, setDark] = useState(true);
  const label = useMemo(() => (dark ? "Dark" : "Light"), [dark]);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  return (
    <header className="sticky top-0 z-20 border-b border-ink-800 bg-ink-900/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Briefly
        </Link>
        <nav className="hidden items-center gap-3 text-xs text-ink-200 md:flex">
          {CATEGORIES.slice(0, 6).map((c) => (
            <span key={c} className="rounded-full border border-ink-800 px-3 py-1">
              {c}
            </span>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setDark((v) => !v)}
          className="rounded-xl border border-ink-800 bg-ink-900/50 px-3 py-2 text-xs text-ink-100 hover:bg-ink-800/40"
          aria-label="Toggle theme"
        >
          {label} mode
        </button>
      </div>
    </header>
  );
}

