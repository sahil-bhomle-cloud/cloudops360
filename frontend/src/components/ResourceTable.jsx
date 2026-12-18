import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ExternalLink, Search } from 'lucide-react';
import { StatusBadge, money } from './ui';

const COLS = [['name', 'Resource Name'], ['type', 'Type'], ['region', 'Region'], ['environment', 'Environment'], ['status', 'Status'], ['cost', 'Est. Cost / mo']];

export default function ResourceTable({ rows, globalQuery = '' }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [env, setEnv] = useState('all');
  const [sort, setSort] = useState({ key: 'name', dir: 1 });
  const envs = useMemo(() => [...new Set(rows.map((r) => r.environment))], [rows]);

  const shown = useMemo(() => {
    const term = (q + ' ' + globalQuery).trim().toLowerCase();
    return rows
      .filter((r) => (status === 'all' || r.status === status) && (env === 'all' || r.environment === env))
      .filter((r) => !term || term.split(' ').every((w) => [r.name, r.type, r.region, r.environment].join(' ').toLowerCase().includes(w)))
      .sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : a[sort.key] < b[sort.key] ? -1 : 0) * sort.dir);
  }, [rows, q, globalQuery, status, env, sort]);

  const toggle = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }));

  return (
    <div>
      <div className="toolbar">
        <label className="search search--sm"><Search size={15} /><input placeholder="Filter this table…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Filter resources" /></label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status filter">
          <option value="all">All statuses</option><option value="running">Running</option><option value="warning">Warning</option><option value="stopped">Stopped</option>
        </select>
        <select value={env} onChange={(e) => setEnv(e.target.value)} aria-label="Environment filter">
          <option value="all">All environments</option>{envs.map((e) => <option key={e}>{e}</option>)}
        </select>
        <span className="toolbar__count">{shown.length} of {rows.length}</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr>
            {COLS.map(([k, label]) => (
              <th key={k}><button onClick={() => toggle(k)}>{label}{sort.key === k && (sort.dir === 1 ? <ArrowUp size={12} /> : <ArrowDown size={12} />)}</button></th>
            ))}
            <th>Actions</th>
          </tr></thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.id}>
                <td className="strong">{r.name}</td><td><span className="chip">{r.type}</span></td><td className="mono">{r.region}</td><td>{r.environment}</td>
                <td><StatusBadge status={r.status} /></td><td className="mono">{money(r.cost)}</td>
                <td><button className="icon-btn" title={`Open ${r.name}`} aria-label={`Open ${r.name}`}><ExternalLink size={15} /></button></td>
              </tr>
            ))}
            {!shown.length && <tr><td colSpan={7} className="empty-row">No resources match these filters.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
