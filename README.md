# DeepStudy — AI Academic Hub

DeepStudy is a ready-to-deploy study platform for **BSCS students, MDCAT
candidates and MS/PhD researchers**: curated subject hubs, interactive MCQ
quizzes, lecture summaries, flashcards, a focus timer, a study blog, a
community feed, and a Gemini-powered AI copilot with five study tools.

**Live demo:** https://deepstudy-app.vercel.app/

## What works today

- **Dashboard** with study goal, streak, focus hours and upcoming lectures
- **BSCS Hub** — core subjects with key topics, cheat sheets, code snippets,
  lecture modules and downloadable notes (Markdown)
- **MDCAT Hub with original chapter-wise notes (30 chapters across Biology, Chemistry, Physics, English & Logic)** — subject weightage, formula sheets, past-paper style sample
  questions with rationales, timed practice with scoring
- **MS & PhD Hub** — research resources, methodology guides, LaTeX snippets
- **YouTube Hub** — curated educational channels and playlists
- **Summaries** — lecture summaries with key takeaways, glossary and
  flashcards, plus an AI text summarizer for your own notes
- **Quizzes** — timed MCQs with best-score tracking
- **Community** — posts, comments, likes, study groups and events
- **Blog** — articles with categories, likes, bookmarks and comments
- **Focus timer** (Pomodoro) that logs minutes into your progress
- **AI Agent + 5 AI tools** — the agent answers from DeepStudy's own notes/MCQs on-device, and with live Gemini when configured — problem solver, flashcard generator, code
  explainer / Big-O analyser, MDCAT MCQ generator and paper summarizer
- **PWA** — installable on phone/desktop, works offline for cached screens
- **On-device saving** — progress, posts, summaries, quiz scores, blog likes
  and theme survive refresh (browser localStorage; no account needed)

## Live AI setup (2 minutes)

The AI features call Google Gemini from a serverless function (`/api/ai`),
so the API key never reaches the browser.

1. Get a free key from [Google AI Studio](https://aistudio.google.com/apikey).
2. In Vercel: **Project Settings → Environment Variables**, add
   `GEMINI_API_KEY` for **Production** (optionally `GEMINI_MODEL` to override
   the default `gemini-3.5-flash-lite`).
3. **Redeploy.** Check `https://your-domain/api/health` — it should return
   `{"ok":true,"aiConfigured":true,...}`.

Until a key is set, the app still runs fully: AI screens answer from built-in
demo content and are clearly labelled **Demo mode**. The copilot badge
switches to **Live AI** automatically once the key is configured.

> Never put the key in a `VITE_*` variable or commit it to git — that would
> expose it to every visitor. See `.env.example`.

## Run locally

```bash
bun install        # or: npm install
bun run dev        # http://localhost:3000
bun run lint       # TypeScript check
bun test           # API handler tests
bun run build      # production build
```

For local live-AI testing, run `vercel dev` with `GEMINI_API_KEY` in
`.env.local` (git-ignored), or deploy a Vercel preview.

## Deploy

Import the repo into Vercel (framework preset: **Vite**). `vercel.json`
already routes `/api/*` to the serverless functions and everything else to
the SPA. Add `GEMINI_API_KEY` as above and deploy.

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · lucide-react · motion ·
vite-plugin-pwa · Vercel serverless functions · Google Gemini API

## Project structure

```
api/            Serverless functions: ai.js (Gemini proxy), health.js
src/components/ Screens: Dashboard, AITools, BSCS, MDCAT, MastersPhD,
                YouTube, Summaries, Quizzes, Community, Blog, Focus, PWA
src/data/       Seed content: subjects, past papers, quizzes, blog, channels
src/utils/      aiClient, storage (localStorage), download, theme
tests/          Node tests for the API handlers
docs/SELLING.md Marketplace listing draft and handover checklist
```

## Logo

`public/icon.svg` is the app icon (favicon + PWA), `public/logo.svg` the full wordmark lockup. Export `icon.svg` at 512×512 PNG for marketplace listings that need a raster logo.

## Rebranding

Search the codebase for `Rabia Zafar` / `DeepStudy` to rename the brand,
author and demo profile. Seed content lives in `src/data/` — replace subjects,
papers, quizzes and blog posts with your own. The demo student profile is
`initialUserProfile` in `src/data/mockData.ts`.

## Honest limitations (buyer roadmap)

- No user accounts, database or payments yet — data is saved per device.
  Adding Supabase/Firebase auth + a database is the natural next step.
- Community/blog content is seed data stored locally, not multi-user yet.
- Downloads are generated Markdown notes, not a hosted PDF library.
- Newsletter signup is stored on-device; connect an email provider to send.
- AI usage is billed to the owner's Gemini key; add auth + quotas before
  opening it to heavy public traffic.

## Licence

All rights reserved © 2026 Rabia Zafar, unless transferred in a sale
agreement. See `docs/SELLING.md`.
