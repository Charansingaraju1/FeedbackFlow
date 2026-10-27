@echo off
setlocal
title FeedbackFlow - All Services Launcher

echo ===================================================
echo            FeedbackFlow Master Launcher
echo ===================================================
echo.

set "PROJECT_DIR=%~dp0"
set "BACKEND_BAT=%PROJECT_DIR%start_backend.bat"
set "FRONTEND_BAT=%PROJECT_DIR%start_frontend.bat"

if not exist "%BACKEND_BAT%" (
    echo [ERROR] Backend launcher not found: "%BACKEND_BAT%"
    pause
    exit /b 1
)

if not exist "%FRONTEND_BAT%" (
    echo [ERROR] Frontend launcher not found: "%FRONTEND_BAT%"
    pause
    exit /b 1
)

REM Check MySQL Status
netstat -ano | findstr ":3306 " | findstr "LISTENING" >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [WARNING] MySQL database does not appear to be active on port 3306!
    echo Spring Boot requires MySQL to connect to 'student_feedback_db'.
    echo Please make sure your MySQL server is running before continuing.
    echo.
    echo Press any key to continue launching services...
    pause
) else (
    echo [INFO] Pre-flight: MySQL server is active on port 3306.
)

REM Launch Backend in its own window
echo [1/2] Launching Spring Boot Backend...
start "FeedbackFlow - Backend (Spring Boot)" cmd /k ""%BACKEND_BAT%""

REM Launch Frontend in its own window
echo [2/2] Launching React Frontend...
start "FeedbackFlow - Frontend (React + Vite)" cmd /k ""%FRONTEND_BAT%""

echo.
echo ===================================================
echo Both services have been launched in separate windows!
echo - Backend URL:  http://localhost:8080/api/feedback
echo - Frontend URL: http://localhost:5173/
echo.
echo Keep the service windows open to view runtime logs.
echo You may close this launcher window at any time.
echo ===================================================
echo.
pause
