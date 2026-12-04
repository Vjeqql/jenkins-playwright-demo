pipeline {
    agent any

    options {
        timestamps()
        timeout(time: 15, unit: 'MINUTES')
    }

    stages {
        stage('Checkout') {
            steps {
                cleanWs()
                checkout scm
                sh 'git log -1 --pretty=format:"Коміт: %h%nАвтор: %an%nПовідомлення: %s"'
                sh 'ls -la'
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'node -v'
                sh 'npm ci'
                sh 'npx playwright install chromium'
            }
        }
        stage('Build app') {
           steps {
              dir('app') {
                 sh 'npm ci'
                 sh 'npm run build'
              }
           }
        }
        stage('Run tests') {
            steps {
                sh 'PLAYWRIGHT_HTML_OPEN=never npx playwright test --project=chromium'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**', allowEmptyArchive: true
        }
       success {
        archiveArtifacts artifacts: 'app/dist/**', allowEmptyArchive: true
         }
    }    
}