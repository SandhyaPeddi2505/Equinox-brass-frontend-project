# Env Variables to declare in Travis:
# AWS_ACCESS_KEY_ID
# AWS_SECRET_ACCESS_KEY
# AWS_DEFAULT_REGION      - ie. us-east-1
# CLUSTER_NAME            - ECS Cluster name
# DEV_SERVICE_NAME        - ECS Service name for dev
# POC_SERVICE_NAME        - ECS Service name for poc
# STAGE_SERVICE_NAME      - ECS Service name for stage
# IMAGE_REPO_URL          - ECR Repository URL (ie. 285747054325.dkr.ecr.us-east-1.amazonaws.com/px/users)
# IMAGE_REPO_NAME         - ECR Repository name
# SSH_PRIVATE_KEY (wrapped in double quotes, no start/end line)
# PROD_SERVICE_NAME       - ECS Service name for prod
# PROD_CLUSTER_NAME       - ECS Cluster name for prod
# Uncomment below to enable deploy step

echo '[ Installing awscli ]'
pip install --user awscli

echo '[ Installing pyopenssl ]'
pip install --user pyopenssl

echo '[ Updating PATH ]'
export PATH=$PATH:$HOME/.local/bin

add-apt-repository ppa:eugenesan/ppa
apt-get update

echo '[ Installing JQ ]'
apt-get install jq -y

echo '[ Installing ecs-deploy ]'
curl https://raw.githubusercontent.com/silinternational/ecs-deploy/master/ecs-deploy | \
  sudo dd of=/usr/bin/ecs-deploy
sudo chmod +x /usr/bin/ecs-deploy

echo '[ Perform AWS Login ]'
eval $(aws ecr get-login --no-include-email --region $AWS_DEFAULT_REGION)

# set deployment params
case $TRAVIS_BRANCH in
  master)
    echo '[ Deploying to Production ]'
    IMAGE_TAG=production
    SERVICE=$PROD_SERVICE_NAME
    CLUSTER=$PROD_CLUSTER_NAME
    ;;
  develop)
    echo '[ Deploying to Develop ]'
    IMAGE_TAG=develop
    SERVICE=$DEV_SERVICE_NAME
    CLUSTER=$DEV_CLUSTER_NAME
    ;;
  poc)
    echo '[ Deploying to POC ]'
    IMAGE_TAG=poc
    SERVICE=$POC_SERVICE_NAME
    CLUSTER=$POC_CLUSTER_NAME
    ;;
  *)
    echo '[ Deploying to Staging ]'
    IMAGE_TAG=staging
    SERVICE=$STAGE_SERVICE_NAME
    CLUSTER=$STAGE_CLUSTER_NAME
    ;;
esac

# $IMAGE_TAG points to the latest image.
# $IMAGE_VERSION is unchanging. Format is YYYY-MM-DD-commithash where date is commit date.
IMAGE_VERSION="$(git show --date=short --format=%cd-%h -s $TRAVIS_COMMIT)"

# set image tag to relevant branch
echo '[ Building image with "'$IMAGE_TAG'" tag ]'

# build the docker image and push to an image repository
echo '[ Building Container with "'$IMAGE_TAG'" tag ]'
docker build -t SSH_PRIVATE_KEY=$SSH_PRIVATE_KEY -t $IMAGE_REPO_NAME .

echo '[ Tagging Container ]'
docker tag $IMAGE_REPO_NAME:latest $IMAGE_REPO_URL:$IMAGE_TAG
docker tag $IMAGE_REPO_NAME:latest $IMAGE_REPO_URL:$IMAGE_VERSION

echo '[ Pushing Container ]'
docker push $IMAGE_REPO_URL:$IMAGE_TAG
docker push $IMAGE_REPO_URL:$IMAGE_VERSION

echo '[ Triggering ECS Deployment: ' $SERVICE ']'
# update an AWS ECS service with the new image
ecs-deploy -v -t 900 -c $CLUSTER -n $SERVICE -i $IMAGE_REPO_URL:$IMAGE_VERSION
