import { useRef, useState } from 'react';
import CanopyGauge from './CanopyGauge.jsx';
import DemoBanner from './DemoBanner.jsx';

export default function TreePanel({ onAnalyze, loading, error, result, county }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [landAcres, setLandAcres] = useState('');
  const [notes, setNotes] = useState('');
  const [showOverlay, setShowOverlay] = useState(true);
  const inputRef = useRef(null);

  function handleFile(f) {
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!file) return;
    onAnalyze({ file, county: county?.name, landAcres, notes, location: county?.name });
  }

  return (
    <section className="card">
      <div className="eyebrow">Miti · Trees</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '6px 0 12px', display: 'flex', alignItems: 'center' }}>
        Canopy scan
        {result?._demo && <DemoBanner />}
      </h2>

      <form onSubmit={handleSubmit}>
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files?.[0]); }}
          style={{
            border: '1px dashed var(--soil-700)',
            borderRadius: 10,
            padding: preview ? 0 : 24,
            textAlign: 'center',
            cursor: 'pointer',
            overflow: 'hidden',
            background: 'var(--soil-900)',
          }}
        >
          {preview ? (
            <img src={preview} alt="Selected farm" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', display: 'block' }} />
          ) : (
            <span style={{ color: 'var(--ink-muted)', fontSize: 14 }}>
              Drop a drone, aerial, or satellite photo — or click to browse (JPEG/PNG/WEBP, max 20MB)
            </span>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => handleFile(e.target.files?.[0])}
          style={{ display: 'none' }}
        />

        <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
          <label style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
            Plot size (acres)
            <input
              type="number"
              step="0.1"
              value={landAcres}
              onChange={(e) => setLandAcres(e.target.value)}
              placeholder="2.5"
              style={inputStyle}
            />
          </label>
          <label style={{ fontSize: 12, color: 'var(--ink-muted)', flex: 1, minWidth: 180 }}>
            Notes for Gemini
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Tea plantation, recently pruned"
              style={{ ...inputStyle, width: '100%' }}
            />
          </label>
        </div>

        <button type="submit" className="btn btn-primary" disabled={!file || loading} style={{ marginTop: 14 }}>
          {loading ? 'Scanning canopy…' : 'Analyze photo'}
        </button>
      </form>

      {error && <p style={{ color: 'var(--alert)', marginTop: 12 }}>{error}</p>}

      {result && (
        <div style={{ marginTop: 20 }}>
          <hr className="contour-rule" style={{ marginBottom: 18 }} />
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
            <CanopyGauge pct={result.canopy_coverage_pct} />
            <div style={{ flex: 1, minWidth: 180 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 26 }}>
                {result.total_tree_count} trees
              </div>
              {result.tree_density_per_acre != null && (
                <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                  {result.tree_density_per_acre} per acre
                </div>
              )}
              <HealthBars health={result.tree_health} />
            </div>
          </div>

          {result.overlay_image_url && (
            <div style={{ marginTop: 16 }}>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ fontSize: 12, padding: '6px 10px', marginBottom: 8 }}
                onClick={() => setShowOverlay((v) => !v)}
              >
                {showOverlay ? 'Show original' : 'Show detected overlay'}
              </button>
              <img
                src={showOverlay ? result.overlay_image_url : result.original_image_url}
                alt={showOverlay ? 'Detected tree crowns overlay' : 'Original farm photo'}
                style={{ width: '100%', borderRadius: 10, border: '1px solid var(--soil-700)' }}
              />
            </div>
          )}

          {!!result.observations?.length && (
            <NoteList title="Gemini observations" items={result.observations} />
          )}
          {!!result.recommendations?.length && (
            <NoteList title="Recommendations" items={result.recommendations} accent />
          )}
        </div>
      )}
    </section>
  );
}

function HealthBars({ health }) {
  if (!health) return null;
  const total = (health.healthy || 0) + (health.needs_care || 0) + (health.needs_replacement || 0) || 1;
  const rows = [
    { label: 'Healthy', value: health.healthy, color: 'var(--good)' },
    { label: 'Needs care', value: health.needs_care, color: 'var(--warn)' },
    { label: 'Needs replacement', value: health.needs_replacement, color: 'var(--alert)' },
  ];
  return (
    <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
      {rows.map((r) => (
        <div key={r.label}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ink-muted)' }}>
            <span>{r.label}</span>
            <span>{r.value ?? 0}</span>
          </div>
          <div style={{ height: 6, borderRadius: 4, background: 'var(--soil-700)', overflow: 'hidden' }}>
            <div style={{ width: `${((r.value || 0) / total) * 100}%`, height: '100%', background: r.color }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function NoteList({ title, items, accent }) {
  return (
    <div style={{ marginTop: 16 }}>
      <div className="eyebrow" style={{ color: accent ? 'var(--maize-400)' : 'var(--tea-300)' }}>{title}</div>
      <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13.5, lineHeight: 1.6, color: 'var(--mist-200)' }}>
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </div>
  );
}

const inputStyle = {
  display: 'block',
  marginTop: 4,
  width: 100,
  background: 'var(--soil-900)',
  border: '1px solid var(--soil-700)',
  borderRadius: 8,
  color: 'var(--mist-100)',
  padding: '7px 9px',
  fontFamily: 'var(--font-mono)',
  fontSize: 13,
};
