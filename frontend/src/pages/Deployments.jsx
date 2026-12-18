import { GitCommit } from 'lucide-react';
import { Card, PageHead, StatusBadge } from '../components/ui';

export default function Deployments({ data, demo }) {
  return (
    <>
      <PageHead title="Deployments" desc="Recent releases across environments." />
      <Card demo={demo.deployments}>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Application</th><th>Environment</th><th>Status</th><th>Date</th><th>Commit</th></tr></thead>
            <tbody>
              {data.deployments.map((d) => (
                <tr key={d.id}>
                  <td className="strong">{d.app}</td><td>{d.environment}</td><td><StatusBadge status={d.status} /></td><td className="mono">{d.date}</td>
                  <td>{d.commit ? <span className="commit"><GitCommit size={14} /><code>{d.commit}</code>{d.message}</span> : <span className="muted">Not available</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
