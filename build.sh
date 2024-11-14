# #!/bin/bash

echo "Updating environment variables from runtime..."
printenv > /usr/src/app/.env

# environment variables
echo "Environment variables after runtime injection:"
cat /usr/src/app/.env

# Re-run with new environment variables
echo "Rebuilding application with updated environment..."
npm run build

# Starting the application
echo "Starting the server..."
exec node -r /usr/lib/node_modules/elastic-apm-node/start ./dist/server.js