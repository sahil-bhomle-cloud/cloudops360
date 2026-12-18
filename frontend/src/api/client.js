import { API_BASE, ENDPOINTS } from './endpoints';
import { DEMO } from '../data/demo';

async function get(path) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const res = await fetch(API_BASE + path, { headers: { Accept: 'application/json' }, signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally { clearTimeout(timer); }
}

// Accept either a bare payload or one wrapped under its own key ({ resources: [...] }).
const unwrap = (key, body) => (body && !Array.isArray(body) && body[key] !== undefined ? body[key] : body);

/** Loads every section independently; failed sections fall back to labelled demo data. */
export async function loadAll() {
  const keys = Object.keys(ENDPOINTS);
  const results = await Promise.allSettled(keys.map((k) => get(ENDPOINTS[k])));
  const data = {}, demo = {};
  keys.forEach((k, i) => {
    const ok = results[i].status === 'fulfilled';
    data[k] = ok ? unwrap(k, results[i].value) : DEMO[k];
    demo[k] = !ok;
  });
  return { data, demo };
}
