# FIXORA Server & Database Setup Guide

This document provides instructions for running the FIXORA backend (Spring Boot 3.3.5, Java 21 LTS) and PostgreSQL database.

---

## 1. System Requirements

- **Operating System:** Windows 10/11, macOS, or Linux (Ubuntu 22.04 LTS)
- **Java Runtime:** JDK 21 LTS (Oracle JDK 21 or Eclipse Temurin JDK 21)
- **Database:** PostgreSQL 15 or 16
- **Build Tool:** Maven 3.9+ (Included via `./mvnw` / `mvnw.cmd` wrapper)

---

## 2. PostgreSQL Database Setup

1. Install and start PostgreSQL on your machine (default port `5432`).
2. Open `psql` or pgAdmin and run:

```sql
CREATE DATABASE fixora_db;
CREATE USER fixora_user WITH ENCRYPTED PASSWORD 'fixora_password';
GRANT ALL PRIVILEGES ON DATABASE fixora_db TO fixora_user;
```

---

## 3. Running the Backend

### Option A: Using the Maven Wrapper (Development)

Windows:
```cmd
cd d:\FIXORA\server
mvnw.cmd spring-boot:run
```

Linux / macOS:
```bash
cd server
./mvnw spring-boot:run
```

### Option B: Running the Packaged Executable JAR (Production)

Package the application:
```cmd
cd d:\FIXORA\server
mvnw.cmd package -DskipTests=false
```

Run the standalone JAR:
```cmd
java -jar target/fixora-server-1.0.0.jar
```

- **API Base URL:** `http://localhost:8080/api`
- **Swagger / OpenAPI Documentation:** `http://localhost:8080/swagger-ui/index.html`
- **Actuator Health Check:** `http://localhost:8080/actuator/health`

---

## 4. Database Schema & Flyway Migrations

Database tables, constraints, foreign keys, and seed records are managed automatically via Flyway on application startup:

1. **`V1__create_schema.sql`:**
   - Creates `users`, `citizens`, `districts`, `mandals`, `panchayats`, `wards`, `departments`, `workers`, `issue_categories`, `issues`, `issue_attachments`, `issue_assignments`, `issue_history`, `issue_confirmations`, `issue_comments`, `notifications`, `announcements`, `development_projects`, `reward_transactions`, `audit_logs`, and `system_settings`.
   - Creates foreign keys, unique indexes, and spatial coordinates.

2. **`V2__seed_initial_data.sql`:**
   - Populates administrative districts, mandals, panchayats, and municipal wards.
   - Populates core civic departments (PWD, PHED, Waste Management, Electricity, Sanitation).
   - Seeds verified initial demo accounts for Citizen, Panchayat Member, and Super Admin.
   - Seeds sample civic issues, history records, and development projects.

---

## 5. Frontend Connection

To connect the React frontend:

1. Open `d:\FIXORA\client\.env`:
   ```env
   VITE_USE_MOCK=false
   VITE_API_BASE_URL=http://localhost:8080/api
   ```
2. Start the Vite development server:
   ```bash
   cd client
   npm run dev
   ```
3. Access the portal at `http://localhost:5173`.
