// DEMO DATA – used only when an API request fails. It documents the shape each endpoint should return.
const hrs = Array.from({ length: 12 }, (_, i) => `${String(i * 2).padStart(2, '0')}:00`);
const wave = (b, a, s) => Math.round(b + a * Math.sin(s));

export const DEMO = {
  // GET resources -> [{ id, name, type, region, environment, status, cost, tagged? }]
  resources: [
    ['api-gateway-01', 'EC2', 'us-east-1', 'Production', 'running', 142.4, true],
    ['web-asg-02', 'EC2', 'us-east-1', 'Production', 'running', 218.9, true],
    ['orders-db', 'RDS', 'us-east-1', 'Production', 'running', 389.5, true],
    ['analytics-warehouse', 'RDS', 'eu-west-1', 'Production', 'warning', 512.0, false],
    ['assets-bucket', 'S3', 'us-east-1', 'Production', 'running', 38.2, true],
    ['backup-archive', 'S3', 'eu-west-1', 'Production', 'running', 61.7, true],
    ['image-resizer', 'Lambda', 'us-west-2', 'Staging', 'running', 12.3, false],
    ['payments-worker', 'Lambda', 'us-east-1', 'Production', 'running', 27.8, true],
    ['staging-api', 'EC2', 'us-west-2', 'Staging', 'stopped', 64.1, false],
    ['staging-db', 'RDS', 'us-west-2', 'Staging', 'running', 131.6, true],
    ['dev-sandbox', 'EC2', 'ap-south-1', 'Development', 'stopped', 22.4, false],
    ['dev-queue', 'SQS', 'ap-south-1', 'Development', 'running', 4.9, false],
    ['cdn-distribution', 'CloudFront', 'global', 'Production', 'running', 96.3, true],
    ['eks-core', 'EKS', 'us-east-1', 'Production', 'running', 274.0, true],
  ].map(([name, type, region, environment, status, cost, tagged], i) => ({ id: i + 1, name, type, region, environment, status, cost, tagged })),

  // GET metrics -> { usage:[{t,cpu,memory,network}], services:[{name,uptime,status}], apis:[{name,status,latency}], alerts:[{id,level,message,time}] }
  metrics: {
    usage: hrs.map((t, i) => ({ t, cpu: wave(46, 18, i / 1.7), memory: wave(62, 9, i / 2.3 + 1), network: wave(38, 20, i / 1.3 + 2) })),
    services: [
      { name: 'Auth service', uptime: 99.99, status: 'operational' },
      { name: 'Billing service', uptime: 99.95, status: 'operational' },
      { name: 'Reporting service', uptime: 99.2, status: 'degraded' },
      { name: 'Notification service', uptime: 100, status: 'operational' },
    ],
    apis: [
      { name: 'GET /resources', status: 'healthy', latency: 82 },
      { name: 'GET /metrics', status: 'healthy', latency: 117 },
      { name: 'POST /deployments', status: 'degraded', latency: 460 },
      { name: 'GET /costs', status: 'healthy', latency: 95 },
    ],
    alerts: [
      { id: 1, level: 'warning', message: 'analytics-warehouse CPU above 80% for 15 minutes', time: '12m ago' },
      { id: 2, level: 'info', message: 'Deployment checkout-web v2.4.1 completed', time: '48m ago' },
      { id: 3, level: 'critical', message: 'POST /deployments p95 latency above threshold', time: '2h ago' },
    ],
  },

  // GET costs -> { monthly:[{month,cost}], byService:[{name,cost}], byEnvironment:[{name,cost}], budget }
  costs: {
    budget: 2500,
    monthly: [['Jul', 1710], ['Aug', 1820], ['Sep', 1905], ['Oct', 2010], ['Nov', 2145], ['Dec', 2196]].map(([month, cost]) => ({ month, cost })),
    byService: [{ name: 'EC2', cost: 447 }, { name: 'RDS', cost: 1033 }, { name: 'S3', cost: 100 }, { name: 'EKS', cost: 274 }, { name: 'Other', cost: 342 }],
    byEnvironment: [{ name: 'Production', cost: 1760 }, { name: 'Staging', cost: 208 }, { name: 'Development', cost: 228 }],
  },

  // GET deployments -> [{ id, app, environment, status, date, commit?, message? }]
  deployments: [
    ['checkout-web', 'Production', 'success', '2026-12-17 09:42', '9f3c1ab', 'Fix cart rounding'],
    ['orders-api', 'Production', 'success', '2026-12-16 17:05', 'b72e4d0', 'Add idempotency keys'],
    ['reports-service', 'Staging', 'failed', '2026-12-16 14:20', 'c01aa57', 'Upgrade pandas'],
    ['auth-service', 'Production', 'success', '2026-12-15 11:12', '4de98f2', 'Rotate signing keys'],
    ['image-resizer', 'Staging', 'in_progress', '2026-12-17 10:03', '7a6b2c9', 'Switch to arm64'],
    ['dev-portal', 'Development', 'success', '2026-12-14 16:48', null, null],
  ].map(([app, environment, status, date, commit, message], i) => ({ id: i + 1, app, environment, status, date, commit, message })),

  // GET security -> { connected:boolean, iam:{users,roles,mfaEnabled}, alerts:[{id,level,message}] }
  security: {
    connected: false,
    iam: { users: 14, roles: 22, mfaEnabled: 11 },
    alerts: [],
  },
};
