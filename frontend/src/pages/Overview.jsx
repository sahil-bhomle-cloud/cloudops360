import { Activity, Boxes, DollarSign, Play } from 'lucide-react';
import { Card, MetricCard, money, PageHead } from '../components/ui';
import { CostBars, Donut, LineMetric, UsageArea } from '../components/charts';

export default function Overview({ data, demo }) {
  const { resources, metrics, costs } = data;
  const running = resources.filter((r) => r.status === 'running').length;
  const nonStopped = resources.filter((r) => r.status !== 'stopped').length;
  const healthPct = nonStopped ? Math.round((running / nonStopped) * 100) : 0;
  const total = resources.reduce((s, r) => s + r.cost, 0);
  const m = costs.monthly;
  const costDelta = m.length > 1 ? ((m.at(-1).cost - m.at(-2).cost) / m.at(-2).cost) * 100 : undefined;
  const types = Object.entries(resources.reduce((a, r) => ({ ...a, [r.type]: (a[r.type] || 0) + 1 }), {})).map(([name, value]) => ({ name, value }));
  const critical = metrics.alerts.some((a) => a.level === 'critical');

  return (
    <>
      <PageHead title="Overview" desc="Resource inventory, health and spend across your cloud estate." />
      <div className="grid grid--4">
        <MetricCard icon={Boxes} label="Total Cloud Resources" value={resources.length} status="running" foot={`${types.length} resource types`} demo={demo.resources} />
        <MetricCard icon={Play} tone="blue" label="Running Instances" value={running} foot={`${resources.length - running} not running`} status={running ? 'running' : 'stopped'} />
        <MetricCard icon={Activity} tone="teal" label="Infrastructure Health" value={`${healthPct}%`} status={critical ? 'critical' : healthPct > 90 ? 'healthy' : 'warning'} foot="Share of active resources reporting running" />
        <MetricCard icon={DollarSign} tone="cyan" label="Estimated Monthly Cost" value={money(total)} delta={costDelta} deltaLabel=" vs last month" spark={m.map((x) => ({ v: x.cost }))} demo={demo.costs} />
      </div>
      <div className="grid grid--2-1">
        <Card title="Infrastructure Resource Usage" subtitle="CPU, memory and network over the last 24h" demo={demo.metrics}><UsageArea data={metrics.usage} /></Card>
        <Card title="Resource Distribution by Type" demo={demo.resources}><Donut data={types} center={resources.length} /></Card>
      </div>
      <div className="grid grid--3">
        <Card title="CPU Utilization" demo={demo.metrics}><LineMetric data={metrics.usage} dataKey="cpu" name="CPU" /></Card>
        <Card title="Memory Utilization" demo={demo.metrics}><LineMetric data={metrics.usage} dataKey="memory" name="Memory" color="#3b82f6" /></Card>
        <Card title="Monthly Cloud Cost Trend" demo={demo.costs}><CostBars data={m} /></Card>
      </div>
    </>
  );
}
