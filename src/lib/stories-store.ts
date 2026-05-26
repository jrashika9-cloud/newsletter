import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cache } from "react";
import type { Story } from "@/types/story";

const STORIES_PATH = join(process.cwd(), "src", "data", "stories.json");

export const getStoriesFromRepo = cache(async (): Promise<Story[]> => {
  try {
    const raw = await readFile(STORIES_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Story[];
  } catch {
    return [];
  }
});

