import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import CountySelector from './components/CountySelector.jsx';
import WeatherPanel from './components/WeatherPanel.jsx';
import TreePanel from './components/TreePanel.jsx';
import AdvisoryCard from './components/AdvisoryCard.jsx';
import { COUNTIES } from './lib/kenyaData.js';
import { fetchWeather, analyzeTree } from './lib/api.js';
import { normalizeWeather } from './lib/weatherAdapter.js';
import { buildAdvisory } from './lib/shambaScore.js';

export default function App() {
  const [county, setCounty] = useState(COUNTIES[0]);
  const [custom, setCustom] = useState({ lat: '', lon: '' });

  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState(null);

  const [treeResult, setTreeResult] = useState(null);
  const [treeLoading, setTreeLoading] = useState(false);
  const [treeError, setTreeError] = useState(null);

  const coords = custom.lat && custom.lon
    ? { lat: custom.lat, lon: custom.lon }
    : county
      ? { lat: county.lat, lon: county.lon }
      : null;

  useEffect(() => {
    if (!coords) return;
    let cancelled = false;
    setWeatherLoading(true);
    setWeatherError(null);
    fetchWeather({ lat: coords.lat, lon: coords.lon, days: 7 })
      .then((raw) => { if (!cancelled) setWeather(normalizeWeather(raw)); })
      .catch((err) => { if (!cancelled) setWeatherError(err.message); })
      .finally(() => { if (!cancelled) setWeatherLoading(false); });
    return () => { cancelled = true; };
  }, [coords?.lat, coords?.lon]);

  async function handleAnalyze({ file, county: c, landAcres, notes, location }) {
    setTreeLoading(true);
    setTreeError(null);
    try {
      const data = await analyzeTree({ file, farmerId: 'demo-farmer', county: c, landAcres, notes, location });
      setTreeResult(data);
    } catch (err) {
      setTreeError(err.message);
    } finally {
      setTreeLoading(false);
    }
  }

  const advisory = buildAdvisory({ weather, tree: treeResult });
  const locationLabel = custom.lat && custom.lon
    ? `${custom.lat}, ${custom.lon}`
    : county?.name;

  return (
    <div className="app-shell">
      <Header />

      <AdvisoryCard advisory={advisory} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 320px',
          gap: 20,
          marginTop: 20,
        }}
        className="main-grid"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <WeatherPanel
            loading={weatherLoading}
            error={weatherError}
            weather={weather}
            locationLabel={locationLabel}
          />
          <TreePanel
            onAnalyze={handleAnalyze}
            loading={treeLoading}
            error={treeError}
            result={treeResult}
            county={county}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <CountySelector
            selected={custom.lat && custom.lon ? null : county}
            onSelect={(c) => { setCounty(c); setCustom({ lat: '', lon: '' }); }}
            custom={custom}
            onCustomCoords={setCustom}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .main-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <footer style={{ marginTop: 40, textAlign: 'center', color: 'var(--ink-faint)', fontSize: 12 }}>
        Built on the WeatherAI API · weather + trees/analyze, combined server-side to keep the key private.
      </footer>
    </div>
  );
}
