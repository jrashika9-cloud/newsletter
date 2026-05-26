import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-ink-800 bg-ink-900/60 p-8">
      <h1 className="text-xl font-semibold tracking-tight">Not found</h1>
      <p className="mt-2 text-sm text-ink-200">This story doesn’t exist (or hasn’t been indexed yet).</p>
      <div className="mt-6">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl bg-ink-50 px-4 py-2 text-sm font-medium text-ink-900 hover:bg-white"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}

