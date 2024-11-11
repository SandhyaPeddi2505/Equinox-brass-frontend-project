FROM node:14.17.3

# Install AWS CLI if not already installed
RUN apt-get update && apt-get install -y awscli

RUN npm install --prefix /usr/lib/ elastic-apm-node

# Fetch the secrets before running the build process
RUN export REACT_APP_CRYPTO_SECRET=$(aws secretsmanager get-secret-value --secret-id crypto_secret_key --query 'SecretString' --output text) && \
    export REACT_APP_MSAL_AUTH_TENANT_ID=$(aws secretsmanager get-secret-value --secret-id masl_auth_tenant_id --query 'SecretString' --output text) && \
		export REACT_APP_MSAL_AUTH_CLIENT_ID=$(aws secretsmanager get-secret-value --secret-id msal_auth_client_id --query 'SecretString' --output text)

# ------------------
# Create app directory
# ------------------
RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app

# ------------------
# ENV Vars
# ------------------
ENV HOST 0.0.0.0
ENV PORT 8080
ENV DOMAIN brass

# ------------------
# Environment variables from the Jenkins environment used as build argument
# ------------------
ARG GIT_BRANCH
ARG GIT_COMMIT
ARG BUILD_DISPLAY_NAME
ARG ENV
ARG ENV_VARIABLES
ARG ENV_KEYS

# ------------------
# Environment variables not defined below are set on the task definition in ECS by Terraform
# ------------------
ENV GIT_BRANCH=${GIT_BRANCH}
ENV GIT_COMMIT=${GIT_COMMIT}
ENV BUILD_DISPLAY_NAME=${BUILD_DISPLAY_NAME}
ENV ENV_VARIABLES=${ENV_VARIABLES}
ENV ENV_KEYS=${ENV_KEYS}

RUN echo "REACT_APP_CRYPTO_SECRET: $REACT_APP_CRYPTO_SECRET" && echo "REACT_APP_MSAL_AUTH_TENANT_ID: $REACT_APP_MSAL_AUTH_TENANT_ID" && echo "REACT_APP_MSAL_AUTH_CLIENT_ID: $REACT_APP_MSAL_AUTH_CLIENT_ID"

# ------------------
# Install app dependencies
# ------------------
COPY package.json package-lock.json /usr/src/app/
RUN npm install --no-optional
COPY . ./ 
RUN npm run build:${ENV}

EXPOSE 8080:8080

CMD ["node", "-r", "/usr/lib/node_modules/elastic-apm-node/start", "./dist/server.js"]