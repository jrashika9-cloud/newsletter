import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import crypto from "node:crypto";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";

const storiesPath = join(process.cwd(), "src", "data", "stories.json");

function slugify(input) {
  return String(input || "")
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

const geminiStorySchema = z.object({
  title: z.string().min(5),
  summary: z.string().min(20),
  category: z.string().min(2).optional().nullable(),
  image_url: z.string().url().optional().nullable(),
  source_url: z.string().url(),
  source_name: z.string().min(2).optional().nullable()
});

const geminiStoriesPayloadSchema = z.array(geminiStorySchema).length(10);

function extractJson(text) {
  const start = text.indexOf("[");
  const end = text.lastIndexOf("]");
  if (start === -1 || end === -1 || end <= start) return null;
  const candidate = text.slice(start, end + 1);
  return JSON.parse(candidate);
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("Missing GEMINI_API_KEY");

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-pro",
    generationConfig: { temperature: 0.5 }
  });

  const prompt = `Find the 10 most important and trending stories from the last 24 hours.

Requirements:
- Mix AI, tech, business, entertainment, India, internet culture, and world news
- Avoid excessive politics
- Prioritize stories widely discussed online
- Return concise sharp summaries
- Summary length: 40–60 words
- Tone: minimal, intelligent, modern
- Include title
- Include category
- Include source URL
- Include image URL (if available)
- Include source_name (publisher/site name if available)
- Avoid duplicate topics
- Rewrite content originally

Return ONLY valid JSON as an array of 10 items, matching:
[
  {"title":"","summary":"","category":"","image_url":"","source_url":"","source_name":""}
]`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    payload = extractJson(text);
  }

  const parsed = geminiStoriesPayloadSchema.safeParse(payload);
  if (!parsed.success) {
    console.error(JSON.stringify(parsed.error.flatten(), null, 2));
    throw new Error("Invalid Gemini payload");
  }

  const now = new Date().toISOString();
  const stories = parsed.data.map((s, idx) => {
    const slugBase = slugify(s.title);
    const slug = slugBase || `story-${idx + 1}`;
    const id = crypto.createHash("sha256").update(s.source_url).digest("hex").slice(0, 32);
    return {
      id,
      title: s.title,
      summary: s.summary,
      content: null,
      image_url: s.image_url ?? null,
      source_url: s.source_url,
      source_name: s.source_name ?? null,
      category: s.category ?? null,
      published_at: null,
      created_at: now,
      is_featured: idx === 0,
      slug
    };
  });

  await writeFile(storiesPath, JSON.stringify(stories, null, 2) + "\n", "utf8");
  console.log(`Wrote ${stories.length} stories to ${storiesPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

