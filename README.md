# 🌦️🌳 Shamba Weather

Weather in one hand, canopy health in the other.

Shamba Weather is a small farm-advisory dashboard built on the **WeatherAI** API. Pick a
Kenyan county (or drop in exact coordinates), read the week's forecast, then upload a
farm photo — the app scans it for tree count and canopy health, and reads the two
data sources *together* to produce one plain-language **ShambaScore** and a short list
of things worth doing this week.

It intentionally uses two different parts of the WeatherAI API — `/v1/weather` and
`/v1/trees/analyze` — rather than just the single weather endpoint, because that's
closer to what a real advisory product on this platform would need to do.

## Why it's built this way

- **The API key never reaches the browser.** Every WeatherAI call goes through a tiny
  serverless proxy in `/api`. The frontend only ever talks to its own `/api/*` routes.
- **ShambaScore is the actual product idea, not a UI flourish.** `src/lib/shambaScore.js`
  cross-references the rain forecast against the tree-health breakdown from the last
  scan (e.g. heavy rain + trees already flagged "needs care" → drainage warning) instead
  of just displaying both numbers side by side.
- **One field-name assumption, one file.** The public docs don't pin down every field
  in the `/v1/weather` response body, so `src/lib/weatherAdapter.js` is the single place
  that maps raw API fields to what the UI uses — if the live response differs slightly,
  that's the only file that needs to change.
- **Image upload is proxied, not re-encoded.** `api/trees.js` forwards the incoming
  `multipart/form-data` request straight through with its original boundary, so we don't
  need a multipart-parsing dependency just to immediately rebuild the same payload.

## Stack

- React 18 + Vite (frontend)
- Vercel serverless functions in `/api` (backend proxy — Node runtime, no framework)
- No database — everything is fetched live from WeatherAI on each request

## Project structure

```
shamba-weather/
├─ api/
│  ├─ weather.js        # GET  /api/weather   → proxies /v1/weather
│  ├─ trees.js          # POST /api/trees     → proxies /v1/trees/analyze
│  └─ usage.js          # GET  /api/usage     → proxies /v1/usage
├─ src/
│  ├─ components/       # Header, CountySelector, WeatherPanel, ForecastStrip,
│  │                    # TreePanel, CanopyGauge, AdvisoryCard, UsageBadge
│  ├─ lib/
│  │  ├─ api.js             # frontend fetch wrappers for /api/*
│  │  ├─ kenyaData.js       # county coordinates + notes
│  │  ├─ weatherAdapter.js  # normalizes the raw weather response
│  │  └─ shambaScore.js     # combines weather + tree data into one advisory
│  ├─ App.jsx
│  └─ main.jsx
├─ vercel.json
└─ .env.example
```

## Local setup

**Requirements:** Node 18+, a WeatherAI API key (`wai_...`), and the [Vercel CLI](https://vercel.com/docs/cli) for running the serverless functions locally.

```bash
git clone <your-fork-url>
cd shamba-weather
npm install
npm install -g vercel   # only needed once, for local API routes

cp .env.example .env
# then edit .env and set:
# WEATHER_AI_KEY=wai_your_real_key
```

Run **two** terminals for local dev (the API routes need Vercel's dev server; Vite alone won't execute them):

```bash
# terminal 1 — serves the serverless functions on :3000
vercel dev

# terminal 2 — serves the React app on :5173, proxying /api to :3000
npm run dev
```

Open http://localhost:5173, pick a county, upload a farm photo, confirm both panels
populate and the ShambaScore card updates.

> First time running `vercel dev` in this folder, it'll ask to link a Vercel project —
> choose "no" to link/create one if you just want to test locally, or link it now if
> you're about to deploy anyway.

## Deploying to Vercel

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com), **New Project → Import** your repo. Vercel
   auto-detects the Vite frontend and the `/api` functions — no extra config needed.
3. Before the first deploy (or in Project Settings → Environment Variables), add:
   - `WEATHER_AI_KEY` = your WeatherAI key
4. Deploy. Once it's live, open the URL, pick a county, and run a real tree analysis
   to confirm the key and quota are working end to end.

## Demo mode (no API key yet?)

If `WEATHER_AI_KEY` isn't set — or the upstream WeatherAI call fails for any reason —
every `/api` route falls back to realistic mock data shaped exactly like the documented
response bodies (see `api/_mockData.js`), instead of showing a broken screen. Every mock
response is marked `_demo: true`, and the UI shows a visible **"Demo data"** badge next
to any panel using it — it's never silently indistinguishable from live data.

This means the whole app — weather, forecast, tree scan, ShambaScore — is fully
demoable right now, with zero setup, and will automatically switch to live data the
moment a real key is added to `.env` (locally) or Vercel's environment variables
(deployed). Nothing else needs to change.

## A note on plan limits

The Free WeatherAI plan caps forecasts at 7 days and tree analyses at 5/month — the
app is built to work within that (`days: 7` by default) but will show whatever error
the API returns if a quota is hit. The usage pill in the header polls `/v1/usage` live
so you can see remaining quota without leaving the app.
