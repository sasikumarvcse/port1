#!/bin/bash
echo "Building React App and Starting Server..."
echo ""

echo "Step 1: Building React app..."
npm run build
if [ $? -ne 0 ]; then
    echo "Build failed!"
    exit 1
fi

echo ""
echo "Step 2: Starting backend server..."
cd backend
node server.js
