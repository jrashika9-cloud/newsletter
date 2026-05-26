import Image from "next/image";
import Link from "next/link";
import type { Story } from "@/types/story";

export function StoryCard({ story }: { story: Story }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-ink-800 bg-ink-900/60">
      <Link href={`/story/${story.slug}`} className="block">
        <div className="relative aspect-[16/10] bg-ink-900">
          {story.image_url ? (
            <Image
              src={story.image_url}
              alt={story.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-ink-800 to-ink-900" />
          )}
        </div>
        <div className="space-y-2 p-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-ink-300">
            {story.category ? <span className="rounded-full border border-ink-800 px-2 py-1">{story.category}</span> : null}
            {story.source_name ? <span className="text-ink-400">{story.source_name}</span> : null}
          </div>
          <h3 className="line-clamp-2 text-sm font-semibold leading-5 tracking-tight">{story.title}</h3>
          <p className="line-clamp-3 text-xs leading-5 text-ink-200">{story.summary}</p>
        </div>
      </Link>
      <div className="flex items-center justify-between gap-3 border-t border-ink-800 px-4 py-3 text-[11px] text-ink-300">
        <Link href={story.source_url} target="_blank" rel="noreferrer" className="hover:text-ink-100">
          Read more
        </Link>
        <span className="text-ink-500">→</span>
      </div>
    </article>
  );
}

