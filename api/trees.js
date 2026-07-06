import { MOCK_TREE_ANALYSIS } from "./_mockData.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const contentType = req.headers["content-type"];
  if (!contentType || !contentType.startsWith("multipart/form-data")) {
    return res
      .status(400)
      .json({ error: "bad_request", message: "Expected multipart/form-data" });
  }

  const key = process.env.WEATHER_AI_KEY;
  if (!key) {
    return res.status(200).json(MOCK_TREE_ANALYSIS);
  }

  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const buffer = Buffer.concat(chunks);

    const upstream = await fetch("https://api.weather-ai.co/v1/trees/analyze", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": contentType,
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
