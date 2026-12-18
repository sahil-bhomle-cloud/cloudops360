import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { useDashboardData } from './hooks/useDashboardData';
import Overview from './pages/Overview';
import Resources from './pages/Resources';
import Infrastructure from './pages/Infrastructure';
import Monitoring from './pages/Monitoring';
import Costs from './pages/Costs';
import Deployments from './pages/Deployments';
import Security from './pages/Security';
import Settings from './pages/Settings';

const PAGES = { overview: Overview, resources: Resources, infrastructure: Infrastructure, monitoring: Monitoring, costs: Costs, deployments: Deployments, security: Security, settings: Settings };

export default function App() {
  const [page, setPage] = useState('overview');
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState('');
  const { data, demo, loading, refresh, updatedAt } = useDashboardData();
  const Page = PAGES[page];
  const anyDemo = Object.values(demo).some(Boolean);

  const go = (id) => { setPage(id); window.scrollTo({ top: 0 }); };
  // Typing in global search jumps to the table that can use it.
  const onQuery = (v) => { setQuery(v); if (v && page !== 'resources') setPage('resources'); };

  return (
    <div className="app">
      <Sidebar page={page} onNavigate={go} open={menu} onClose={() => setMenu(false)} />
      <div className="main">
        <Header onMenu={() => setMenu(true)} onRefresh={refresh} loading={loading} query={query} onQuery={onQuery} alerts={data?.metrics.alerts.length || 0} />
        {anyDemo && <div className="banner">Some sections show <b>demo data</b> because the API could not be reached. Nothing here reflects live cloud metrics.</div>}
        <main className="content">
          {data ? <Page data={data} demo={demo} query={query} updatedAt={updatedAt} /> : <div className="loading">Loading dashboard…</div>}
        </main>
      </div>
    </div>
  );
}
