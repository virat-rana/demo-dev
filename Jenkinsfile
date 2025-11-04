pipeline {
    agent any

    environment {
        IMAGE_NAME = "polling-app"
    }

    stages {
        stage('Checkout') {
            steps {
                echo "Checking out code..."
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    sh "docker build -t ${IMAGE_NAME}:${env.BRANCH_NAME} ./app"
                }
            }
        }

        stage('Deploy Based on Branch') {
            steps {
                script {
                    if (env.BRANCH_NAME == 'dev') {
                        echo "Deploying to DEV environment..."
                        sh """
                        echo "Applying manifests/dev/deployment.yaml"
                        docker stop polling-dev || true && docker rm polling-dev || true
                        docker run -d -p 3001:3000 --name polling-dev -e ENVIRONMENT=dev polling-app:dev
                        echo "Polling App deployed to TEST Cluster (dev branch)"
                        """
                    } else if (env.BRANCH_NAME == 'prod') {
                        echo "Deploying to PROD environment..."
                        sh """
                        echo "Applying manifests/prod/deployment.yaml"
                        docker stop polling-prod || true && docker rm polling-prod || true
                        docker run -d -p 3002:3000 --name polling-prod -e ENVIRONMENT=prod polling-app:prod
                        echo "Polling App deployed to PRODUCTION Cluster (prod branch)"
                        """
                    } else {
                        echo "Unknown branch. No deployment performed."
                    }
                }
            }
        }
    }

    post {
        success {
            echo "Deployment completed successfully for branch ${env.BRANCH_NAME}"
        }
        failure {
            echo "Pipeline failed!"
        }
    }
}
