const CROWNS = 18;

export default function CanopyGauge({ pct }) {
  const value = Math.max(0, Math.min(100, pct ?? 0));
  const filledCount = Math.round((value / 100) * CROWNS);
  const size = 168;
  const center = size / 2;
  const ringRadius = size / 2 - 20;

  const crowns = Array.from({ length: CROWNS }, (_, i) => {
    const angle = (i / CROWNS) * Math.PI * 2 - Math.PI / 2;
    const wobble = 1 + 0.12 * Math.sin(i * 2.4); // organic, deterministic size variation
    const r = 6.5 * wobble;
    const cx = center + ringRadius * Math.cos(angle);
    const cy = center + ringRadius * Math.sin(angle);
    const filled = i < filledCount;
    return { cx, cy, r, filled };
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Canopy coverage ${Math.round(value)} percent`}>
        {crowns.map((c, i) => (
          <circle
            key={i}
            cx={c.cx}
            cy={c.cy}
            r={c.r}
            fill={c.filled ? 'var(--tea-500)' : 'var(--soil-700)'}
            stroke={c.filled ? 'var(--tea-300)' : 'transparent'}
            strokeWidth={1}
          />
        ))}
        <text
          x={center}
          y={center - 4}
          textAnchor="middle"
          fontFamily="var(--font-display)"
          fontSize="30"
          fill="var(--mist-100)"
        >
          {Math.round(value)}%
        </text>
        <text
          x={center}
          y={center + 16}
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="9"
          letterSpacing="0.08em"
          fill="var(--ink-muted)"
        >
          CANOPY COVER
        </text>
      </svg>
    </div>
  );
}
