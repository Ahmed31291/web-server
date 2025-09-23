
pipeline {
    agent any

    stages {

        stage('Build Docker Images') {
            steps {
                script {
                    // Get all directories in the workspace
                    def dirs = sh(script: "find . -type f -name 'Dockerfile' -exec dirname {} \\;", returnStdout: true).trim().split('\n')

                    for (dir in dirs) {
                        echo "Building Docker image in directory: ${dir}"

                        if (dir == "./instana"){
                            echo "instana"
                        }
                        else { 
                        echo "else"
                        
                        }




                    }
                }
            }
        }
    }
}

