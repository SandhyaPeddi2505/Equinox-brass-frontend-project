#!groovy
@Library('eqx-shared-libraries')

// All variables that will be used throughout stages needs to be pre-defined
String version
String appName
String owner
String accountId
String deployEnvironment
String awsRole
String stateFile
String ecrRepoUrl
String awsRegion

pipeline {
    agent none
    options {
        buildDiscarder(logRotator(numToKeepStr: '30'))
        disableConcurrentBuilds()
        timeout(time: 6, unit: 'HOURS')
        ansiColor('xterm')
    }
    stages {
        stage('Initialize') {
            agent { label 'linux-terraform' }
            when {
                beforeAgent true
                anyOf { branch 'develop'; branch 'main'; branch 'master'; branch 'release'; changeRequest() }
            }
            steps {
                script {
                    echo "Starting Initialize"

                    def packageVersion = sh(script: "jq -r '.version' package.json", returnStdout: true).trim()
                    if (env.CHANGE_ID != null) {
                        // This is a PR
                        version = VersionNumber(versionNumberString: 'pr${packageVersion}.${CHANGE_ID}.${BUILD_YEAR}.${BUILD_MONTH}.${BUILD_DAY}.${BUILDS_TODAY}', skipFailedBuilds:false)
                        deployEnvironment = environmentFromBranch(env.CHANGE_TARGET)
                    } else if (env.BRANCH_NAME != 'master' && env.BRANCH_NAME != 'main'){
                        // develop or release
                        version = VersionNumber(versionNumberString:'v${packageVersion}.${BUILD_YEAR}.${BUILD_MONTH}.${BUILD_DAY}.${BUILDS_TODAY}', skipFailedBuilds:false)
                        deployEnvironment = environmentFromBranch(env.BRANCH_NAME)
                    } else {
                        // main
                        version = VersionNumber(versionNumberString: 'v${packageVersion}.${BUILD_NUMBER, X}', skipFailedBuilds:false)
                        deployEnvironment = environmentFromBranch(env.BRANCH_NAME)
                    }
                    currentBuild.displayName = version
                    println "Pipeline Version='${version}'"
                    println "Deploy Enviornment is ${deployEnvironment} based on branch/pr"

                    // Determining the app name from the github repo, replace any dots or _ with -
                    appName = (((GIT_URL.tokenize('/')[-1]).replace(".git","")).replaceAll("[^a-zA-Z0-9]+","-"))

                    // Read configuration file
                    def config_file = readYaml file: './config.yml'
                    owner = checkConfigProperty(config_file,"owner")
                    checkConfigProperty(config_file,"company")
                    checkConfigProperty(config_file,"project_cost")
                    def awsAccount = checkConfigProperty(config_file,"aws_account")
                    def environment_config_file = readYaml file: "./infrastructure/${deployEnvironment}.yml"
                    // We need to define a region
                    awsRegion = checkConfigProperty(environment_config_file,"region")

                    // Generate default awsRole and Statefile
                    accountId = awsAccountId(awsAccount,deployEnvironment)
                    stateFile = "${owner}/${accountId}/${deployEnvironment}/${appName}/terraform.tfstate"
                    awsRole = "arn:aws:iam::${accountId}:role/px-service-automation"
                }
            }
        }
        stage('SonarQube Scan') {
            agent { label 'linux-jdk-21'}
            when {
                beforeAgent true
                anyOf { branch 'develop'; branch 'main'; branch 'master'; branch 'release'; changeRequest() }
            }
            steps {
                script {
                    if (env.CHANGE_TARGET != null) {
                        // PRs need to compare against the target branch
                        sonarScanNode(referenceBranch: env.CHANGE_TARGET)
                    } else if (env.BRANCH_NAME == 'main' || env.BRANCH_NAME == 'master') {
                        // Main and Master branches need to compare against the previous version
                        sonarScanNode(version: version)
                    } else {
                        sonarScanNode()
                    }
                }
            }
        }


        stage('ECR Creation') {
            agent { label 'linux-terraform' }
            when {
                beforeAgent true
                anyOf { branch 'develop'; branch 'main'; branch 'master'; branch 'release'; changeRequest() }
            }
            steps {
                // Create ECR Repository - ECR Must exist before we can push to ecr
                script {
                    // Create ECR Repository
                    generateJenkinsYaml("$stateFile","$appName","$awsRole")
                    echo "Calling terraformCreateECRV2 to create ECR"
                    ecrRepoUrl = terraformCreateECRV2(stateFile, deployEnvironment, awsRole, version)
                }
            }
        }
        stage('Docker Build') {
            agent { label 'linux-docker' }
            when {
                beforeAgent true
                anyOf { branch 'develop'; branch 'main'; branch 'master'; branch 'release'; changeRequest() }
            }
            environment {
                GITHUB_TOKEN = credentials('github-eqm-pat-secret-text')
                REACT_APP_MSAL_AUTH_CLIENT_ID = "${env.REACT_APP_MSAL_AUTH_CLIENT_ID}"
                REACT_APP_MSAL_AUTH_TENANT_ID = "${env.REACT_APP_MSAL_AUTH_TENANT_ID}"
                REACT_APP_ELASTIC_LOG_SECRET = "${env.REACT_APP_ELASTIC_LOG_SECRET}"
                REACT_APP_CRYPTO_SECRET_KEY = "${env.REACT_APP_CRYPTO_SECRET_KEY}"
            }
            steps {
                echo "Docker Build, ECR Push, etc..."
                script {
                    dockerBuildArgs = [
                        'GIT_BRANCH': deployEnvironment,
                        'ENV': deployEnvironment,
                        'REACT_APP_MSAL_AUTH_CLIENT_ID': env.REACT_APP_MSAL_AUTH_CLIENT_ID,
                        'REACT_APP_MSAL_AUTH_TENANT_ID': env.REACT_APP_MSAL_AUTH_TENANT_ID,
                        'REACT_APP_ELASTIC_LOG_SECRET': env.REACT_APP_ELASTIC_LOG_SECRET,
                        'REACT_APP_CRYPTO_SECRET_KEY': env.REACT_APP_CRYPTO_SECRET_KEY,
                    ]
                    buildSecrets = [
                        'GITHUB_TOKEN'
                    ]
                }
                dockerBuild(appName, deployEnvironment, version, ecrRepoUrl, awsRegion, dockerBuildArgs, buildSecrets)
            }
        }


        stage('PR Testing') {
            agent { label 'linux-terraform' }
            when {
                beforeAgent true
                changeRequest()
            }
            steps {
                echo "Terraform plan & Optional Apply on Terraform PRs"
                script {
                    // Run a terraform plan of the environment
                    echo "Calling terraformPlanV2 to run a terraform plan"
                    generateJenkinsYaml("$stateFile","$appName","$awsRole")
                    terraformPlanV2(stateFile, deployEnvironment, awsRole, version)
                    // Option to deploy PR with timeout
                    terraformPRDeployV2(stateFile, "develop", accountId ,awsRole, version)
                    terraformPRDeployV2(stateFile, "staging", accountId, awsRole, version)
                }
            }
        }

        stage('Develop Deploy') {
            agent { label 'linux-terraform' }
            when {
                beforeAgent true
                branch 'develop'
            }
            steps {
                script {
                    echo "Calling terraformDeployV2 to deploy application"
                    generateJenkinsYaml("$stateFile","$appName","$awsRole")
                    terraformDeployV2(stateFile, deployEnvironment, awsRole, version)
                }
            }
        }

        stage('Staging Deploy') {
            agent { label 'linux-terraform' }
            when {
                beforeAgent true
                branch 'release'
            }
            steps {
                script {
                    echo "Calling terraformDeployV2 to deploy application"
                    generateJenkinsYaml("$stateFile","$appName","$awsRole")
                    terraformDeployV2(stateFile, deployEnvironment, awsRole, version)
                }
            }
        }

        stage('Approve Production') {
            agent none
            when {
                beforeAgent true
                anyOf { branch 'main'; branch 'master' }
            }
            steps {
                timeout(time: 1, unit: 'DAYS') {
                    input('Deploy to Production?')
                }
            }
        }

        stage('Production Deploy') {
            agent { label 'linux-terraform' }
            when {
                beforeAgent true
                anyOf { branch 'main'; branch 'master' }
            }
            steps {
                script {
                    echo "Calling terraformDeployV2 to deploy application"
                    generateJenkinsYaml("$stateFile","$appName","$awsRole")
                    terraformDeployV2(stateFile, deployEnvironment, awsRole, version)
                }
            }
        }

        stage('Github Tag') {
            agent { label 'linux' }
            when {
                beforeAgent true
                anyOf { branch 'main'; branch 'master' }
            }
            steps {
                script {
                    githubPush(version)
                }
           }
        }
    }
}
