import { AlertTriangle } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';

const TONES = { running: 'ok', healthy: 'ok', operational: 'ok', success: 'ok', warning: 'warn', degraded: 'warn', in_progress: 'info', info: 'info', stopped: 'off', failed: 'bad', critical: 'bad' };
const LABELS = { in_progress: 'In progress' };

export const money = (n) => '$' + Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 0 });

export function StatusBadge({ status }) {
  const label = LABELS[status] || status.charAt(0).toUpperCase() + status.slice(1);
  return <span className={`badge badge--${TONES[status] || 'off'}`}><i />{label}</span>;
}

export function DemoTag({ show }) {
  return show ? <span className="demo-tag" title="The API request failed, so sample data is shown">Demo data</span> : null;
}

export function Card({ title, subtitle, demo, action, className = '', children }) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <header className="card__head">
          <div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>
          <div className="card__tools"><DemoTag show={demo} />{action}</div>
        </header>
      )}
      {children}
    </section>
  );
}

export function MetricCard({ icon: Icon, label, value, delta, deltaLabel, status, spark, foot, tone = 'cyan', demo }) {
  return (
    <div className={`metric metric--${tone}`}>
      <div className="metric__top">
        <span className="metric__icon"><Icon size={18} /></span>
        <span className="metric__label">{label}</span>
        {demo && <DemoTag show />}
      </div>
      <div className="metric__value">{value}</div>
      <div className="metric__meta">
        {delta !== undefined && <span className={`delta ${delta >= 0 ? 'delta--up' : 'delta--down'}`}>{delta >= 0 ? '▲' : '▼'} {Math.abs(delta).toFixed(1)}%<em>{deltaLabel}</em></span>}
        {status && <StatusBadge status={status} />}
      </div>
      {spark && (
        <div className="metric__spark">
          <ResponsiveContainer width="100%" height={46}>
            <AreaChart data={spark} margin={{ top: 2, bottom: 0, left: 0, right: 0 }}>
              <defs><linearGradient id={`sg-${tone}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--tone)" stopOpacity=".4" /><stop offset="1" stopColor="var(--tone)" stopOpacity="0" /></linearGradient></defs>
              <Area type="monotone" dataKey="v" stroke="var(--tone)" strokeWidth={2} fill={`url(#sg-${tone})`} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
      {foot && <div className="metric__foot">{foot}</div>}
    </div>
  );
}

export function Meter({ value, max = 100, tone = 'cyan' }) {
  const pct = Math.min(100, (value / max) * 100);
  return <div className="meter"><i className={`meter__fill meter__fill--${pct > 90 ? 'bad' : tone}`} style={{ width: pct + '%' }} /></div>;
}

export function Empty({ children }) {
  return <div className="empty"><AlertTriangle size={16} />{children}</div>;
}

export function PageHead({ title, desc }) {
  return <div className="pagehead"><h1>{title}</h1><p>{desc}</p></div>;
}
