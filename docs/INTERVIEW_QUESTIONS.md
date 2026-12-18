# Interview questions

## Architecture
1. What is a three-tier architecture and why separate the tiers? (independent scaling, security boundaries, replaceable parts)
2. Why is RDS in a private subnet and the ALB in public subnets?
3. How does a request travel from the browser to the database in this project?
4. What does nginx do here besides serving static files? (reverse proxy for `/api`)
5. Why chain security groups instead of using CIDR ranges?

## Docker
6. Image vs container? Why a multi-stage build for the frontend?
7. What does `depends_on` with `condition: service_healthy` do, and why is it needed for MySQL?
8. How do containers find each other in Compose? (service-name DNS on the default network)
9. Why does the seed script run only once? (init directory only runs on an empty volume)

## AWS
10. Public vs private subnet: what makes a subnet public? (route to an internet gateway)
11. Security group vs NACL? (stateful instance-level vs stateless subnet-level)
12. Why no NAT gateway here, and what would break in a private app server because of that?
13. How would you make this highly available? (2+ instances in an Auto Scaling Group, Multi-AZ RDS)
14. How would you add HTTPS? (ACM certificate, ALB 443 listener, redirect 80 to 443)

## Terraform
15. What are state, plan and apply? Why protect state? (it can contain secrets)
16. Module vs resource? How did you make modules reusable? (variables and outputs)
17. What does `terraform destroy` do and when would you avoid it?
18. How do you manage secrets in Terraform? (sensitive variables, Secrets Manager, never commit tfvars)

## CI/CD (Jenkins and Git)
19. Walk through the Jenkinsfile stages. What triggers it? (GitHub webhook)
20. Why deploy only from `main`? Describe your branching strategy.
21. How would you roll back a bad deployment? (redeploy previous commit/tag)
22. How would you improve this pipeline? (build and push images to ECR, run integration tests, approval step)

## Monitoring
23. What does Prometheus do vs Grafana? (collect and store metrics vs visualise)
24. Which metrics do you track and why? (availability, request rate, latency, errors, CPU, memory: golden signals)
25. How would you alert on a failing backend? (alert rule on `up == 0` for 2 minutes)

## Troubleshooting scenarios
26. ALB returns 502. What do you check, in order? (target health, instance containers, SG rules, app logs)
27. The app cannot reach RDS. What do you check? (SG 3306 source, subnet group, endpoint, credentials)
28. Terraform plan shows unexpected destroy. What do you do? (read the diff, check changed variables, `terraform state`, do not apply)
