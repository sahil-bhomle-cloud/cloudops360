// Map each dashboard section to your Flask route. Edit these to match the existing API.
export const API_BASE = import.meta.env.VITE_API_URL || '/api';
export const ENDPOINTS = {
  resources: '/resources',
  metrics: '/metrics',
  costs: '/costs',
  deployments: '/deployments',
  security: '/security',
};
