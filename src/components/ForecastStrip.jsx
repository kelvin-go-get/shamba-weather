export default function ForecastStrip({ days }) {
  if (!days?.length) return null;

  return (
    <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4, marginTop: 16 }}>
      {days.map((d, i) => (
        <div
          key={i}
          style={{
            minWidth: 108,
            flex: '0 0 auto',
            background: 'var(--soil-900)',
            border: '1px solid var(--soil-700)',
            borderRadius: 10,
            padding: '12px 12px 14px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-muted)' }}>
            {formatDay(d.day, i)}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '6px 0 2px' }}>
            {d.tempMax != null ? `${Math.round(d.tempMax)}°` : '—'}
            <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
              {d.tempMin != null ? ` / ${Math.round(d.tempMin)}°` : ''}
            </span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-muted)', textTransform: 'capitalize' }}>
            {d.condition || '—'}
          </div>
          {d.precipProbability != null && (
            <div style={{ fontSize: 11, color: 'var(--tea-300)', marginTop: 6 }}>
              ☔ {Math.round(d.precipProbability)}%
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function formatDay(value, i) {
  if (!value) return `Day ${i + 1}`;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString('en-KE', { weekday: 'short', day: 'numeric', month: 'short' });
}
