import { Bell, Menu, RefreshCw, Search } from 'lucide-react';
import { useNow } from '../hooks/useDashboardData';

export default function Header({ onMenu, onRefresh, loading, query, onQuery, alerts }) {
  const now = useNow();
  return (
    <header className="header">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu"><Menu size={20} /></button>
      <div className="header__welcome">
        <h2>Welcome back, Admin</h2>
        <p>{now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} · {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
      </div>
      <label className="search">
        <Search size={16} />
        <input placeholder="Search resources, apps, regions…" value={query} onChange={(e) => onQuery(e.target.value)} aria-label="Global search" />
      </label>
      <button className="icon-btn bell" aria-label={`${alerts} alerts`}><Bell size={18} />{alerts > 0 && <b>{alerts}</b>}</button>
      <button className="btn" onClick={onRefresh} disabled={loading}><RefreshCw size={15} className={loading ? 'spin' : ''} />Refresh</button>
      <span className="avatar" title="Admin">A</span>
    </header>
  );
}
