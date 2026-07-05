// Demo/offline fallback data — shaped to match the response bodies documented
// at https://weather-ai.co/docs, used only when WEATHER_AI_KEY is missing or
// the upstream call fails (e.g. during their signup outage). Every mock
// response includes `_demo: true` so the frontend can show a visible banner —
// this should never be silently indistinguishable from live data.

export const MOCK_WEATHER = {
  location: 'Bomet, Kenya',
  current: {
    temp: 19.4,
    condition: 'Light rain showers',
    humidity: 78,
    wind_speed: 11,
  },
  ai_summary:
    'Expect intermittent showers through midweek with a drier, sunnier weekend — a good window to hold off on fertilizer until the rain clears.',
  forecast: {
    daily: [
      { date: '2026-07-05', temp_max: 21, temp_min: 13, precipitation_probability: 72, condition: 'Rain showers' },
      { date: '2026-07-06', temp_max: 20, temp_min: 12, precipitation_probability: 65, condition: 'Rain showers' },
      { date: '2026-07-07', temp_max: 22, temp_min: 13, precipitation_probability: 40, condition: 'Cloudy' },
      { date: '2026-07-08', temp_max: 23, temp_min: 14, precipitation_probability: 20, condition: 'Partly cloudy' },
      { date: '2026-07-09', temp_max: 24, temp_min: 14, precipitation_probability: 10, condition: 'Sunny' },
      { date: '2026-07-10', temp_max: 25, temp_min: 15, precipitation_probability: 5, condition: 'Sunny' },
      { date: '2026-07-11', temp_max: 24, temp_min: 15, precipitation_probability: 15, condition: 'Partly cloudy' },
    ],
  },
  _demo: true,
};

export const MOCK_TREE_ANALYSIS = {
  analysis_id: 'DEMO-Kx8mP2qR',
  timestamp: new Date().toISOString(),
  farmer_id: 'demo-farmer',
  county: 'Bomet',
  location: 'Kapkimolwa Farm, Block C',
  land_acres: 2.5,
  total_tree_count: 84,
  tree_density_per_acre: 33.6,
  confidence_score: 0.87,
  canopy_coverage_pct: 41.2,
  tree_health: {
    healthy: 68,
    needs_care: 12,
    needs_replacement: 4,
  },
  low_confidence: false,
  tree_species_guess: 'Tea (Camellia sinensis)',
  observations: [
    'Dense canopy in the northern quadrant — possible over-crowding',
    'A few trees near the water source show yellowing — likely waterlogging',
  ],
  recommendations: [
    'Consider thinning the northern section to improve light penetration',
    'Improve drainage around the water-source trees',
  ],
  original_image_url: null,
  overlay_image_url: null,
  _demo: true,
};

export const MOCK_USAGE = {
  plan: 'Free (demo)',
  requests_used: 37,
  requests_limit: 1000,
  ai_requests_used: 9,
  ai_requests_limit: 200,
  _demo: true,
};
