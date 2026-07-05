export default function AdvisoryCard({ advisory }) {
  if (!advisory) return null;
  const { score, notices } = advisory;

  return (
    <section className="card" style={{ borderColor: 'var(--tea-500)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div className="eyebrow">ShambaScore</div>
          <p style={{ color: 'var(--ink-muted)', fontSize: 13, margin: '4px 0 0', maxWidth: 420 }}>
            One score, read across this week's forecast and your last canopy scan together —
            not just the two numbers side by side.
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 44, lineHeight: 1, color: scoreColor(score) }}>
            {score}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-faint)', letterSpacing: '0.08em' }}>
            OUT OF 100
          </div>
        </div>
      </div>

      {!!notices?.length && (
        <ul style={{ margin: '16px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {notices.map((n, i) => (
            <li
              key={i}
              style={{
                display: 'flex',
                gap: 10,
                fontSize: 13.5,
                lineHeight: 1.5,
                color: 'var(--mist-200)',
                borderLeft: `2px solid ${levelColor(n.level)}`,
                paddingLeft: 10,
              }}
            >
              {n.text}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function scoreColor(score) {
  if (score >= 75) return 'var(--good)';
  if (score >= 50) return 'var(--warn)';
  return 'var(--alert)';
}

function levelColor(level) {
  if (level === 'good') return 'var(--good)';
  if (level === 'warning') return 'var(--alert)';
  return 'var(--tea-300)';
}
