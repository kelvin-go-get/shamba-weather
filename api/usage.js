// Server-side proxy for GET /v1/usage.
//
// DEMO FALLBACK: if no key is configured, or the upstream call fails, return
// mock usage data marked `_demo: true` rather than a hard error.

import { MOCK_USAGE } from './_mockData.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const key = process.env.WEATHER_AI_KEY;
  if (!key) {
    return res.status(200).json(MOCK_USAGE);
  }

  try {
    const upstream = await fetch('https://api.weather-ai.co/v1/usage', {
      headers: { Authorization: `Bearer ${key}` },
    });
    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch (err) {
    // Upstream unreachable — fall back to demo data rather than a dead UI.
    return res.status(200).json(MOCK_USAGE);
  }
}
