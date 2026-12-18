import { useCallback, useEffect, useState } from 'react';
import { loadAll } from '../api/client';

export function useDashboardData() {
  const [state, setState] = useState({ data: null, demo: {}, loading: true, updatedAt: null });
  const refresh = useCallback(async () => {
    setState((s) => ({ ...s, loading: true }));
    const { data, demo } = await loadAll();
    setState({ data, demo, loading: false, updatedAt: new Date() });
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  return { ...state, refresh };
}

export function useNow(ms = 30000) {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), ms); return () => clearInterval(t); }, [ms]);
  return now;
}
