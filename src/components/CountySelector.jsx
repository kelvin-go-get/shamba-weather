import { COUNTIES } from '../lib/kenyaData.js';

export default function CountySelector({ selected, onSelect, onCustomCoords, custom }) {
  return (
    <div className="card">
      <div className="eyebrow" style={{ marginBottom: 10 }}>Farm location</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {COUNTIES.map((c) => {
          const active = selected?.name === c.name;
          return (
            <button
              key={c.name}
              className="btn"
              onClick={() => onSelect(c)}
              style={{
                background: active ? 'var(--tea-500)' : 'var(--soil-700)',
                color: active ? 'var(--soil-950)' : 'var(--mist-100)',
                fontSize: 13,
                padding: '8px 12px',
              }}
              aria-pressed={active}
            >
              {c.name}
              <span style={{ opacity: 0.7, fontWeight: 400 }}> · {c.note}</span>
            </button>
          );
        })}
      </div>

      <details>
        <summary style={{ cursor: 'pointer', fontSize: 13, color: 'var(--ink-muted)' }}>
          Use exact coordinates instead
        </summary>
        <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
          <label style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
            Latitude
            <input
              type="number"
              step="0.0001"
              value={custom.lat}
              onChange={(e) => onCustomCoords({ ...custom, lat: e.target.value })}
              style={inputStyle}
            />
          </label>
          <label style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
            Longitude
            <input
              type="number"
              step="0.0001"
              value={custom.lon}
              onChange={(e) => onCustomCoords({ ...custom, lon: e.target.value })}
              style={inputStyle}
            />
          </label>
        </div>
      </details>
    </div>
  );
}

const inputStyle = {
  display: 'block',
  marginTop: 4,
  width: 120,
  background: 'var(--soil-900)',
  border: '1px solid var(--soil-700)',
  borderRadius: 8,
  color: 'var(--mist-100)',
  padding: '7px 9px',
  fontFamily: 'var(--font-mono)',
  fontSize: 13,
};
