# Monitoring (Phase 7)

    docker compose --profile monitoring up -d --build

| Tool | URL | Purpose |
|---|---|---|
| Prometheus | http://localhost:9090 | Scrapes Flask `/metrics` and node-exporter every 15s |
| Grafana | http://localhost:3000 (admin / `GRAFANA_ADMIN_PASSWORD`) | Dashboard "CloudOps360 overview" is provisioned automatically |

Dashboard panels: backend up/down, 5xx errors, requests per second, p95 latency, host CPU %, host memory %.

Check targets at Prometheus > Status > Targets: both `cloudops-backend` and `node` should be **UP**.

Useful queries:
    up{job="cloudops-backend"}
    sum(rate(cloudops_http_requests_total[1m])) by (endpoint)
    100 - avg(rate(node_cpu_seconds_total{mode="idle"}[1m])) * 100

Alert ideas: backend down for 2 minutes, 5xx rate above 5%, memory above 85%.
On AWS, run the same profile on the EC2 instance (open 3000 only to your IP) or use CloudWatch for EC2/RDS metrics.
