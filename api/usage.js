import { MOCK_USAGE } from "./_mockData.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const key = process.env.WEATHER_AI_KEY;
  if (!key) {
    return res.status(200).json(MOCK_USAGE);
  }

  try {
    const upstream = await fetch("https://api.weather-ai.co/v1/usage", {
      headers: { Authorization: `Bearer ${key}` },
    });
    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch (err) {
    return res.status(200).json(MOCK_USAGE);
  }
}
