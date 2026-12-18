import { API_BASE, ENDPOINTS } from '../api/endpoints';
import { Card, PageHead, StatusBadge } from '../components/ui';

export default function Settings({ demo, updatedAt }) {
  return (
    <>
      <PageHead title="Settings" desc="API connection status for each dashboard section." />
      <Card title="API connection" subtitle={`Base URL: ${API_BASE}${updatedAt ? ' · last checked ' + updatedAt.toLocaleTimeString() : ''}`}>
        <ul className="rows">
          {Object.entries(ENDPOINTS).map(([k, path]) => (
            <li key={k}><div className="rows__main"><b className="mono">GET {path}</b><span>{k}</span></div><StatusBadge status={demo[k] ? 'warning' : 'success'} /></li>
          ))}
        </ul>
        <p className="muted">Warning means the request failed and demo data is displayed. Edit <code>src/api/endpoints.js</code> to change routes.</p>
      </Card>
    </>
  );
}
