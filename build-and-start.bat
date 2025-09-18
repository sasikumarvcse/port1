@echo off
echo Building React App and Starting Server...
echo.

echo Step 1: Building React app...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed!
    pause
    exit /b 1
)

echo.
echo Step 2: Starting backend server...
cd backend
node server.js
