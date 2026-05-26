import type { MetadataRoute } from "next";
import { getStoriesFromRepo } from "@/lib/stories-store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getStoriesFromRepo();
  const urls = stories.slice(0, 200).map((s) => ({ url: `/story/${s.slug}`, lastModified: s.created_at }));

  return [{ url: "/", lastModified: new Date() }, ...urls];
}
