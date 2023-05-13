#!/bin/bash -e

# Determine the branch
if [[ -z $TRAVIS_BRANCH ]]; then
  BRANCH=$(git branch --show-current)
else
  BRANCH="${TRAVIS_BRANCH}"
fi
printf "Branch: %s\n" $BRANCH

printf "Installing packages dependencies\n"
npm install

printf "Building react production\n"
npm run build

# printf "Building serverless application using sam build\n"
# sam build
VERSION=$(git rev-parse --short HEAD)

if [[ "${BRANCH}" == "develop" ]]; then
  DEPLOY=1
  ENV="dev"
  ROLE_ARN="${CORE_DEV_STS_ROLE_ARN}"
  S3_BUCKET="${CORE_DEV_CFN_BUCKET}"
  AWS_ACCOUNT_ID="${CORE_DEV_AWS_ACCOUNT_ID}"
  AWS_REGION="${AWS_DEFAULT_REGION}"
  printf "Deploying to [%s]\n" "${ENV}"
fi

if [[ "${BRANCH}" == "release/"* ]]; then
  DEPLOY=1
  ENV="stag"
  # Temporarily enable deployment of staging to production
  if [ "$DEPLOY_STAGING_TO_PROD_ACCOUNT" = true ]; then
    ROLE_ARN="${CORE_PROD_STS_ROLE_ARN}"
    S3_BUCKET="${CORE_PROD_CFN_BUCKET}"
    AWS_ACCOUNT_ID="${CORE_PROD_AWS_ACCOUNT_ID}"
    AWS_REGION="${AWS_DEFAULT_REGION}"
  else
    ROLE_ARN="${CORE_STAG_STS_ROLE_ARN}"
    S3_BUCKET="${CORE_STAG_CFN_BUCKET}"
    AWS_ACCOUNT_ID="${CORE_STAG_AWS_ACCOUNT_ID}"
    AWS_REGION="${AWS_DEFAULT_REGION}"
  fi
  printf "Deploying to [%s]\n" "${ENV}"
fi

if [[ "${BRANCH}" == "master" ]]; then
  DEPLOY=1
  ENV="prod"
  ROLE_ARN="${CORE_PROD_STS_ROLE_ARN}"
  S3_BUCKET="${CORE_PROD_CFN_BUCKET}"
  AWS_ACCOUNT_ID="${CORE_PROD_AWS_ACCOUNT_ID}"
  AWS_REGION="${AWS_DEFAULT_REGION}"
  printf "Deploying to [%s]\n" "${ENV}"
fi

if [ $DEPLOY ]; then

  # Assume a role in the account
  printf "Assuming role %s\n" "${ROLE_ARN}"
  CREDS=$(aws sts assume-role \
      --role-arn "${ROLE_ARN}" \
      --role-session-name "travis-sam-deploy-${ENV}" \
      --duration-seconds "3600")
  export AWS_ACCESS_KEY_ID=$(echo "${CREDS}" | jq .Credentials.AccessKeyId -r)
  export AWS_SECRET_ACCESS_KEY=$(echo "${CREDS}" | jq .Credentials.SecretAccessKey -r)
  export AWS_SESSION_TOKEN=$(echo "${CREDS}" | jq .Credentials.SessionToken -r)

  # If a parameter override file exists for this environment, use it.
  # Otherwise, just supply the environment name
  if [ -f "cfn_params/${ENV}.params" ]; then
    PARAMETERS=$(tr '\n' ' ' < cfn_params/stag.params)
  else
    PARAMETERS="EnvironmentParameter=${ENV} VersionParameter=${VERSION}"
  fi

  # Use SAM to deploy
  STACK_NAME=$(basename $(pwd))

  # Temporary: Change stack name when deploying staging to prod account
  if [[ "${ENV}" == "stag" && "${DEPLOY_STAGING_TO_PROD_ACCOUNT}" == "true" ]]; then
    STACK_NAME="${ENV}-${STACK_NAME}"
  fi

  printf "Packaging template of %s using cloudformation\n" "${STACK_NAME}"
  aws cloudformation package \
    --template-file ./template.yml \
    --s3-bucket "${S3_BUCKET}" \
    --output-template-file packaged-template.yml

  printf "Deploying the stack %s with parameters ${PARAMETERS}\n" "${STACK_NAME}"
  aws cloudformation deploy \
    --s3-bucket "${S3_BUCKET}" \
    --stack-name "${STACK_NAME}" \
    --capabilities CAPABILITY_NAMED_IAM \
    --template-file packaged-template.yml \
    --role-arn "arn:aws:iam::${AWS_ACCOUNT_ID}:role/px-service-cloudformation" \
    --parameter-overrides $PARAMETERS \
    --tags "Owner=Core Email=rahul.arbat@equinox.com IAC=https://github.com/equinox-platformx/brass-frontend"

  printf "Copying the build folder to s3 bucket"
  aws s3 cp build s3://brass-frontend-${AWS_ACCOUNT_ID}-${AWS_REGION}/${VERSION} --recursive

  printf "Querying for cloudfront distribution id"
  DISTRIBUTION_ID=$(aws cloudformation describe-stack-resources --stack-name ${STACK_NAME} --region us-east-1 --query "StackResources[?ResourceType == 'AWS::CloudFront::Distribution'].PhysicalResourceId | [0]" --output text)

  printf "Creating invalidation for distribution_id = %s \n" "${DISTRIBUTION_ID}"
  aws cloudfront create-invalidation --distribution-id ${DISTRIBUTION_ID} --paths "/*"

fi