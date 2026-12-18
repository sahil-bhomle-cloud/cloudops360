// Use a Multibranch Pipeline job so `branch 'main'` works. Credentials needed: ec2-ssh-key (SSH private key).
pipeline {
  agent any
  parameters {
    string(name: 'DEPLOY_HOST', defaultValue: '', description: 'EC2 public IP (terraform output ec2_public_ip)')
  }
  options { timestamps(); disableConcurrentBuilds() }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Backend tests') {
      steps {
        dir('backend') {
          sh 'python3 -m venv .venv && . .venv/bin/activate && pip install -q -r requirements.txt -r requirements-dev.txt && pytest -q'
        }
      }
    }
    stage('Frontend build') {
      steps { dir('frontend') { sh 'npm install --no-audit --no-fund && npm run build' } }
    }
    stage('Docker build') {
      steps { sh 'docker compose -f docker-compose.aws.yml build' }
    }
    stage('Deploy to EC2') {
      when { allOf { branch 'main'; expression { params.DEPLOY_HOST?.trim() } } }
      steps {
        sshagent(credentials: ['ec2-ssh-key']) {
          sh '''
            ssh -o StrictHostKeyChecking=accept-new ec2-user@${DEPLOY_HOST} \
              "cd /opt/cloudops360 && git pull origin main && docker compose -f docker-compose.aws.yml up -d --build"
            curl -fsS --retry 10 --retry-delay 6 http://${DEPLOY_HOST}/api/health
          '''
        }
      }
    }
  }
  post {
    always  { sh 'docker image prune -f || true' }
    success { echo 'Pipeline finished: build, test and deploy OK' }
    failure { echo 'Pipeline failed: check the stage logs above' }
  }
}
