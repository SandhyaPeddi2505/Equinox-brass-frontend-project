# FROM node:14.17.3

# RUN npm install --prefix /user/lib/ elastic-apm-node

# # ------------------
# # Create app directory
# # ------------------
# RUN mkdir -p /user/src/app
# WORKDIR /user/src/app

# # ------------------
# # ENV Vars
# # ------------------
# ENV HOST 0.0.0.0
# ENV PORT 8080
# ENV DOMAIN brass

# # ------------------
# # Environment variables from the Jenkins environment used as build argument
# # ------------------
# ARG GIT_BRANCH
# ARG GIT_COMMIT
# ARG BUILD_DISPLAY_NAME

# # ------------------
# # Environment variables not defined below are set on the task definition in ECS by Terraform
# # ------------------
# ENV GIT_BRANCH=${GIT_BRANCH}
# ENV GIT_COMMIT=${GIT_COMMIT}
# ENV BUILD_DISPLAY_NAME=${BUILD_DISPLAY_NAME}

# # ------------------
# # Install app dependencies
# # ------------------
# COPY package.json package-lock.json /user/src/app/
# RUN npm install --no-optional
# COPY . ./ 
# RUN npm run build

# EXPOSE 8080:8080

FROM node:16.19-alpine as builder

# Set env variable
ARG NODE_ENV=development
ARG CI_USER_TOKEN
ENV NODE_ENV=${NODE_ENV}

# Working directory
WORKDIR /usr/src/app

RUN apk --no-cache --virtual build-dependencies add \
    python3 \
    make \
    g++ \
    && npm config set unsafe-perm true

# Install dependencies
COPY package*.json ./
COPY api ./api
COPY lib ./lib

RUN npm install \
    && npm prune --production
RUN rm .npmrc
# Workdir has all necessary files and ready to be copied over.

FROM node:16.19-alpine as app
WORKDIR /usr/src/app
RUN apk add --no-cache tini
COPY --from=builder /usr/src/app ./
ENTRYPOINT [ "tini", "--" ]
# CMD [ "npm", "run", "start:prod" ]
RUN npm run build

CMD ["node", "./dist/server.js"]