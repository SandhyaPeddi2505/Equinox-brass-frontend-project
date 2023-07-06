#!/bin/bash -e

printf "Building ECS application using docker\n"

DOCKERFILE="${DOCKERFILE:-./Dockerfile}"
IMAGE_REPO_NAME=$(basename $(pwd))
BASENAME=$(basename $(pwd))
STACK_NAME=$(basename $(pwd))

TAGS="Owner=${TEAM} Email=${EMAIL} IAC=https://github.com/equinox-platformx/${STACK_NAME}"

progress_bar() {
  # Usage: progress_bar cmd1 arg1 arg2 arg3 ...
  # To prevent travis-ci from killing the build, this prints dots in background
  # while executing "cmd arg1 arg2 arg3 ..."
  enable_echo="false"
  if [[ "$-" == *"x"* ]]
  then
    # Echoing command was set. Turn it off so that dots are printed without verbose echo
    set +x
    echo "Temporarily turning off command echo"
    enable_echo="true"
  fi

  # Print dots in background.
  while true; do printf .; sleep 3; done & pid_to_kill="$!"
  # This trap is to kill dot printing in case "set -e" and command errors out.
  trap 'echo "Killing progress_bar that did not get killed"; kill "$pid_to_kill"' EXIT

  # Echo the command because command echoing is turned off. And, execute the command
  echo "$@"
  "$@"

  # Command didn't error out, kill dot printing process and unset trap EXIT.
  kill "$pid_to_kill" && trap '' EXIT
  echo "done"

  if [[ "$enable_echo" == "true" ]]
  then
    echo "Turning on command echo"
    set -x
  fi
}

