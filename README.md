# AOUN (عَوْن) — No One Alone. No Goodness Wasted.

A bilingual (Arabic RTL & English LTR) social-impact web platform built for the **BuildGood Ramadan Global Buildathon**, uniting two independent humanitarian initiatives under one accessible community platform:

1. **Food Rescue (إنقاذ الطعام):** 100% free, donation-based sharing of clean, untouched surplus home-cooked Ramadan meals from families and individuals to verified volunteers and local charities — with zero payments or prices and protected home address privacy.
2. **Don't Iftar Alone (لا تفطر وحدك):** Connects anyone living alone during Ramadan — older adults living on their own, people with no family nearby, students, newcomers, and solo neighbors — with verified families, individuals, and community centers hosting open Iftar tables.

> **Demo Disclosure:** This repository is a frontend MVP demonstration with simulated authentication, illustrative demo data persisted locally in `localStorage`, and an optional server-side AI Assistant proxy (`/api/assistant`).

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS v4, React Router v7, i18next (Arabic Cairo font + English Newsreader / Plus Jakarta Sans)
- **Interactive UI:** Leaflet / React Leaflet maps, Recharts impact dashboards, React Hook Form + Zod validation, Framer Motion
- **AI Assistant Proxy:** Vite dev middleware (`server/assistantMiddleware.ts`) + Vercel Serverless Function (`api/assistant.ts`) with strict origin checks, rate limiting, input sanitization, and server-only `GEMINI_API_KEY` handling

## Local Development

```bash
npm install
cp .env.example .env.local
# Add your GEMINI_API_KEY inside .env.local (never commit .env.local)
npm run dev
```

## Deploying to Vercel

1. Import this GitHub repository in [Vercel](https://vercel.com/new).
2. Vercel auto-detects `vercel.json` (`npm run build`, output `dist`, SPA rewrites, and `/api/assistant` serverless function).
3. In **Project Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` = your Gemini API key (required for the live AOUN AI Assistant)
   - `GEMINI_MODEL` = `gemini-3.1-flash-lite` (optional)
4. Click **Deploy**.
