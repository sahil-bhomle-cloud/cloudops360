# Architecture

![Three-tier](screenshots/architecture-three-tier.png)
![AWS](screenshots/architecture-aws.png)

## Local (Docker Compose)
```mermaid
flowchart LR
  B[Browser] -->|:8080| F[frontend: nginx + React]
  F -->|/api| A[backend: Flask :5000]
  A --> D[(MySQL 8)]
  P[Prometheus] -.scrapes /metrics.-> A
  N[node-exporter] -.CPU/RAM.-> P
  G[Grafana] -.queries.-> P
```

## AWS (Terraform)
```mermaid
flowchart TB
  U[Internet] --> ALB[Application Load Balancer<br/>public subnets, SG: 80 from anywhere]
  subgraph VPC 10.0.0.0/16
    subgraph Public subnets AZ-a, AZ-b
      ALB --> EC2[EC2 app server<br/>Docker: nginx+React, Flask<br/>SG: 80 from ALB only, 22 from admin IP]
    end
    subgraph Private subnets AZ-a, AZ-b
      EC2 --> RDS[(RDS MySQL<br/>SG: 3306 from app SG only)]
    end
  end
```

## Request flow
1. Browser requests the ALB DNS name on port 80.
2. ALB forwards to the EC2 target (health check `GET /api/health`).
3. nginx serves the React build and proxies `/api/*` to Flask.
4. Flask queries MySQL and returns JSON; React draws charts and tables.
5. If an API call fails the UI shows labelled demo data for that section.

## Key decisions
- **EC2 in a public subnet, RDS private.** Avoids a NAT gateway (about $30/month). The app server is still protected by security groups: only the ALB can reach port 80.
- **Security groups reference each other** (ALB SG to app SG to DB SG) instead of IP ranges.
- **Compose on EC2** keeps the deployment simple; ECS/EKS would be the next step.
- **Secrets:** the DB password is a sensitive Terraform variable. It ends up in Terraform state and EC2 user data, so protect the state file; AWS Secrets Manager or SSM Parameter Store is the production answer.

## Known limits
Single EC2 instance (no auto scaling), HTTP only (add ACM certificate + HTTPS listener), sample data only, local Terraform state (use an S3 backend with locking for teams).
