import { Boxes, CloudCog, CreditCard, Gauge, LayoutDashboard, Rocket, Server, Settings, ShieldCheck, X } from 'lucide-react';

export const NAV = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'resources', label: 'Cloud Resources', icon: Boxes },
  { id: 'infrastructure', label: 'Infrastructure', icon: Server },
  { id: 'monitoring', label: 'Monitoring', icon: Gauge },
  { id: 'costs', label: 'Cost Analytics', icon: CreditCard },
  { id: 'deployments', label: 'Deployments', icon: Rocket },
  { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ page, onNavigate, open, onClose }) {
  return (
    <>
      <div className={`scrim ${open ? 'scrim--on' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
        <div className="brand">
          <span className="brand__mark"><CloudCog size={20} /></span>
          <span className="brand__name">CloudOps<b>360</b></span>
          <button className="icon-btn sidebar__close" onClick={onClose} aria-label="Close menu"><X size={18} /></button>
        </div>
        <nav aria-label="Main">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav ${page === id ? 'nav--on' : ''}`} onClick={() => { onNavigate(id); onClose(); }} aria-current={page === id ? 'page' : undefined}>
              <Icon size={18} />{label}
            </button>
          ))}
        </nav>
        <div className="sidebar__foot">CloudOps360 · v1.0</div>
      </aside>
    </>
  );
}
