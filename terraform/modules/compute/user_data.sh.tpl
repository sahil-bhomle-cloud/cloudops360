#!/bin/bash
# First-boot bootstrap: Docker, the app from GitHub, and the sample schema on RDS.
set -eux
dnf install -y docker git mariadb105
systemctl enable --now docker
mkdir -p /usr/local/lib/docker/cli-plugins
curl -fsSL https://github.com/docker/compose/releases/download/v2.29.7/docker-compose-linux-x86_64 -o /usr/local/lib/docker/cli-plugins/docker-compose
chmod +x /usr/local/lib/docker/cli-plugins/docker-compose
usermod -aG docker ec2-user

git clone --branch ${repo_branch} ${repo_url} /opt/cloudops360
chown -R ec2-user:ec2-user /opt/cloudops360
cd /opt/cloudops360
cat > .env <<ENV
DB_HOST=${db_host}
DB_USER=${db_user}
DB_PASSWORD=${db_password}
DB_NAME=${db_name}
ENV
chmod 600 .env

# Seed sample data once (skipped if the table already exists)
for i in $(seq 1 30); do mysql -h ${db_host} -u ${db_user} -p'${db_password}' -e "SELECT 1" ${db_name} && break; sleep 10; done
mysql -h ${db_host} -u ${db_user} -p'${db_password}' ${db_name} -e "SELECT 1 FROM resources LIMIT 1" 2>/dev/null \
  || mysql -h ${db_host} -u ${db_user} -p'${db_password}' ${db_name} < db/init.sql

docker compose -f docker-compose.aws.yml up -d --build
