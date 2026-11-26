ARG NODE_VERSION=24.12.0
FROM ubuntu:latest

# Use production node environment by default.
ENV NODE_ENV production
WORKDIR /usr/src/app
COPY . .

# Download system dependencies
RUN apt-get update && apt-get install nodejs npm build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev libnetfilter-queue-dev curl -y
# Download dependencies as a separate step to take advantage of Docker's caching.
# Leverage a cache mount to /root/.npm to speed up subsequent builds.
# Leverage a bind mounts to package.json and package-lock.json to avoid having to copy them into
# into this layer.
RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci

# Build
RUN npm run build

EXPOSE 80
CMD npm start