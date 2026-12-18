import { Card, Meter, money, PageHead } from '../components/ui';
import { CostBars, Donut, HBars } from '../components/charts';

export default function Costs({ data, demo }) {
  const { monthly, byService, byEnvironment, budget } = data.costs;
  const current = monthly.at(-1)?.cost || 0;
  const pct = budget ? Math.round((current / budget) * 100) : 0;
  return (
    <>
      <PageHead title="Cost Analytics" desc="Estimated spend by month, service and environment. Figures are estimates, not invoices." />
      <div className="grid grid--3">
        <Card title="Total estimated expenditure" demo={demo.costs}>
          <div className="bignum"><b>{money(monthly.reduce((s, m) => s + m.cost, 0))}</b></div>
          <p className="muted">Across the last {monthly.length} months</p>
        </Card>
        <Card title="Budget usage" demo={demo.costs}>
          <div className="bignum"><b>{pct}%</b><span className="muted">{money(current)} of {money(budget)}</span></div>
          <Meter value={current} max={budget} />
        </Card>
        <Card title="Cost by environment" demo={demo.costs}><Donut data={byEnvironment} valueKey="cost" center={money(byEnvironment.reduce((s, e) => s + e.cost, 0))} /></Card>
      </div>
      <div className="grid grid--2-1">
        <Card title="Monthly spending" demo={demo.costs}><CostBars data={monthly} /></Card>
        <Card title="Cost by service" demo={demo.costs}><HBars data={byService} /></Card>
      </div>
    </>
  );
}
