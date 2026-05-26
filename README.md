# AI Trending Stories

Minimal AI-powered trending stories site (Next.js App Router + Tailwind + Gemini). Stories are stored in-repo as JSON and updated by GitHub Actions.

## Setup

1. Add env vars:

```bash
cp .env.example .env.local
```

2. Install deps and run:

```bash
npm i
npm run dev
```

## Automation

GitHub Actions runs every 3 hours and commits updates to `src/data/stories.json` (see `.github/workflows/fetch-news.yml`). Add `GEMINI_API_KEY` as a repo secret.
