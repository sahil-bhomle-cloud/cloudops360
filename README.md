# CloudOps360

Cloud infrastructure and operations dashboard built as a **three-tier application** and deployed to AWS with Docker, Terraform and Jenkins.

| Tier | Tech |
|---|---|
| Presentation | React (Vite) + Recharts, served by nginx |
| Application | Python Flask REST API (gunicorn) |
| Data | MySQL 8 (Docker locally, Amazon RDS on AWS) |

![Overview](docs/screenshots/dashboard-01-overview.png)

Architecture: [three-tier (local)](docs/screenshots/architecture-three-tier.png) and [AWS](docs/screenshots/architecture-aws.png). More dashboard pages are in `docs/screenshots/`.

> Data shown is **sample data** from `db/init.sql`. Nothing is read from a real AWS account until you add collectors.

## Roadmap map

| Phase | Where in this repo |
|---|---|
| 1. Application (React, Flask, MySQL) | `frontend/`, `backend/`, `db/init.sql` |
| 2. Docker | `*/Dockerfile`, `docker-compose.yml`, `docker-compose.aws.yml` |
| 3. Git & GitHub | `.gitignore`, `docs/GIT_WORKFLOW.md` |
| 4. AWS manual setup | `docs/AWS_MANUAL_SETUP.md` |
| 5. Terraform | `terraform/` (modules: network, security, database, compute) |
| 6. Jenkins CI/CD | `Jenkinsfile`, `jenkins/install-jenkins.sh`, `docs/JENKINS.md` |
| 7. Monitoring | `monitoring/`, `docs/MONITORING.md` |
| 8. Final | `docs/ARCHITECTURE.md`, `docs/TESTING_AND_TROUBLESHOOTING.md`, `docs/INTERVIEW_QUESTIONS.md` |

## Quick start (local)
    cp .env.example .env
    docker compose up --build
    # app: http://localhost:8080   api: http://localhost:5000/api/health
    docker compose --profile monitoring up --build   # + Prometheus :9090, Grafana :3000

Backend tests: `cd backend && pip install -r requirements.txt -r requirements-dev.txt && pytest`

## Deploy to AWS
    cd terraform
    cp terraform.tfvars.example terraform.tfvars   # edit values
    terraform init && terraform plan && terraform apply
    terraform output app_url

Remember `terraform destroy` when finished: the ALB and RDS cost money while they exist.

## Repository layout
    frontend/    React app + Dockerfile + nginx.conf
    backend/     Flask API, tests, Dockerfile
    db/          MySQL schema + sample data
    terraform/   Infrastructure as code (reusable modules)
    monitoring/  Prometheus + Grafana provisioning and dashboard
    jenkins/     Jenkins install script (pipeline is the root Jenkinsfile)
    docs/        Architecture, runbooks, interview questions, screenshots
