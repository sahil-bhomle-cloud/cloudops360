import { Card, Empty, Meter, PageHead, StatusBadge } from '../components/ui';

export default function Security({ data, demo }) {
  const { resources, security } = data;
  const tagKnown = resources.some((r) => typeof r.tagged === 'boolean');
  const tagged = resources.filter((r) => r.tagged).length;
  const iam = security.iam;
  return (
    <>
      <PageHead title="Security" desc="Configuration overview. No scan results are shown unless a scanner is connected." />
      <div className="grid grid--3">
        <Card title="Security status" demo={demo.security}>
          {security.connected ? <div className="bignum"><b>{security.alerts.length ? `${security.alerts.length} open` : 'No open findings'}</b></div>
            : <><div className="bignum"><b>Not scanned</b><StatusBadge status="stopped" /></div><p className="muted">No security scanner is connected to this dashboard.</p></>}
        </Card>
        <Card title="Resource tagging compliance" demo={demo.resources}>
          {tagKnown ? <><div className="bignum"><b>{Math.round((tagged / resources.length) * 100)}%</b><span className="muted">{tagged} of {resources.length} tagged</span></div><Meter value={tagged} max={resources.length} tone="teal" /></> : <Empty>Tag data is not reported by the API.</Empty>}
        </Card>
        <Card title="IAM configuration" demo={demo.security}>
          {iam ? <ul className="rows"><li><div className="rows__main"><b>Users</b></div><span className="mono">{iam.users}</span></li><li><div className="rows__main"><b>Roles</b></div><span className="mono">{iam.roles}</span></li><li><div className="rows__main"><b>Users with MFA</b></div><span className="mono">{iam.mfaEnabled}/{iam.users}</span></li></ul> : <Empty>IAM data is not available.</Empty>}
        </Card>
      </div>
      <Card title="Security alerts" demo={demo.security}>
        {security.alerts?.length ? <ul className="rows">{security.alerts.map((a) => <li key={a.id}><div className="rows__main"><b>{a.message}</b></div><StatusBadge status={a.level} /></li>)}</ul> : <Empty>No alerts reported.</Empty>}
      </Card>
    </>
  );
}
