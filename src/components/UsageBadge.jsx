import { useEffect, useState } from 'react';
import { fetchUsage } from '../lib/api.js';

export default function UsageBadge() {
  const [usage, setUsage] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchUsage()
      .then((data) => { if (!cancelled) setUsage(data); })
      .catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, []);

  if (failed) return null;
  if (!usage) return <div className="pill">quota — loading…</div>;

  const used = usage.requests_used ?? usage.requests ?? usage.used ?? null;
  const limit = usage.requests_limit ?? usage.limit ?? usage.plan_limit ?? null;
  const plan = usage.plan ?? usage.plan_name ?? null;

  return (
    <div className="pill" title={usage._demo ? 'No WEATHER_AI_KEY configured — showing demo data' : 'Live plan usage from /v1/usage'}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: usage._demo ? 'var(--maize-400)' : 'var(--good)', display: 'inline-block' }} />
      {plan ? `${plan} · ` : ''}
      {used != null && limit != null ? `${used}/${limit} req this period` : 'quota connected'}
    </div>
  );
}
