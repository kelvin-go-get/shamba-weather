export async function fetchWeather({ lat, lon, days = 7 }) {
  const params = new URLSearchParams({ lat, lon, days: String(days) });
  const res = await fetch(`/api/weather?${params.toString()}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || `Weather request failed (${res.status})`);
  return data;
}

export async function fetchUsage() {
  const res = await fetch('/api/usage');
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || `Usage request failed (${res.status})`);
  return data;
}

export async function analyzeTree({ file, farmerId, county, landAcres, location, notes }) {
  const form = new FormData();
  form.append('image', file);
  if (farmerId) form.append('farmerId', farmerId);
  if (county) form.append('county', county);
  if (landAcres) form.append('landAcres', String(landAcres));
  if (location) form.append('location', location);
  if (notes) form.append('notes', notes);

  const res = await fetch('/api/trees', { method: 'POST', body: form });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || `Tree analysis failed (${res.status})`);
  return data;
}
