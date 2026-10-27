# FeedbackFlow — Student Feedback Management System

A complete, full-stack Student Feedback Management System built with a **React + Vite** frontend, a **Java 21 Spring Boot 3** REST API backend, and a **MySQL 8** relational database.

FeedbackFlow empowers students to submit course reviews with whole-number star ratings (1 to 5), while educators and trainers can view all feedback, filter submissions by rating, and monitor overall student satisfaction through real-time aggregated metrics.

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Folder Structure](#folder-structure)
4. [Prerequisites](#prerequisites)
5. [MySQL Setup](#mysql-setup)
6. [Environment Variables](#environment-variables)
7. [Starting the Application (One-Click Launchers)](#starting-the-application-one-click-launchers)
8. [Manual Startup (PowerShell)](#manual-startup-powershell)
9. [REST API Documentation](#rest-api-documentation)
10. [Validation & Business Logic](#validation--business-logic)
11. [Automated Testing](#automated-testing)
12. [Production Deployment Guide](#production-deployment-guide)

---

## Project Overview

- **Real-Time Aggregation:** Overall average rating (out of 5.0) and total submissions count are computed directly at the database/service layer.
- **Strict Input Validation:** Rating must be a whole integer from 1 to 5. Blank fields, decimal ratings (e.g. `3.5`), out-of-range ratings (e.g. `0`, `6`), and negative numbers are strictly rejected with clean JSON error messages.
- **Independent Filtering:** Filtering reviews by 1 to 5 stars or "All Ratings" sends targeted database queries without altering the global satisfaction statistics.
- **Permanent Persistence:** Every submission is saved to MySQL table `feedbacks`. Data survives application restarts.
- **Vibe-Coded Modern SaaS Interface:** Built with clean light styling, Indigo/Violet accents, Inter typography, interactive star pickers, responsive cards, and zero complex external dependencies.

---

## Technology Stack

### Frontend
- **Framework:** React 18.3+
- **Build Tool:** Vite 5.4+
- **Language:** JavaScript (ES6+)
- **Styling:** Modern Vanilla CSS (custom design system, responsive grid/flexbox)
- **Data Fetching:** Native Fetch API

### Backend
- **Platform:** Java 21 LTS
- **Framework:** Spring Boot 3.3.4
- **Modules:** Spring Web, Spring Data JPA, Jakarta Bean Validation
- **JSON Processing:** Jackson (configured with `accept-float-as-int=false`)
- **Build Tool:** Apache Maven 3.9+

### Database
- **Engine:** MySQL 8.4+
- **Driver:** `com.mysql:mysql-connector-j`

---

## Folder Structure

```
D:\projects\FeedbackFlow\
├── README.md
├── .gitignore
├── start_all.bat
├── start_backend.bat
├── start_frontend.bat
├── backend/
│   ├── pom.xml
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/feedback/
│   │   │   │   ├── FeedbackApplication.java
│   │   │   │   ├── controller/
│   │   │   │   │   └── FeedbackController.java
│   │   │   │   ├── dto/
│   │   │   │   │   └── FeedbackRequest.java
│   │   │   │   ├── entity/
│   │   │   │   │   └── Feedback.java
│   │   │   │   ├── exception/
│   │   │   │   │   └── GlobalExceptionHandler.java
│   │   │   │   ├── repository/
│   │   │   │   │   └── FeedbackRepository.java
│   │   │   │   └── service/
│   │   │   │       └── FeedbackService.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   │       ├── java/com/example/feedback/
│   │       │   ├── FeedbackApplicationTests.java
│   │       │   ├── controller/FeedbackControllerTest.java
│   │       │   └── service/FeedbackServiceTest.java
│   │       └── resources/
│   │           └── application-test.properties
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    ├── .env.example
    └── src/
        ├── main.jsx
        ├── App.jsx
        └── index.css
```

---

## Prerequisites

Ensure the following tools are installed and present in your system `PATH`:
- **Java Development Kit (JDK):** Version 21 (`java -version`)
- **Apache Maven:** Version 3.9+ (`mvn -version`)
- **Node.js & npm:** Node 18+ and npm 9+ (`node -v`, `npm -v`)
- **MySQL Server:** Version 8.0+ or 8.4+ (`mysql --version`)

---

## MySQL Setup

1. Start your local MySQL server on port `3306`.
2. Connect to MySQL as `root` (or your configured user) and create the database if not present:

```sql
CREATE DATABASE IF NOT EXISTS student_feedback_db;
```

3. Spring Boot JPA automatically creates and updates the `feedbacks` table schema upon startup via `spring.jpa.hibernate.ddl-auto=update`.

Table schema reference:
```sql
CREATE TABLE IF NOT EXISTS feedbacks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(255) NOT NULL,
    course_name VARCHAR(255) NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    created_at DATETIME NOT NULL
);
```

---

## Environment Variables

### Backend (`application.properties`)
The backend is pre-configured with sensible local defaults, which can be overridden via environment variables:

| Variable | Default Value | Description |
|---|---|---|
| `SPRING_DATASOURCE_URL` | `jdbc:mysql://localhost:3306/student_feedback_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC&createDatabaseIfNotExist=true` | JDBC connection URL |
| `SPRING_DATASOURCE_USERNAME` | `root` | Database user |
| `SPRING_DATASOURCE_PASSWORD` | *(empty)* | Database password |
| `SERVER_PORT` | `8080` | HTTP port |

### Frontend (`.env` or environment)
| Variable | Default Value | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:8080/api/feedback` | Spring Boot REST endpoint URL |

---

## Starting the Application (One-Click Launchers)

The project includes pre-configured, robust Windows batch launchers in the root directory `D:\projects\FeedbackFlow`.

### 1. Start Entire Application: `start_all.bat`
Double-click `start_all.bat` to launch the whole stack at once.
- Opens **two separate Command Prompt windows**:
  1. **FeedbackFlow - Backend (Spring Boot):** Runs `mvn spring-boot:run` on port `8080`.
  2. **FeedbackFlow - Frontend (React + Vite):** Runs `npm run dev` on port `5173`.
- Both windows remain open so startup messages, server logs, and potential errors are fully visible.
- The two services start independently; failure in one service will never hide or terminate the other.

### 2. Start Services Individually
- **Backend only:** Double-click `start_backend.bat`.
  - Verifies `backend` folder and `pom.xml`.
  - Verifies `java` (JDK 21) and `mvn` availability in PATH.
  - Starts Spring Boot on port `8080`.
  - Displays any error and pauses before closing.
- **Frontend only:** Double-click `start_frontend.bat`.
  - Verifies `frontend` folder and `package.json`.
  - Verifies `node` and `npm` availability in PATH.
  - Verifies `node_modules` exists (if missing, guides you to run `npm install`).
  - Starts Vite dev server on port `5173`.
  - Displays any error and pauses before closing.

---

## Manual Startup (PowerShell)

If you prefer to run services manually via PowerShell:

### 1. Start MySQL Server (if not running as a Windows Service)
```powershell
& "C:\Program Files\MySQL\MySQL Server 8.4\bin\mysqld.exe" --datadir="C:\Users\chara\mysql-data" --console
```

### 2. Start Backend (Terminal 1)
```powershell
cd D:\projects\FeedbackFlow\backend
mvn spring-boot:run
```
Backend runs at `http://localhost:8080`.

### 3. Start Frontend (Terminal 2)
```powershell
cd D:\projects\FeedbackFlow\frontend
npm run dev
```
Frontend runs at `http://localhost:5173`. Open this URL in any browser.

---

## REST API Documentation

Base URL: `http://localhost:8080/api/feedback`

### 1. Submit Feedback
- **Method:** `POST /api/feedback`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "studentName": "Alex Rivera",
    "courseName": "Full-Stack Development",
    "rating": 5,
    "comment": "Outstanding explanations and great hands-on practical exercises."
  }
  ```
- **Response:** `201 Created`
  ```json
  {
    "id": 1,
    "studentName": "Alex Rivera",
    "courseName": "Full-Stack Development",
    "rating": 5,
    "comment": "Outstanding explanations and great hands-on practical exercises.",
    "createdAt": "2026-10-27T14:15:30.123"
  }
  ```

### 2. Retrieve All Feedback
- **Method:** `GET /api/feedback`
- **Description:** Returns all submissions ordered newest first.
- **Response:** `200 OK` (Array of feedback objects)

### 3. Filter Feedback by Rating
- **Method:** `GET /api/feedback?rating=5`
- **Parameters:** `rating` (Integer: 1 to 5)
- **Response:** `200 OK` (Array of matching feedback objects)

### 4. Overall Statistics
- **Method:** `GET /api/feedback/stats`
- **Response:** `200 OK`
  ```json
  {
    "totalFeedback": 3,
    "averageRating": 4.0
  }
  ```

### 5. Average Rating
- **Method:** `GET /api/feedback/average-rating`
- **Response:** `200 OK`
  ```json
  {
    "averageRating": 4.0
  }
  ```

---

## Validation & Business Logic

- **Rating Range:** Whole integers only: `1, 2, 3, 4, 5`.
- **Decimal Rejection:** Decimals such as `3.5` trigger `HttpMessageNotReadableException` via Jackson configuration (`spring.jackson.deserialization.accept-float-as-int=false`) and return HTTP 400 Bad Request with a clear validation message.
- **Required Fields:** `studentName`, `courseName`, and `comment` cannot be blank or whitespace-only.
- **Error Payloads:** Structured JSON format with timestamps, status codes, and user-friendly error messages (no internal stack traces exposed).

---

## Automated Testing

### Backend Tests
Execute unit and mock tests with Maven:
```powershell
cd D:\projects\FeedbackFlow\backend
mvn test
```
The test suite covers:
- Context loading (`FeedbackApplicationTests`)
- Service layer business logic & average calculation edge cases (`FeedbackServiceTest`)
- Controller validation, HTTP 201 creation, rating range constraints, and decimal rejection (`FeedbackControllerTest`)

### Frontend Build Verification
Verify React + Vite production build:
```powershell
cd D:\projects\FeedbackFlow\frontend
npm run build
```

---

## Production Deployment Guide

When ready to deploy publicly:

1. **Database:** Provision a managed MySQL instance (e.g., AWS RDS, Railway, PlanetScale, Aiven, or Supabase MySQL). Run the schema creation script and secure credentials.
2. **Backend (Spring Boot):**
   - Host on Render, Railway, AWS Elastic Beanstalk, or Azure App Service.
   - Configure environment variables:
     - `SPRING_DATASOURCE_URL=jdbc:mysql://<host>:<port>/<db>?useSSL=true`
     - `SPRING_DATASOURCE_USERNAME=<user>`
     - `SPRING_DATASOURCE_PASSWORD=<password>`
     - `SERVER_PORT=8080`
   - Set CORS allowed origins in `FeedbackController.java` to match your production frontend domain.
3. **Frontend (React/Vite):**
   - Host on Vercel, Netlify, or Cloudflare Pages.
   - Set build environment variable:
     - `VITE_API_BASE_URL=https://<your-backend-domain>/api/feedback`
   - Build command: `npm run dev`, Publish directory: `dist`.
