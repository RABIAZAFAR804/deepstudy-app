# Selling DeepStudy on SideProjectors — listing draft

Copy-paste ready. Fill in the price and decide **exclusive sale vs licence**
before submitting (SideProjectors reads a listing as an exclusive transfer
unless it clearly says non-exclusive licence).

## Listing fields

- **Type:** Website / SaaS (education)
- **Name (≤50 chars):** `DeepStudy — AI Academic Hub`
- **Pitch (≤80 chars):** `AI study hub for BSCS, MDCAT & PhD students — notes, MCQs, flashcards`
- **Website / demo:** https://deepstudy-app.vercel.app/
- **Markets:** Education, EdTech, AI tools, Students, Pakistan / South Asia
- **Built with:** React, TypeScript, Vite, Tailwind CSS, Vercel, Google Gemini
- **Visitors / revenue:** Pre-revenue. No paying users yet — priced as a
  ready-made product a buyer can launch, brand and grow.
- **Asking price (USD):** _decide before submitting — a sensible starting
  point for a pre-revenue, feature-complete app like this is a few hundred
  dollars, negotiable. Do not claim users or revenue you cannot prove._

## Description (paste into the listing)

DeepStudy is a complete, deployable AI study platform for BSCS students,
MDCAT candidates and MS/PhD researchers — built and live, ready for a new
owner to brand and launch.

**Try the live demo:** https://deepstudy-app.vercel.app/

### What's inside

- Dashboard with study goals, streaks, focus hours and lecture schedule
- BSCS Hub: core subjects, cheat sheets, code snippets, downloadable notes
- MDCAT Hub with original chapter-wise notes (30 chapters across Biology, Chemistry, Physics, English & Logic): weightage, formula sheets, past-paper style MCQs with
  rationales and timed practice scoring
- MS & PhD Hub: research resources, methodology and thesis guidance
- YouTube Hub with curated lecture channels and playlists
- Lecture summaries with takeaways, glossary and flashcards, plus an AI
  summarizer for students' own notes
- Timed quizzes with best-score tracking, Pomodoro focus timer
- Community feed (posts, comments, groups) and a study blog
- AI Agent chat (answers from the app's own notes/MCQs, live Gemini when configured) + 5 AI tools: problem solver, flashcard generator, code
  explainer, MDCAT MCQ generator, paper summarizer
- Installable PWA, dark/light theme, progress saved on-device

### How the AI works

AI runs through a serverless function calling Google Gemini, so the API key
stays on the server. The buyer adds their own free Gemini key in Vercel
(2-minute setup, documented in the README) and the copilot switches from
clearly-labelled demo answers to live AI. `/api/health` confirms the setup.

### What the buyer gets

- Full source code (React 19 + TypeScript + Vite + Tailwind, ~9,600 lines)
- All seed content: subjects, sample papers, quizzes, blog, channels
- README with setup, deployment, rebranding and roadmap documentation
- Help with the Vercel + Gemini key setup after the sale (agree the amount
  of support with the buyer before payment)

### What is NOT included / honest status

- Pre-revenue, no user base being transferred
- No accounts, database or payments yet — data saves per device
  (Supabase/Firebase is the obvious next step and the codebase is ready)
- Domain: runs on a Vercel subdomain; buyer can attach their own domain
- Buyer's own Gemini API key and Vercel account are used after transfer

### Why it can grow

Pakistan and South Asia have huge BSCS + MDCAT student populations actively
paying for notes, past papers and AI help. Add accounts, a database and a
small subscription (e.g. JazzCash/Easypaisa or Stripe) and this becomes a
sellable student product, or rebrand it for any exam market.

## Before you submit — checklist

- [ ] Push the latest code to GitHub `main` and confirm Vercel redeployed
- [ ] Add `GEMINI_API_KEY` in Vercel Production and redeploy, so the demo
      shows **Live AI** (check `/api/health`)
- [ ] Decide: exclusive sale (you stop using/selling it) or non-exclusive
      licence (you may sell copies) — say which in the listing
- [ ] Set the asking price in USD (fixed, minimum, or negotiable)
- [ ] Upload screenshots: Dashboard, AI Tools, BSCS Hub, MDCAT Hub with original chapter-wise notes (30 chapters across Biology, Chemistry, Physics, English & Logic), Blog
      (listings with screenshots are approved faster) + a square logo
      (export `public/icon.svg` at 512×512 PNG, or use the PNG Muse sent in chat)
- [ ] Create the SideProjectors account and submit under **Sell**
- [ ] Reply to buyer messages; agree payment + transfer steps in writing
      (SideProjectors does not hold funds — payment is between buyer/seller)
- [ ] On sale: transfer the GitHub repo (or send a zip), remove your
      Gemini key from Vercel, and hand over this README

## Safety notes

- Never share your Gemini key, Vercel password or GitHub password with a
  buyer — transfer the repo/project, don't share logins.
- Keep the code private until payment terms are agreed; use SideProjectors'
  NDA feature if a buyer asks for source access first.
