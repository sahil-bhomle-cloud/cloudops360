import { Card, Meter, money, PageHead } from '../components/ui';
import { Donut } from '../components/charts';

const group = (rows, key) => Object.entries(rows.reduce((a, r) => { (a[r[key]] ||= []).push(r); return a; }, {}));

export default function Infrastructure({ data, demo }) {
  const regions = group(data.resources, 'region');
  const byType = Object.entries(data.resources.reduce((a, r) => ({ ...a, [r.type]: (a[r.type] || 0) + 1 }), {})).map(([name, value]) => ({ name, value }));
  return (
    <>
      <PageHead title="Infrastructure" desc="How resources are spread across regions and environments." />
      <div className="grid grid--2-1">
        <Card title="Regions" subtitle="Running vs total resources" demo={demo.resources}>
          <ul className="rows">
            {regions.map(([region, list]) => {
              const up = list.filter((r) => r.status === 'running').length;
              return (
                <li key={region}>
                  <div className="rows__main"><b className="mono">{region}</b><span>{list.length} resources · {money(list.reduce((s, r) => s + r.cost, 0))}/mo</span></div>
                  <div className="rows__side"><Meter value={up} max={list.length} tone="teal" /><small>{up}/{list.length} running</small></div>
                </li>
              );
            })}
          </ul>
        </Card>
        <Card title="Resource Types" demo={demo.resources}><Donut data={byType} center={data.resources.length} /></Card>
      </div>
    </>
  );
}
