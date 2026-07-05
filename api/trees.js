// Server-side proxy for POST /v1/trees/analyze.
// We deliberately do NOT parse the incoming multipart/form-data — we just
// buffer the raw request body and forward it upstream with the same
// Content-Type (boundary included). This avoids pulling in a multipart
// parsing library just to immediately re-serialize the same data.
//
// DEMO FALLBACK: if no key is configured, or the upstream call fails, we
// return a realistic mock analysis (see api/_mockData.js) instead of a hard
// error, marked with `_demo: true` so the UI can show it's not live data.

import { MOCK_TREE_ANALYSIS } from './_mockData.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const contentType = req.headers['content-type'];
  if (!contentType || !contentType.startsWith('multipart/form-data')) {
    return res.status(400).json({ error: 'bad_request', message: 'Expected multipart/form-data' });
  }

  const key = process.env.WEATHER_AI_KEY;
  if (!key) {
    return res.status(200).json(MOCK_TREE_ANALYSIS);
  }

  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const buffer = Buffer.concat(chunks);

    const upstream = await fetch('https://api.weather-ai.co/v1/trees/analyze', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': contentType,
      },
      body: buffer,
    });

    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch (err) {
    // Upstream unreachable — fall back to demo data rather than a dead UI.
    return res.status(200).json(MOCK_TREE_ANALYSIS);
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
  // Tree images can be up to 20MB per the docs — give the function room.
  maxDuration: 30,
};