# Check if value exists in array, returns y for yes
function contains() {
    local n=$#
    local value=${!n}
    for ((i=1;i < $#;i++)) {
        if [ "${!i}" == "${value}" ]; then
            echo "y"
            return 0
        fi
    }
    echo "n"
    return 1
}


if [ -z "${IMAGE_REPO_NAME}" ]; then
  IMAGE_REPO_NAME="${STACK_NAME:5}"
fi

if [[ "${TRAVIS_BRANCH}" == "develop" ]]; then
  DEPLOY=1
  # Set any additional varaibles that need to be set to build the develop environment
  ENV="develop"
fi

if [[ "${TRAVIS_BRANCH}" == "release" || "${TRAVIS_BRANCH}" == "release/*" || "${TRAVIS_BRANCH}" == "staging-account" || "${TRAVIS_BRANCH}" == "staging" ]]; then
  DEPLOY=1
  # Set any additional varaibles that need to be set to build the staging environment
  ENV="staging"
fi

if [[ "${TRAVIS_BRANCH}" == "master" || "${TRAVIS_BRANCH}" == "production" ]]; then
  DEPLOY=1
  # Set any additional varaibles that need to be set to build the staging environment
  ENV="production"
fi

# ${IMAGE_VERSION} is unchanging. Format is YYYY-MM-DD-commithash where date is commit date.
IMAGE_VERSION=$(git show --date=short --no-patch --format="%cd-%h")

# set image tag to relevant branch
echo "[ Building image with '${IMAGE_VERSION}' tag ]"

# build the docker image and push to an image repository
echo "[ Building Container with '${IMAGE_REPO_NAME}' tag ]"
# Any build steps require for java should be add here & update the docker build command as reuiqred
docker build ${DOCKER_BUILD_ARGS} --build-arg "SSH_PRIVATE_KEY_BASE64=${SSH_PRIVATE_KEY_BASE64}" --build-arg "ENV=${ENV}" -f "$DOCKERFILE" -t "${IMAGE_REPO_NAME}" .

# Do not deploy pull requests if var is set and not false
if [ -n "${TRAVIS_PULL_REQUEST}" ] && [ "${TRAVIS_PULL_REQUEST}" != "false" ]; then
  echo "[ Skipping deployment of pull request ]"
  exit 0
fi

if [ $DEPLOY ]; then

  # Capture default credentials
  TRAVIS_AWS_ACCESS_KEY_ID="${AWS_ACCESS_KEY_ID}"
  TRAVIS_AWS_SECRET_ACCESS_KEY="${AWS_SECRET_ACCESS_KEY}"

  # By default, deploy API Gateway as well. Some projects may set this to "false" to not add API Gateway route.
  DEPLOY_API_GATEWAY="${DEPLOY_API_GATEWAY:-false}"

  case "$ENV" in
    "develop")
      ROLE_ARN="${DEV_STS_ROLE_ARN}"
      S3_BUCKET="${DEV_CFN_BUCKET}"
      AWS_ACCOUNT_ID="${DEV_AWS_ACCOUNT_ID}"
      ;;
    "staging")
      ROLE_ARN="${STAG_STS_ROLE_ARN}"
      S3_BUCKET="${STAG_CFN_BUCKET}"
      AWS_ACCOUNT_ID="${STAG_AWS_ACCOUNT_ID}"
      ;;
    "production")
      ROLE_ARN="${PROD_STS_ROLE_ARN}"
      S3_BUCKET="${PROD_CFN_BUCKET}"
      AWS_ACCOUNT_ID="${PROD_AWS_ACCOUNT_ID}"

      ;;
    *)
      echo "ENV isn't specified. Expecting the following environment variables to be set: ROLE_ARN, S3_BUCKET, AWS_ACCOUNT_ID"
      ;;
  esac
  echo "Deploying to the following: ROLE_ARN=$ROLE_ARN S3_BUCKET=$S3_BUCKET AWS_ACCOUNT_ID=$AWS_ACCOUNT_ID"

  # Assume a role to deploy account
  printf "Assuming role %s\n" "${ROLE_ARN}"
  AWS_ACCESS_KEY_ID="${TRAVIS_AWS_ACCESS_KEY_ID}"
  AWS_SECRET_ACCESS_KEY="${TRAVIS_AWS_SECRET_ACCESS_KEY}"
  unset AWS_SESSION_TOKEN
  CREDS=$(aws sts assume-role \
      --role-arn "${ROLE_ARN}" \
      --role-session-name "travis-ecs-deploy-${ENV}" \
      --duration-seconds "3600")
  export AWS_ACCESS_KEY_ID=$(echo "${CREDS}" | jq .Credentials.AccessKeyId -r)
  export AWS_SECRET_ACCESS_KEY=$(echo "${CREDS}" | jq .Credentials.SecretAccessKey -r)
  export AWS_SESSION_TOKEN=$(echo "${CREDS}" | jq .Credentials.SessionToken -r)

  # Update ECR Repository
  aws cloudformation deploy \
    --stack-name "${IMAGE_REPO_NAME}-ecr" \
    --template-file "ecr_repo.yml" \
    --role-arn "arn:aws:iam::${AWS_ACCOUNT_ID}:role/px-service-cloudformation" \
    --no-fail-on-empty-changeset \
    --parameter-overrides \
      "ServiceName=${IMAGE_REPO_NAME}" \
    --tags $TAGS

  IMAGE_REPO_HOST="${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_DEFAULT_REGION}.amazonaws.com"
  IMAGE_REPO_URL="${IMAGE_REPO_HOST}/${IMAGE_REPO_NAME}"

  echo '[ Tagging Container ]'
  docker tag "${IMAGE_REPO_NAME}:latest" "${IMAGE_REPO_URL}:${IMAGE_VERSION}"
  docker tag "${IMAGE_REPO_NAME}:latest" "${IMAGE_REPO_URL}:latest"

  echo '[ Pushing Container to ECR ]'
  aws ecr get-login-password --region "${AWS_DEFAULT_REGION}" | \
    docker login \
      --username AWS \
      --password-stdin "${IMAGE_REPO_HOST}"
  docker push "${IMAGE_REPO_URL}:${IMAGE_VERSION}"
  docker push "${IMAGE_REPO_URL}:latest"


  printf "[ Deploying stack %s using SAM ]\n" "${STACK_NAME}"

  # Only attempt to deploy if template.yml exists
  if [ -f "template.yml" ]; then
    progress_bar aws cloudformation deploy \
      --s3-bucket "${S3_BUCKET}" \
      --stack-name "${STACK_NAME}" \
      --capabilities CAPABILITY_NAMED_IAM \
      --template-file template.yml \
      --no-fail-on-empty-changeset \
      --role-arn "arn:aws:iam::${AWS_ACCOUNT_ID}:role/px-service-cloudformation" \
      --parameter-overrides \
        "EnvironmentParameter=${ENV}" \
        "ContainerImageParameter=${IMAGE_REPO_URL}:${IMAGE_VERSION}" \
      --tags $TAGS
  fi
fi
