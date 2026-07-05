import ForecastStrip from './ForecastStrip.jsx';
import DemoBanner from './DemoBanner.jsx';

export default function WeatherPanel({ loading, error, weather, locationLabel }) {
  return (
    <section className="card">
      <div className="eyebrow">Anga · Sky</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '6px 0 2px', display: 'flex', alignItems: 'center' }}>
        {locationLabel || 'Select a location'}
        {weather?.isDemo && <DemoBanner />}
      </h2>

      {loading && <p style={{ color: 'var(--ink-muted)' }}>Reading the sky…</p>}
      {error && <p style={{ color: 'var(--alert)' }}>{error}</p>}

      {!loading && !error && weather && (
        <>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 8 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 48, lineHeight: 1 }}>
              {weather.tempC != null ? `${Math.round(weather.tempC)}°C` : '—'}
            </span>
            <span style={{ color: 'var(--ink-muted)', textTransform: 'capitalize' }}>
              {weather.condition || ''}
            </span>
          </div>

          {(weather.humidity != null || weather.windSpeed != null) && (
            <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: 13, color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)' }}>
              {weather.humidity != null && <span>humidity {weather.humidity}%</span>}
              {weather.windSpeed != null && <span>wind {weather.windSpeed} km/h</span>}
            </div>
          )}

          {weather.aiSummary && (
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: 15,
                lineHeight: 1.55,
                color: 'var(--mist-200)',
                borderLeft: '2px solid var(--tea-500)',
                paddingLeft: 12,
                marginTop: 16,
              }}
            >
              “{weather.aiSummary}”
            </p>
          )}

          <ForecastStrip days={weather.forecast} />
        </>
      )}

      {!loading && !error && !weather && (
        <p style={{ color: 'var(--ink-faint)', fontSize: 14 }}>
          Choose a county on the right to pull the current forecast.
        </p>
      )}
    </section>
  );
}
