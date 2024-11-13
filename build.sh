#!/bin/bash

echo "Writing environment variables to build.env..."
curl http://localhost:8080/env || { echo "Failed to write .env"; exit 1; }

echo "Starting Webpack build..."
npm run build-with-env || { echo "Webpack build failed"; exit 1; }

echo "Build complete!"