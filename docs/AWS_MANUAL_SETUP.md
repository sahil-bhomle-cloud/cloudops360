# Phase 4: building the AWS infrastructure by hand

Do this once in the console to understand each piece, then use Terraform to repeat it. Region example: `ap-south-1` (Mumbai).

## 1. VPC and subnets
1. VPC > Create VPC > "VPC and more": name `cloudops360`, CIDR `10.0.0.0/16`, 2 AZs, 2 public + 2 private subnets, NAT gateways **None**, VPC endpoints None.
2. This creates the internet gateway and route tables. Public route table has `0.0.0.0/0 -> igw`; private has no internet route.

## 2. Security groups (create in this order)
| SG | Inbound |
|---|---|
| `alb-sg` | HTTP 80 from `0.0.0.0/0` |
| `app-sg` | HTTP 80 from `alb-sg`; SSH 22 from **My IP** |
| `db-sg` | MySQL 3306 from `app-sg` |

## 3. RDS MySQL
RDS > Create database > MySQL 8.0 > Free tier / `db.t3.micro`, DB name `cloudops360`, master user `cloudops`, VPC above, new subnet group with the two **private** subnets, Public access **No**, SG `db-sg`.

## 4. EC2
Launch Amazon Linux 2023, `t3.small`, key pair, subnet = a **public** subnet, auto-assign public IP, SG `app-sg`. Then SSH in:
    sudo dnf install -y docker git mariadb105 && sudo systemctl enable --now docker
    sudo usermod -aG docker ec2-user   # re-login
    # install the compose plugin (see terraform/modules/compute/user_data.sh.tpl for the commands)
    git clone <your repo> /opt/cloudops360 && cd /opt/cloudops360
    mysql -h <rds-endpoint> -u cloudops -p cloudops360 < db/init.sql
    printf 'DB_HOST=<rds-endpoint>\nDB_USER=cloudops\nDB_PASSWORD=<pw>\nDB_NAME=cloudops360\n' > .env
    docker compose -f docker-compose.aws.yml up -d --build

## 5. Application Load Balancer
EC2 > Target groups > Create: instances, HTTP 80, same VPC, health check path `/api/health`, register the instance.
Load balancers > Create ALB: internet-facing, both **public** subnets, SG `alb-sg`, listener HTTP 80 forwarding to the target group.
Open the ALB DNS name once the target shows **healthy**.

## 6. Clean up
Delete in reverse order: ALB, target group, EC2, RDS, then VPC. Or build with Terraform and run `terraform destroy`.
