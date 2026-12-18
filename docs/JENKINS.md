# Jenkins CI/CD (Phase 6)

## Install
Use a separate Ubuntu server (t3.medium recommended) and open port 8080 to your IP only.

    sudo bash jenkins/install-jenkins.sh

Open `http://<server>:8080`, enter the printed admin password, install suggested plugins, also install **SSH Agent** and **Pipeline**.

## Connect GitHub
1. Jenkins > New Item > **Multibranch Pipeline** > Branch Source: GitHub, repo URL (add a credential if private).
2. GitHub repo > Settings > Webhooks > `http://<jenkins>:8080/github-webhook/`, event: push.
3. Jenkins > Credentials > add **SSH Username with private key**, ID `ec2-ssh-key`, username `ec2-user`, key = your EC2 `.pem`.

## Pipeline (`Jenkinsfile`)
| Stage | What it does |
|---|---|
| Checkout | Pulls the branch |
| Backend tests | venv, install, `pytest` |
| Frontend build | `npm install && npm run build` |
| Docker build | `docker compose -f docker-compose.aws.yml build` |
| Deploy to EC2 | main branch only: SSH, `git pull`, `compose up -d --build`, then curls `/api/health` |

Run with the parameter `DEPLOY_HOST` = `terraform output ec2_public_ip`. The EC2 security group must allow SSH from the Jenkins server's IP (add a rule or widen `admin_cidr`).

## Troubleshooting
- `docker: permission denied`: `sudo usermod -aG docker jenkins && sudo systemctl restart jenkins`.
- Deploy stage skipped: the branch is not `main` or `DEPLOY_HOST` is empty.
- SSH timeout: security group does not allow the Jenkins IP on port 22.
