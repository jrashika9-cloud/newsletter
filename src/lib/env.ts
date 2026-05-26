import { z } from "zod";

const rawEnvSchema = z.object({
  GEMINI_API_KEY: z.string().optional(),
  NEXT_PUBLIC_SITE_URL: z.string().optional()
});

const rawEnv = rawEnvSchema.parse({
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL
});

export function requireServerEnv() {
  const parsed = z.object({ GEMINI_API_KEY: z.string().min(1) }).safeParse(rawEnv);
  if (!parsed.success) {
    throw new Error(
      `Missing/invalid server env vars: ${parsed.error.issues.map((i) => i.path.join(".")).join(", ")}`
    );
  }
  return parsed.data;
}

export function getSiteUrl(): string {
  const parsed = z.string().url().safeParse(rawEnv.NEXT_PUBLIC_SITE_URL);
  return parsed.success ? parsed.data : "http://localhost:3000";
}
