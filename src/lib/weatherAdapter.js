// The public WeatherAI docs show the /v1/weather request shape in detail
// but don't pin down every field of the response body. Rather than guess
// and hard-code field names throughout the UI, every access to the raw
// response goes through this one adapter. If the live API returns slightly
// different field names, this is the only file that needs to change.

function firstDefined(obj, paths, fallback = undefined) {
  for (const path of paths) {
    const value = path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
    if (value !== undefined && value !== null) return value;
  }
  return fallback;
}

export function normalizeWeather(raw) {
  if (!raw) return null;

  const current = raw.current || raw.current_conditions || {};
  const forecastList =
    raw.forecast?.daily || raw.daily || raw.forecast || raw.days || [];

  return {
    location: firstDefined(raw, ['location.name', 'location', 'place_name'], null),
    tempC: firstDefined(current, ['temp', 'temperature', 'temp_c'], null),
    condition: firstDefined(current, ['condition', 'summary', 'weather'], null),
    humidity: firstDefined(current, ['humidity'], null),
    windSpeed: firstDefined(current, ['wind_speed', 'wind'], null),
    aiSummary: firstDefined(raw, ['ai_summary', 'summary', 'gemini_summary'], null),
    rateLimit: raw._rateLimit || null,
    isDemo: raw._demo === true,
    forecast: Array.isArray(forecastList)
      ? forecastList.map((day, i) => ({
          day: firstDefined(day, ['date', 'day', 'valid_date'], `Day ${i + 1}`),
          tempMax: firstDefined(day, ['temp_max', 'max_temp', 'high'], null),
          tempMin: firstDefined(day, ['temp_min', 'min_temp', 'low'], null),
          precipProbability: firstDefined(
            day,
            ['precipitation_probability', 'pop', 'rain_chance', 'precip_prob'],
            null
          ),
          condition: firstDefined(day, ['condition', 'summary', 'weather'], null),
        }))
      : [],
    raw,
  };
}
