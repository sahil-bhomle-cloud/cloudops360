# Terraform (Phase 5)

Reusable modules wired from the root `main.tf`:

| Module | Creates | Outputs |
|---|---|---|
| `network` | VPC, IGW, public/private subnets, route tables | vpc_id, subnet ids |
| `security` | ALB, app and DB security groups (chained) | sg ids |
| `database` | RDS MySQL 8 + subnet group in private subnets | address, port |
| `compute` | EC2 (bootstraps Docker + app), ALB, target group, listener | alb_dns_name, instance IP |

## Use
    aws configure                                   # credentials with EC2/RDS/VPC/ELB permissions
    cp terraform.tfvars.example terraform.tfvars    # edit
    terraform init
    terraform fmt -recursive && terraform validate
    terraform plan -out tfplan
    terraform apply tfplan
    terraform output app_url
    terraform destroy                               # when finished

First boot takes about 5 to 8 minutes (RDS creation, Docker image builds). The ALB target turns healthy after that.

## Notes
- Requires the repo at `repo_url` to be reachable over HTTPS from EC2 (public repo, or add a deploy token).
- State is local by default. For teams add an S3 backend with DynamoDB locking.
- Reuse modules for another environment by calling them again with different `name` and CIDRs.
- Billing: ALB, RDS and EC2 are not all free-tier. Destroy after demos.
- These files were checked for syntax only; run `terraform validate` and `plan` in your own environment before `apply`.
