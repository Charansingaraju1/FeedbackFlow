# FeedbackFlow — Anurag University Edition
### Student Course & Faculty Feedback Management System
**Institution:** Anurag University, Hyderabad, Telangana, India  
**Repository:** [https://github.com/Charansingaraju1/FeedbackFlow](https://github.com/Charansingaraju1/FeedbackFlow)  
**Branch:** `main`

> *"FeedbackFlow helps students share their course and learning experiences so feedback can support continuous academic improvement."*

---

## 1. Project Overview & Objectives

FeedbackFlow is a modern, student-centric academic evaluation platform engineered specifically for Anurag University. It allows engineering, management, and pharmacy students to provide structured feedback regarding:
1. **Academic & Student Context** (Department, Year, Semester, Section, Course, Faculty)
2. **Faculty Teaching Quality** (Explanation clarity, subject depth, engagement, doubt clearing, punctuality, real-world examples)
3. **Course & Curriculum Delivery** (Syllabus pacing, objective clarity, assessment relevance, workload, study materials, practical application)
4. **Laboratory & Learning Resources** (Lab adequacy, equipment/software availability, practical organization, classroom comfort, library resources)
5. **Overall Learning Experience & Constructive Suggestions** (Overall satisfaction, confidence gained, course recommendation, strengths, areas for improvement)

All submissions are validated across both client and server boundaries, persisted in a relational MySQL database (`student_feedback_db`), and aggregated in real time to produce actionable academic insights.

---

## 2. Technology Stack

- **Frontend:**
  - React 18 (Hooks, state management, memoized client-side filtering)
  - Vite 5 (Fast ESM development server and optimized rollup production build)
  - Vanilla CSS3 (Custom design system: warm cream & peaceful pastel palette, responsive grid, micro-animations, accessible contrast)
  - Icons: Native Unicode glyphs and semantic badges
- **Backend:**
  - Java 21 (LTS)
  - Spring Boot 3.3.4 (REST API, dependency injection, validation)
  - Spring Data JPA & Hibernate 6.5 (Relational object-relational mapping, automatic schema migration)
  - Jakarta Validation (Bean validation annotations: `@NotBlank`, `@Min`, `@Max`, `@NotNull`)
  - Maven 3.9 (Build management and automated testing)
- **Database:**
  - MySQL 8.4 Community Server (Database: `student_feedback_db`, port 3306)
  - UTF8mb4 character set for multi-lingual and symbol support
- **Automation & Testing:**
  - Robust Windows Batch Launchers (`start_all.bat`, `start_backend.bat`, `start_frontend.bat`)
  - JUnit 5 & Mockito (16 automated unit/integration tests)
  - Chrome DevTools Protocol (CDP) automated browser audit suite

---

## 3. Project Folder Structure

```
D:\projects\FeedbackFlow\
├── .gitignore                    # Excludes build outputs, target, dist, node_modules, logs
├── README.md                     # Comprehensive project documentation & viva guide
├── start_all.bat                 # One-click dual launcher with MySQL pre-flight checks
├── start_backend.bat             # Independent backend launcher (Spring Boot)
├── start_frontend.bat            # Independent frontend launcher (Vite dev server)
│
├── backend\
│   ├── pom.xml                   # Maven dependencies (Spring Web, Data JPA, MySQL, Validation, H2 test)
│   └── src\
│       ├── main\java\com\example\feedback\
│       │   ├── FeedbackApplication.java      # Application entry point & CORS configuration
│       │   ├── controller\
│       │   │   └── FeedbackController.java   # REST API endpoints (GET, POST, GET /stats)
│       │   ├── dto\
│       │   │   └── FeedbackRequest.java      # Jakarta-validated incoming request DTO
│       │   ├── entity\
│       │   │   └── Feedback.java             # JPA Entity mapping all questionnaire columns
│       │   ├── exception\
│       │   │   └── GlobalExceptionHandler.java # Standardized RFC-7807 error responses
│       │   ├── repository\
│       │   │   └── FeedbackRepository.java   # Spring Data JPA with JPQL multi-filter search
│       │   └── service\
│       │       └── FeedbackService.java      # Business logic, aggregations, stats calculation
│       └── test\
│           └── java\com\example\feedback\
│               ├── FeedbackApplicationTests.java
│               ├── controller\FeedbackControllerTest.java  # MockMvc integration tests (8 tests)
│               └── service\FeedbackServiceTest.java        # Service unit tests (7 tests)
│
└── frontend\
    ├── index.html                # HTML5 root with Anurag University metadata
    ├── package.json              # React 18, Vite dependencies & scripts
    ├── vite.config.js            # Vite build configuration
    └── src\
        ├── main.jsx              # React DOM initialization
        ├── App.jsx               # Comprehensive questionnaire, explorer, and insights UI
        └── index.css             # Warm cream and peaceful pastel design system
```

---

## 4. Visual Design System — Cream & Peaceful Pastels

FeedbackFlow features an artistic visual identity inspired by high-end design awards (Godly, FWA, CSS Design Awards):
- **Canvas / Background:** Warm cream & soft vanilla (`#fbf8f2`, `#f6efe1`)
- **Primary Accent:** Muted lavender (`#7c6fb0`, `#f0ecf9`)
- **Secondary Accent:** Pastel sky blue (`#4b8bb8`, `#e8f3fa`)
- **Curriculum & Success Accent:** Mint green (`#3d8a68`, `#e6f5ee`)
- **Energy & Warmth Accent:** Soft peach (`#c4794e`, `#fdf0e8`)
- **Facilities & Highlight Accent:** Dusty pink (`#b26a84`, `#faecf1`)
- **Typography:** Deep readable dark brown (`#2d2621`, `#5e534b`) ensuring AA accessibility compliance
- **Cards & Surfaces:** Layered cream cards with subtle warm borders (`#ebdcd0`) and soft ambient shadows (`0 6px 20px rgba(120, 95, 75, 0.06)`)

---

## 5. Anurag University Feedback Questionnaire Structure

### Section A — Student and Academic Information
- **Student Name:** Required (student identifier without requiring sensitive personal data).
- **Department / Programme:** Dropdown covering Anurag University disciplines (CSE, AI & ML, DS, IT, ECE, EEE, ME, CE, Pharmacy, MBA, or Other).
- **Academic Year:** 1st Year, 2nd Year, 3rd Year, 4th Year, Post Graduate.
- **Semester:** Semester I, Semester II.
- **Section:** Section A, Section B, Section C, Section D, Not Applicable.
- **Course / Subject Name:** Required course title.
- **Faculty / Instructor Name:** Optional teacher designation.

### Section B — Faculty Teaching Quality (1 to 5 Stars)
1. Concept explanation clarity
2. Subject mastery and depth
3. Student engagement during lectures
4. Doubt clarification responsiveness
5. Regularity and punctuality
6. Use of real-world examples and practical illustrations

### Section C — Course & Curriculum Delivery (1 to 5 Stars)
1. Syllabus coverage pace
2. Clarity of learning objectives
3. Relevance of assignments and assessments
4. Reasonableness of academic workload
5. Quality of study materials and references
6. Practical knowledge gain and problem-solving capability

### Section D — Laboratory & Learning Resources (Optional Section)
*Toggle-enabled for laboratory-oriented courses or campus facility reviews:*
1. Adequacy of lab facilities
2. Availability of required hardware / software licenses
3. Organization of practical lab sessions
4. Classroom physical learning comfort
5. Library and digital learning resources availability

### Section E — Overall Experience & Constructive Feedback
1. **Overall Course Rating:** (1 to 5 Stars, Required)
2. **Faculty Teaching Satisfaction:** (1 to 5 Stars, Optional)
3. **Confidence Gained in Subject:** (1 to 5 Stars, Optional)
4. **Course Recommendation to Peers:** (1 to 5 Stars, Optional)
5. **Overall Comments & Course Summary:** (Required textarea)
6. **What did you like most about this course?** (Optional textarea)
7. **What areas should be improved?** (Optional textarea)
8. **Suggestions for Anurag University learning environment?** (Optional textarea)

---

## 6. Database Schema & Persistence

The application connects to MySQL 8.4 (`student_feedback_db`) via port 3306. Hibernate automatically manages schema migrations using `spring.jpa.hibernate.ddl-auto=update`, safely adding questionnaire columns without modifying or destroying existing feedback records.

### Table: `feedbacks`
| Column Name | Type | Modifiers | Description |
|---|---|---|---|
| `id` | `BIGINT` | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| `student_name` | `VARCHAR(255)` | NOT NULL | Name of the student |
| `course_name` | `VARCHAR(255)` | NOT NULL | Course / subject title |
| `rating` | `INT` | NOT NULL | Overall course rating (1–5) |
| `comment` | `TEXT` | NOT NULL | Primary feedback commentary |
| `created_at` | `DATETIME(6)` | NOT NULL | Automatic UTC timestamp |
| `department` | `VARCHAR(255)` | NULLABLE | Academic department |
| `academic_year` | `VARCHAR(255)` | NULLABLE | Academic year |
| `semester` | `VARCHAR(255)` | NULLABLE | Semester I / II |
| `section` | `VARCHAR(255)` | NULLABLE | Classroom section |
| `faculty_name` | `VARCHAR(255)` | NULLABLE | Faculty member name |
| `teaching_clarity` | `INT` | NULLABLE (1–5) | Section B criterion 1 |
| `subject_knowledge` | `INT` | NULLABLE (1–5) | Section B criterion 2 |
| `student_engagement` | `INT` | NULLABLE (1–5) | Section B criterion 3 |
| `doubt_clarification` | `INT` | NULLABLE (1–5) | Section B criterion 4 |
| `class_punctuality` | `INT` | NULLABLE (1–5) | Section B criterion 5 |
| `real_world_examples` | `INT` | NULLABLE (1–5) | Section B criterion 6 |
| `syllabus_pace` | `INT` | NULLABLE (1–5) | Section C criterion 1 |
| `course_objectives` | `INT` | NULLABLE (1–5) | Section C criterion 2 |
| `assessment_relevance` | `INT` | NULLABLE (1–5) | Section C criterion 3 |
| `workload_reasonable` | `INT` | NULLABLE (1–5) | Section C criterion 4 |
| `study_materials` | `INT` | NULLABLE (1–5) | Section C criterion 5 |
| `practical_application` | `INT` | NULLABLE (1–5) | Section C criterion 6 |
| `has_lab_evaluation` | `BIT(1)` | NULLABLE | Lab toggle boolean |
| `lab_adequacy` | `INT` | NULLABLE (1–5) | Section D criterion 1 |
| `equipment_availability` | `INT` | NULLABLE (1–5) | Section D criterion 2 |
| `practical_organization` | `INT` | NULLABLE (1–5) | Section D criterion 3 |
| `classroom_comfort` | `INT` | NULLABLE (1–5) | Section D criterion 4 |
| `library_resources` | `INT` | NULLABLE (1–5) | Section D criterion 5 |
| `faculty_satisfaction` | `INT` | NULLABLE (1–5) | Section E criterion 2 |
| `confidence_gained` | `INT` | NULLABLE (1–5) | Section E criterion 3 |
| `recommend_course` | `INT` | NULLABLE (1–5) | Section E criterion 4 |
| `liked_most` | `TEXT` | NULLABLE | Qualitative strength feedback |
| `improvement_areas` | `TEXT` | NULLABLE | Qualitative constructive feedback |
| `suggestions` | `TEXT` | NULLABLE | University-wide suggestion |

---

## 7. REST API Endpoints

### Authentication API Endpoints
Base URL: `http://localhost:8080/api/auth`

#### 1. Register User
- **Endpoint:** `POST /api/auth/register`
- **Request Body:**
  ```json
  {
    "username": "priya_cse",
    "email": "priya@anurag.edu.in",
    "password": "Password123!",
    "fullName": "Priya Sharma",
    "role": "STUDENT",
    "department": "Computer Science & Engineering (CSE)"
  }
  ```
- **Validation:** Username (3–50 chars, unique), Email (valid email format, unique), Password (min 6 chars, hashed via BCrypt), Full Name (non-blank).
- **Supported Roles:** `STUDENT` (`ROLE_STUDENT`), `TEACHER` (`ROLE_TEACHER`), `ADMIN` (`ROLE_ADMIN`).
- **Response:** `201 Created` with JWT token and user profile payload.

#### 2. User Sign In
- **Endpoint:** `POST /api/auth/login`
- **Request Body:**
  ```json
  {
    "usernameOrEmail": "priya_cse",
    "password": "Password123!"
  }
  ```
- **Response:** `200 OK` with JWT token on success, or `401 Unauthorized` on invalid credentials.

#### 3. Current Authenticated Profile
- **Endpoint:** `GET /api/auth/me`
- **Headers:** `Authorization: Bearer <jwt_token>`
- **Response:** `200 OK` with authenticated user profile.


### Base URL: `http://localhost:8080/api/feedback`

#### 1. Retrieve Feedback Submissions
- **Endpoint:** `GET /api/feedback`
- **Query Parameters (Optional):**
  - `rating` (Integer: 1–5): Filter by star rating.
  - `department` (String): Filter by department.
  - `academicYear` (String): Filter by academic year.
  - `search` (String): Search string matching student name, course name, faculty name, department, or comment.
- **Response:** `200 OK` with JSON array of feedback objects.

#### 2. Submit New Feedback
- **Endpoint:** `POST /api/feedback`
- **Request Headers:** `Content-Type: application/json`
- **Validation:** Jakarta validation enforces non-empty strings and integer ranges 1–5.
- **Response:** `201 Created` with the saved feedback object and generated database ID.

#### 3. Academic Statistics & Analytics
- **Endpoint:** `GET /api/feedback/stats`
- **Response:** `200 OK` with aggregated analytics payload:
  ```json
  {
    "totalFeedback": 8,
    "averageRating": 4.4,
    "facultyTeachingAverage": 4.8,
    "courseCurriculumAverage": 4.7,
    "labFacilitiesAverage": 4.8,
    "ratingDistribution": { "1": 0, "2": 0, "3": 1, "4": 3, "5": 4 },
    "courseAverages": [
      { "courseName": "Data Structures & Algorithms", "averageRating": 5.0, "count": 1 },
      { "courseName": "Deep Learning & Neural Networks", "averageRating": 5.0, "count": 1 }
    ],
    "facultyAverages": [
      { "facultyName": "Dr. A. Srinivas", "averageRating": 5.0, "count": 1 },
      { "facultyName": "Dr. V. Raman", "averageRating": 5.0, "count": 1 }
    ],
    "topStrengths": [
      { "criteria": "Concept Clarity", "score": 5.0 },
      { "criteria": "Subject Mastery", "score": 5.0 },
      { "criteria": "Practical Learning", "score": 5.0 }
    ],
    "areasForImprovement": [
      { "criteria": "Classroom Comfort", "score": 4.0 },
      { "criteria": "Workload Balance", "score": 4.0 }
    ]
  }
  ```

---

---

## 8. Deployment & Production Setup

FeedbackFlow is configured for zero-friction cloud and containerized deployment.

### Environment Variables
| Variable | Component | Default | Description |
|---|---|---|---|
| `PORT` | Backend | `8080` | Web server listening port (injected automatically by cloud hosts) |
| `SPRING_DATASOURCE_URL` | Backend | `jdbc:mysql://localhost:3306/student_feedback_db...` | JDBC URL for hosted MySQL instance |
| `SPRING_DATASOURCE_USERNAME` | Backend | `root` | Database username |
| `SPRING_DATASOURCE_PASSWORD` | Backend | `(empty)` | Database password |
| `CORS_ALLOWED_ORIGINS` | Backend | `*` | Allowed CORS origins (e.g. `https://my-feedbackflow.com`) |
| `VITE_API_BASE_URL` | Frontend | `http://localhost:8080/api/feedback` | Public API endpoint for feedback submissions |

### Option A: Local / Server Container Deployment (Docker Compose)
Run the entire stack (MySQL 8.4, Spring Boot 3 Backend, Nginx + React Frontend) with a single command:
```bash
docker compose up -d --build
```
- Frontend available at: `http://localhost`
- Backend API available at: `http://localhost:8080/api/feedback`
- MySQL persistence volume: `mysql_data`

### Option B: Cloud Hosting (Render / Railway / VPS)
1. **Database:** Deploy a managed MySQL database (e.g. Railway, Aiven, or cloud VM).
2. **Backend:** Deploy `backend/` using the included `Dockerfile` or Maven build (`mvn clean package -DskipTests`), setting `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD`.
3. **Frontend:** Deploy `frontend/` as a Static Site (Vercel, Netlify, or Render), setting environment variable `VITE_API_BASE_URL=https://<your-backend-domain>/api/feedback`.

## 9. Startup & Execution Instructions

### One-Click Startup (Recommended)
Double-click `start_all.bat` in the project root.
- The launcher runs a pre-flight check confirming MySQL is active on port 3306.
- Opens two independent Windows Command Prompt windows:
  1. **Backend Window:** Starts Spring Boot via `mvn spring-boot:run`.
  2. **Frontend Window:** Starts Vite dev server via `npm run dev`.
- Kept open so error messages, SQL queries, and server logs remain visible.

### Individual Startup
- **Backend:** Double-click `start_backend.bat` (Port: `8080`)
- **Frontend:** Double-click `start_frontend.bat` (Port: `5173`)

### Running Automated Tests
- **Frontend Build Verification:**
  ```powershell
  cd D:\projects\FeedbackFlow\frontend
  npm run build
  ```
- **Backend Unit & Integration Tests:**
  ```powershell
  cd D:\projects\FeedbackFlow\backend
  mvn test
  ```
- **Live Chrome CDP End-to-End Audit:**
  ```powershell
  node C:\Users\chara\.gemini\antigravity-ide\brain\218450d0-8eea-4e35-a9d8-f03581d37fa2\scratch\anurag_browser_audit.cjs
  ```

---

## 10. Viva Voce & Technical Defense Guide

### Q1: Why build a Student Feedback Management System instead of a Student Complaint Management System?
> **Answer:** A complaint management system is inherently reactive and negative-bias oriented, focusing on grievance resolution and incident tracking. In contrast, FeedbackFlow is a proactive academic continuous improvement system. It captures systematic curriculum delivery metrics, teaching clarity, lab efficacy, and pedagogical strengths across entire cohorts, allowing academic heads to reward effective teaching methodologies and refine syllabi before problems escalate.

### Q2: How does the React frontend communicate with Spring Boot?
> **Answer:** Communication occurs over asynchronous HTTP REST protocols using the standard browser `fetch` API. The frontend sends JSON payloads (`POST /api/feedback`) and retrieves data (`GET /api/feedback` and `GET /api/feedback/stats`). Cross-Origin Resource Sharing (CORS) is explicitly enabled on the Spring Boot backend (`@CrossOrigin(origins = "http://localhost:5173")`) allowing secure cross-port interaction during local execution.

### Q3: Why are Controller, Service, Repository, and Entity classes kept separate?
> **Answer:** This adheres to the **Separation of Concerns** and **Single Responsibility Principle** of enterprise software design:
> 1. **Entity (`Feedback.java`):** Represents the relational database model and schema mappings.
> 2. **Repository (`FeedbackRepository.java`):** Abstracts SQL operations through Spring Data JPA and executes database queries.
> 3. **Service (`FeedbackService.java`):** Houses pure business logic, statistical aggregates, and strength/weakness evaluations.
> 4. **Controller (`FeedbackController.java`):** Handles incoming HTTP requests, binds query parameters, and delegates to the service layer.
> This ensures that if the database technology or presentation layer changes, the core business calculations remain unaffected and easily testable.

### Q4: How is feedback stored and migrated safely in MySQL?
> **Answer:** Spring Data JPA with Hibernate ORM manages persistence. Configuration `spring.jpa.hibernate.ddl-auto=update` inspects the existing `feedbacks` table and automatically executes non-destructive `ALTER TABLE feedbacks ADD COLUMN ...` statements. This ensures that new questionnaire fields (such as teaching clarity and department) are added without dropping tables, resetting auto-increment sequences, or losing previously recorded data.

### Q5: How are ratings and aggregate statistics calculated?
> **Answer:** Aggregate statistics are calculated in `FeedbackService.java` from actual persisted database rows. The service calculates arithmetic means for overall ratings, section-specific teaching averages, curriculum averages, and lab facility averages. Rating distribution is computed by grouping records across ratings 1 to 5. Course and faculty averages are calculated using Java Stream grouping collectors (`Collectors.groupingBy`).

### Q6: How are validation and error handling managed?
> **Answer:** Validation is implemented at dual trust boundaries:
> 1. **Client-side:** Instant feedback is provided by verifying required text fields and star rating ranges before network dispatch.
> 2. **Server-side:** Jakarta Bean Validation (`@NotBlank`, `@Min(1)`, `@Max(5)`) validates DTOs on incoming requests. Malformed requests trigger `@ControllerAdvice` (`GlobalExceptionHandler.java`), which intercepts validation errors and returns structured RFC-7807 JSON error responses with HTTP `400 Bad Request`.

### Q7: How could the system be extended in future iterations?
> **Answer:**
> - Role-based access control (RBAC) separating student submissions, faculty review dashboards, and Dean/HOD analytics.
> - Single Sign-On (SSO) integration using Anurag University student email domain credentials.
> - Automated PDF executive summary reports generated at the end of each semester.
> - Automated trend analysis comparing feedback semester-over-semester for the same course.

---

## 11. Limitations & Project Boundaries

1. **Demonstration Context:** This system is an academic engineering capstone demonstration and is not an official Anurag University administrative service.
2. **Authentication:** Student authentication is currently minimal (name and department) by design to encourage candid, uninhibited academic feedback.
3. **Local Deployment:** Configured for local evaluation (`localhost:5173` and `localhost:8080`) backed by local MySQL 8.4 Server.

---
*Created with care for Anurag University, Hyderabad • Academic Year 2026*