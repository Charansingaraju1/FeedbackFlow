@echo off
setlocal
title FeedbackFlow - Backend (Spring Boot)

echo ===================================================
echo         FeedbackFlow Backend Launcher
echo ===================================================
echo.

set "BACKEND_DIR=%~dp0backend"

REM 1. Check if backend directory exists
if not exist "%BACKEND_DIR%" (
    echo [ERROR] Backend directory not found: "%BACKEND_DIR%"
    echo Please verify the project structure.
    echo.
    pause
    exit /b 1
)

REM 2. Check if pom.xml exists
if not exist "%BACKEND_DIR%\pom.xml" (
    echo [ERROR] pom.xml not found in "%BACKEND_DIR%".
    echo Cannot start Spring Boot without Maven project definition.
    echo.
    pause
    exit /b 1
)

REM 3. Check if Java is installed and in PATH
where java >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] 'java' command was not found in your PATH.
    echo Java 21 is required to run the FeedbackFlow backend.
    echo Please install JDK 21 and ensure 'java' is added to your system PATH.
    echo.
    pause
    exit /b 1
)

REM 4. Check if Maven is installed and in PATH
where mvn >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] 'mvn' command was not found in your PATH.
    echo Apache Maven 3.9+ is required to build and run the backend.
    echo Please install Maven and ensure 'mvn' is added to your system PATH.
    echo.
    pause
    exit /b 1
)

REM 5. Check if Backend is ALREADY running on port 8080 (Avoid duplicate instances)
netstat -ano | findstr ":8080 " | findstr "LISTENING" >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [INFO] Backend is ALREADY running and listening on port 8080.
    echo [INFO] URL: http://localhost:8080/api/feedback
    echo [INFO] To avoid launching duplicate instances, this launcher will not start a second process.
    echo.
    pause
    exit /b 0
)

REM 6. Diagnostic: Check if MySQL is running on port 3306
netstat -ano | findstr ":3306 " | findstr "LISTENING" >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [WARNING] MySQL database does not appear to be listening on port 3306!
    echo Spring Boot connects to MySQL at: localhost:3306/student_feedback_db
    echo Please start your MySQL service (e.g., mysqld or Windows Services) before running.
    echo.
    echo If you want to attempt starting anyway, press any key to proceed...
    pause
) else (
    echo [INFO] MySQL port 3306 check: ACTIVE.
)

REM Navigate to backend folder
cd /d "%BACKEND_DIR%"

echo [INFO] Environment check passed.
echo [INFO] Backend directory: "%BACKEND_DIR%"
echo [INFO] Starting Spring Boot application on port 8080...
echo.

call mvn spring-boot:run

if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Backend process terminated with error code %ERRORLEVEL%.
) else (
    echo.
    echo [INFO] Backend process stopped cleanly.
)

pause
