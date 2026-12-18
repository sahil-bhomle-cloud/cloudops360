#!/bin/bash
# Installs Jenkins + Docker + Node + Python on Ubuntu 22.04/24.04 (run as root: sudo bash install-jenkins.sh)
set -euxo pipefail
apt-get update
apt-get install -y fontconfig openjdk-17-jre curl git docker.io docker-compose-v2 python3-venv python3-pip nodejs npm
curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key -o /usr/share/keyrings/jenkins-keyring.asc
echo "deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" > /etc/apt/sources.list.d/jenkins.list
apt-get update && apt-get install -y jenkins
usermod -aG docker jenkins
systemctl enable --now docker jenkins
systemctl restart jenkins
echo "Jenkins: http://<server-ip>:8080  (open port 8080 in the security group)"
echo "Initial admin password: $(cat /var/lib/jenkins/secrets/initialAdminPassword)"
