@echo off
setlocal
title FeedbackFlow - Frontend (React + Vite)

echo ===================================================
echo         FeedbackFlow Frontend Launcher
echo ===================================================
echo.

set "FRONTEND_DIR=%~dp0frontend"

REM 1. Check if frontend directory exists
if not exist "%FRONTEND_DIR%" (
    echo [ERROR] Frontend directory not found: "%FRONTEND_DIR%"
    echo Please verify the project structure.
    echo.
    pause
    exit /b 1
)

REM 2. Check if package.json exists
if not exist "%FRONTEND_DIR%\package.json" (
    echo [ERROR] package.json not found in "%FRONTEND_DIR%".
    echo Cannot start React without package.json.
    echo.
    pause
    exit /b 1
)

REM 3. Check if Node.js is installed and in PATH
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] 'node' command was not found in your PATH.
    echo Node.js 18+ is required to run the FeedbackFlow frontend.
    echo Please install Node.js and ensure 'node' is added to your system PATH.
    echo.
    pause
    exit /b 1
)

REM 4. Check if npm is installed and in PATH
where npm >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] 'npm' command was not found in your PATH.
    echo npm is required to manage and run the React frontend.
    echo Please install Node.js/npm and ensure 'npm' is added to your system PATH.
    echo.
    pause
    exit /b 1
)

REM 5. Check if node_modules exists (Requirement 8: Do not auto-install dependencies)
if not exist "%FRONTEND_DIR%\node_modules" (
    echo [ERROR] 'node_modules' folder was not found in "%FRONTEND_DIR%".
    echo Dependencies must be installed before running the frontend.
    echo.
    echo To install dependencies, open a terminal and run:
    echo   cd /d "%FRONTEND_DIR%"
    echo   npm install
    echo.
    pause
    exit /b 1
)

REM 6. Check if Frontend is ALREADY running on port 5173 (Avoid duplicate instances)
netstat -ano | findstr ":5173 " | findstr "LISTENING" >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [INFO] Frontend is ALREADY running and listening on port 5173.
    echo [INFO] URL: http://localhost:5173/
    echo [INFO] To avoid launching duplicate instances, this launcher will not start a second process.
    echo.
    pause
    exit /b 0
)

REM Navigate to frontend folder
cd /d "%FRONTEND_DIR%"

echo [INFO] Environment check passed.
echo [INFO] Frontend directory: "%FRONTEND_DIR%"
echo [INFO] Starting Vite development server on port 5173...
echo.

call npm run dev

if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Frontend process terminated with error code %ERRORLEVEL%.
) else (
    echo.
    echo [INFO] Frontend process stopped cleanly.
)

pause
