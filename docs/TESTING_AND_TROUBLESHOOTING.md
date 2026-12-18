# Final testing and troubleshooting (Phase 8)

## Test checklist
- [ ] `pytest` passes in `backend/`
- [ ] `docker compose up --build` starts db, backend, frontend with no restarts
- [ ] http://localhost:5000/api/health returns `{"status":"ok"}`
- [ ] All 8 sidebar pages load; Resources table search, filter and sort work
- [ ] Stopping the backend shows the demo-data banner; restarting it and clicking Refresh clears it
- [ ] `terraform plan` shows no errors; after `apply` the ALB URL loads the dashboard
- [ ] Target group shows the instance **healthy**
- [ ] Push to `main` triggers Jenkins and the deploy stage turns green
- [ ] Grafana dashboard shows data; Prometheus targets are UP

## Troubleshooting
| Symptom | Likely cause | Fix |
|---|---|---|
| Backend restarts, "Can't connect to MySQL" | DB not ready or wrong env | `docker compose logs db backend`; check `DB_*` values |
| Backend: `cryptography` / auth plugin error | Missing `cryptography` for MySQL 8 auth | It is in `requirements.txt`; rebuild with `--build` |
| Tables empty locally | Seed only runs on a fresh volume | `docker compose down -v && docker compose up --build` |
| UI shows "Demo data" banner | `/api/*` failed | Open `/api/resources` in the browser and read the error |
| ALB 502/503 | Target unhealthy or still booting | Wait 5 to 8 min; on EC2 run `docker compose -f docker-compose.aws.yml ps` and `logs` |
| Target group unhealthy but site works on EC2 | Health path fails because RDS unreachable | Check `db-sg` allows 3306 from `app-sg`, and `DB_HOST` in `/opt/cloudops360/.env` |
| EC2 bootstrap failed | user_data error | `sudo cat /var/log/cloud-init-output.log` |
| `terraform apply` "no valid credentials" | AWS CLI not configured | `aws configure`, then `aws sts get-caller-identity` |
| Jenkins deploy cannot SSH | SG or key | Allow Jenkins IP on 22; check credential ID `ec2-ssh-key` |
| Grafana panels empty | Prometheus target down | Status > Targets in Prometheus |

## Screenshots to add before submitting
Terraform apply output, AWS console (VPC, EC2, RDS, ALB healthy targets), the app on the ALB URL, Jenkins green pipeline, Grafana dashboard. Save them in `docs/screenshots/` and link them from the README.
