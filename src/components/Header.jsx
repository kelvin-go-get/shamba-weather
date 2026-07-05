import UsageBadge from './UsageBadge.jsx';

export default function Header() {
  return (
    <header style={{ marginBottom: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div className="eyebrow">Shamba Weather</div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontOpticalSizing: 'auto',
              fontWeight: 600,
              fontSize: 'clamp(28px, 4vw, 40px)',
              margin: '6px 0 6px',
              letterSpacing: '-0.01em',
            }}
          >
            Weather in one hand, canopy health in the other.
          </h1>
          <p style={{ color: 'var(--ink-muted)', maxWidth: 560, margin: 0, fontSize: 15, lineHeight: 1.5 }}>
            Pick a county, read the week ahead, then upload a farm photo — Shamba Weather
            reads both together and tells you what actually needs doing on the shamba.
          </p>
        </div>
        <UsageBadge />
      </div>
      <hr className="contour-rule" style={{ marginTop: 22 }} />
    </header>
  );
}
