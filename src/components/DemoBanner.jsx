export default function DemoBanner({ label = 'Demo data' }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: 'var(--soil-950)',
        background: 'var(--maize-400)',
        borderRadius: 999,
        padding: '3px 9px',
        marginLeft: 8,
      }}
    >
      {label}
    </div>
  );
}
