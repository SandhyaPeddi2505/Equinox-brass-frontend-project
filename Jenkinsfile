#!groovy
@Library('eqx-shared-libraries')
String version

def featureEnv = env.BRANCH_NAME != 'master'
String clustername = "apps-prod-linux"
String Servicename = "brass-prod"
String artifactBucket = "JenkinsArtifacts"
String awsRegion = "us-east-1"
String appName = "brass-frontend"
String dockerFilePath = "."
String TASK_FAMILY = "BrassFrontend"
String newRelicUri = "https://s3.amazonaws.com/JenkinsArtifacts/newrelic/newrelic-netcore20-agent_8.8.83.0_amd64.deb"
String projectFile = "pom.xml"
String versionKey = "latest_version"
String terraformDir = "eqx_apps/brass-frontend"
String branchName = env.BRANCH_NAME
String env = env.BRANCH_NAME
String app_id = "https://api.newrelic.com/v2/applications/398458964/deployments.json"
String terraformPath = "eqx_apps/brass-frontend"

String ecrRepoUri = featureEnv ? "813561490937.dkr.ecr.${awsRegion}.amazonaws.com/brass-_frontend_${env}" : "813561490937.dkr.ecr.${awsRegion}.amazonaws.com/brass_frontend_master"

pipeline {
    agent none

    options {
        buildDiscarder(logRotator(numToKeepStr: '30'))
        disableConcurrentBuilds()
        timeout(time: 6, unit: 'HOURS')
        ansiColor('xterm')
    }

    stages {
        stage('Build version') {
            agent { label 'linux' }
            steps {
                script {
                    version = featureEnv ?
                            VersionNumber(versionNumberString:'${BUILD_YEAR}.${BUILD_MONTH}.${BUILD_DAY}.${BUILDS_TODAY}', skipFailedBuilds:false) :
                            VersionNumber(versionNumberString: '2.0.${BUILD_NUMBER, X}', skipFailedBuilds:false)
                    currentBuild.displayName = version
                    println "Pipeline Version='${version}'"


                }
            }
        }

        stage('Artifact Build') {
            when {
                anyOf { branch 'develop'; branch 'master'; branch 'release' }
            }
            agent { label 'linux-docker' }
            steps {
                checkout scm
                dir(dockerFilePath) {
                     sh("""
                        echo 'GIT_BRANCH=${GIT_BRANCH}' >> env_vars.txt
                        echo 'GIT_COMMIT=${GIT_COMMIT}' >> env_vars.txt
                        echo 'BUILD_DISPLAY_NAME=${BUILD_DISPLAY_NAME}' >> env_vars.txt
                        cat env_vars.txt                     
                        while IFS= read -r line; do
                            build_args+=" --build-arg \$line"
                        done < "env_vars.txt"
                        #echo \$build_args
                        docker build -t ${ecrRepoUri}:${version} \$build_args --no-cache=true .
                        eval \$(aws ecr get-login --no-include-email --region ${awsRegion})
                        docker push ${ecrRepoUri}:${version}
                        docker rmi ${ecrRepoUri}:${version}
                     """)
               }
            }
        }

        stage('Test Deploy') {
			 when {
            branch "develop"
			}
            agent { label 'linux-terraform' }
            steps {
                terraformAppDeploy(version, appName, "test", terraformDir, versionKey)
            }
        }

        // stage('Staging Deploy') {
		// 	 when {
        //     branch "release"
		// 	}
        //     agent { label 'linux-terraform' }
        //     steps {
        //         terraformAppDeploy(version, appName, "stag", terraformDir, versionKey)
        //     }
        // }

        // stage('Preprod Deploy') {
		// 	 when {
        //     branch "master"
		// 	}
        //     agent { label 'linux-terraform' }
        //     steps {
        //        terraformAppDeploy(version, appName, "preprod", terraformDir, versionKey)
        //     }
        // }

        // stage('Prod Approval'){
		// 	 when {
        //     branch "master"
		// 	}
        //     agent none
        //     steps{
        //         timeout(time: 1, unit: 'DAYS') {
        //             input('Deploy to Prod?')
        //         }
        //     }
        // }

        // stage('Prod Deploy') {
		// 	 when {
        //     branch "master"
		// 	}
        //     agent { label 'linux-terraform' }
        //     steps {
        //        terraformAppDeploy(version, appName, "prod", terraformDir, versionKey)
        //     }
        // }

		// stage('Deployment Verification') {
        //     when {
        //         branch "master"
        //     }
		// 	agent { label 'linux-terraform' }
		// 	steps {
		// 		dockerversion(clustername, Servicename, awsRegion)
		// 	}
		// }

    }
}
