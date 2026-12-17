# Artelligence Mission Control

Real-time dashboard for the Artelligence agent ecosystem, connected to the Supabase
project `artelligence` (`tkgojkdqyynvvugmlfcp`).

- **Live agent feed** — reads `public.agent_activity_logs` and subscribes to Realtime
  inserts and updates. You can log an activity and move its status.
- **Mohamed's venture center** — tracks `public.mohamed_venture_assets` (prompts, visual
  art, monetization channels, voice workflows).
- **System status** — Supabase REST latency, Realtime channel state, row counts, and the
  latest commit on this repository's `main`.

## What the anon key can do

`anon` and `authenticated` hold SELECT, INSERT and UPDATE on the two tables. DELETE,
TRUNCATE, TRIGGER and REFERENCES are revoked, so nothing holding the key can remove a
row. The key is a public browser key and ships in the client bundle by design.

## Local development

```bash
cd dashboard
npm install
npm run dev
```

`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` default to the Artelligence project
(`.env.production`); override them in `.env.local` for another project.

## Deployment

Pushing to `main` runs `.github/workflows/deploy-dashboard.yml`, which builds the app
and publishes it to the `gh-pages` branch under `/dashboard`, so it is served at
https://ahmedissamramadan.github.io/Artelligence-OS/dashboard/ next to the existing
landing page.
