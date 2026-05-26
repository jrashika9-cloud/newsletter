import Image from "next/image";
import Link from "next/link";
import type { Story } from "@/types/story";

export function HeroStory({ story }: { story: Story }) {
  return (
    <section className="overflow-hidden rounded-3xl border border-ink-800 bg-ink-900/60">
      <div className="grid gap-0 md:grid-cols-2">
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[340px]">
          {story.image_url ? (
            <Image src={story.image_url} alt={story.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-ink-800 to-ink-900" />
          )}
        </div>
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-300">
              <span className="rounded-full border border-ink-800 px-2 py-1">Featured</span>
              {story.category ? <span className="rounded-full border border-ink-800 px-2 py-1">{story.category}</span> : null}
              {story.source_name ? <span className="text-ink-400">{story.source_name}</span> : null}
            </div>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{story.title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink-200">{story.summary}</p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <Link
              href={`/story/${story.slug}`}
              className="inline-flex items-center justify-center rounded-xl bg-ink-50 px-4 py-2 text-sm font-medium text-ink-900 hover:bg-white"
            >
              Read summary
            </Link>
            <Link
              href={story.source_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-ink-800 bg-ink-900/60 px-4 py-2 text-sm text-ink-100 hover:bg-ink-800/40"
            >
              Source
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

