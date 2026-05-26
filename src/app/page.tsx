import { HeroStory } from "@/components/HeroStory";
import { StoryCard } from "@/components/StoryCard";
import { getStoriesFromRepo } from "@/lib/stories-store";
import type { Story } from "@/types/story";

export const revalidate = 300;

async function getStories(): Promise<Story[]> {
  const stories = await getStoriesFromRepo();
  return stories
    .slice()
    .sort((a, b) => Number(b.is_featured) - Number(a.is_featured) || b.created_at.localeCompare(a.created_at))
    .slice(0, 10);
}

export default async function HomePage() {
  const stories = await getStories();
  const hero = stories[0] ?? null;
  const rest = hero ? stories.slice(1) : stories;

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Trending, distilled.</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-200">
            Understand the internet in 60 seconds. Updated automatically throughout the day.
          </p>
        </div>
        <div className="hidden text-xs text-ink-300 sm:block">Top 10 stories</div>
      </div>

      {hero ? <HeroStory story={hero} /> : <EmptyState />}

      <section aria-label="Trending stories">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-ink-800 bg-ink-900/60 p-8">
      <div className="text-sm text-ink-200">No stories yet.</div>
      <div className="mt-1 text-xs text-ink-400">
        Trigger the GitHub Action once to populate <code className="rounded bg-ink-800/60 px-2 py-1">src/data/stories.json</code>
      </div>
    </div>
  );
}
