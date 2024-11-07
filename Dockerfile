FROM node:14.17.3

RUN npm install --prefix /usr/lib/ elastic-apm-node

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
ARG REACT_APP_MSAL_AUTH_AUTHORITY
ARG REACT_APP_MSAL_AUTH_CLIENT_ID
ARG REACT_APP_MSAL_AUTH_TENANT_ID
ARG REACT_APP_ELASTIC_LOG_SECRET
ARG REACT_APP_CRYPTO_SECRET

# ------------------
# Environment variables not defined below are set on the task definition in ECS by Terraform
# ------------------
ENV GIT_BRANCH=${GIT_BRANCH}
ENV GIT_COMMIT=${GIT_COMMIT}
ENV BUILD_DISPLAY_NAME=${BUILD_DISPLAY_NAME}
ENV REACT_APP_MSAL_AUTH_AUTHORITY==${REACT_APP_MSAL_AUTH_AUTHORITY}
ENV REACT_APP_MSAL_AUTH_CLIENT_ID=${REACT_APP_MSAL_AUTH_CLIENT_ID}
ENV REACT_APP_MSAL_AUTH_TENANT_ID=${REACT_APP_MSAL_AUTH_TENANT_ID}
ENV REACT_APP_ELASTIC_LOG_SECRET=${REACT_APP_ELASTIC_LOG_SECRET}
ENV REACT_APP_CRYPTO_SECRET=${REACT_APP_CRYPTO_SECRET}

RUN echo $GIT_BRANCH
RUN echo $REACT_APP_MSAL_AUTH_AUTHORITY
# ------------------
# Install app dependencies
# ------------------
COPY package.json package-lock.json /usr/src/app/
RUN npm install --no-optional
COPY . ./ 
RUN npm run build:${ENV}

EXPOSE 8080:8080

CMD ["node", "-r", "/usr/lib/node_modules/elastic-apm-node/start", "./dist/server.js"]