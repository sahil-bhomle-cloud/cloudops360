import { Card, Empty, Meter, PageHead, StatusBadge } from '../components/ui';
import { LineMetric } from '../components/charts';

export default function Monitoring({ data, demo }) {
  const { usage, services, apis, alerts } = data.metrics;
  const last = usage.at(-1) || {};
  const issues = services.filter((s) => s.status !== 'operational').length + apis.filter((a) => a.status !== 'healthy').length;
  return (
    <>
      <PageHead title="Monitoring" desc="Live-style view of system load, API behaviour and open alerts." />
      <div className="grid grid--3">
        <Card title="System health" demo={demo.metrics}>
          <div className="bignum"><b>{issues === 0 ? 'All clear' : `${issues} issue${issues > 1 ? 's' : ''}`}</b><StatusBadge status={issues === 0 ? 'healthy' : 'warning'} /></div>
          <p className="muted">Latest CPU {last.cpu}% · Memory {last.memory}%</p>
          <Meter value={last.cpu || 0} /><div className="gap" /><Meter value={last.memory || 0} tone="blue" />
        </Card>
        <Card title="CPU monitoring" demo={demo.metrics}><LineMetric data={usage} dataKey="cpu" name="CPU" height={150} /></Card>
        <Card title="Memory monitoring" demo={demo.metrics}><LineMetric data={usage} dataKey="memory" name="Memory" color="#3b82f6" height={150} /></Card>
      </div>
      <div className="grid grid--3">
        <Card title="API status" demo={demo.metrics}>
          <ul className="rows">{apis.map((a) => <li key={a.name}><div className="rows__main"><b className="mono">{a.name}</b><span>{a.latency} ms</span></div><StatusBadge status={a.status} /></li>)}</ul>
        </Card>
        <Card title="Service availability" demo={demo.metrics}>
          <ul className="rows">{services.map((s) => <li key={s.name}><div className="rows__main"><b>{s.name}</b><span>{s.uptime}% uptime</span></div><StatusBadge status={s.status} /></li>)}</ul>
        </Card>
        <Card title="Alert notifications" demo={demo.metrics}>
          {alerts.length ? <ul className="rows">{alerts.map((a) => <li key={a.id}><div className="rows__main"><b>{a.message}</b><span>{a.time}</span></div><StatusBadge status={a.level} /></li>)}</ul> : <Empty>No active alerts.</Empty>}
        </Card>
      </div>
    </>
  );
}
