// Server-side proxy for GET /v1/weather.
// The WeatherAI key lives only here (env var), never in the browser bundle.
//
// DEMO FALLBACK: if no key is configured, or the upstream call itself fails
// (e.g. WeatherAI's own signup/API is down), we return realistic mock data
// shaped like the documented response instead of a hard error. Every mock
// response carries `_demo: true` so the UI can show a visible banner —
// this is never meant to be silently indistinguishable from live data.

import { MOCK_WEATHER } from './_mockData.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const { lat, lon, days = '7', ai = 'true', units = 'metric', lang = 'en' } = req.query;

  if (!lat || !lon) {
    return res.status(400).json({ error: 'bad_request', message: 'lat and lon are required' });
  }

  const key = process.env.WEATHER_AI_KEY;
  if (!key) {
    return res.status(200).json(MOCK_WEATHER);
  }

  const params = new URLSearchParams({ lat, lon, days, ai, units, lang });

  try {
    const upstream = await fetch(`https://api.weather-ai.co/v1/weather?${params.toString()}`, {
      headers: { Authorization: `Bearer ${key}` },
    });

    const rateLimit = {
      limit: upstream.headers.get('x-ratelimit-limit'),
      remaining: upstream.headers.get('x-ratelimit-remaining'),
      reset: upstream.headers.get('x-ratelimit-reset'),
    };

    const data = await upstream.json();
    return res.status(upstream.status).json({ ...data, _rateLimit: rateLimit });
  } catch (err) {
    // Upstream unreachable — fall back to demo data rather than a dead UI.
    return res.status(200).json(MOCK_WEATHER);
  }
}
