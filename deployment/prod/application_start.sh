#!/bin/bash

# Load nvm and set the Node.js version
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"

# Use Node.js 18.2.0
nvm use 18.2.0

# Confirm Node.js and npm versions
node -v
npm -v

# Navigate to the project directory
APP_DIR="/home/ubuntu/application-dev/bit-bucket/mylapay-sandbox"
cd "$APP_DIR" || exit 1

# Set correct permissions
sudo chown -R ubuntu:ubuntu "$APP_DIR"

# Install dependencies
echo "Installing dependencies..."
npm install

# Build application
echo "Building application..."
npx start build
echo "Build complete."

# Start or restart with pm2
echo "Starting server with pm2..."
if pm2 list | grep -q "mylapay-sandboxUI"; then
    pm2 restart mylapay-sandboxUI
else
    pm2 start npm --name mylapay-sandboxUI -- run npx next start -p 15002
fi

echo "✅ PROD: Application build and server start completed!"
 