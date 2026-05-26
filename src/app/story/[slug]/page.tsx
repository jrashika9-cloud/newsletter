import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStoriesFromRepo } from "@/lib/stories-store";
import type { Story } from "@/types/story";

export const revalidate = 3600;

async function getStory(slug: string): Promise<Story | null> {
  const stories = await getStoriesFromRepo();
  return (stories.find((s) => s.slug === slug) ?? null) as Story | null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) return {};

  return {
    title: story.title,
    description: story.summary,
    alternates: { canonical: `/story/${story.slug}` },
    openGraph: {
      type: "article",
      title: story.title,
      description: story.summary,
      images: story.image_url ? [{ url: story.image_url }] : undefined
    }
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) notFound();

  return (
    <article className="mx-auto max-w-3xl">
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-300">
          {story.category ? <span className="rounded-full border border-ink-800 px-2 py-1">{story.category}</span> : null}
          {story.source_name ? <span className="text-ink-400">{story.source_name}</span> : null}
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{story.title}</h1>
        <p className="mt-3 text-base text-ink-200">{story.summary}</p>
      </div>

      {story.image_url ? (
        <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-2xl border border-ink-800 bg-ink-900">
          <Image src={story.image_url} alt={story.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
        </div>
      ) : null}

      <div className="space-y-4 text-sm leading-7 text-ink-100">
        {story.content ? <p className="whitespace-pre-wrap">{story.content}</p> : null}
        <div className="pt-4">
          <Link
            href={story.source_url}
            className="inline-flex items-center gap-2 rounded-xl border border-ink-800 bg-ink-900/60 px-4 py-2 text-sm text-ink-100 hover:bg-ink-800/40"
            target="_blank"
            rel="noreferrer"
          >
            Read the original
          </Link>
        </div>
      </div>
    </article>
  );
}
