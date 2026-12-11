# FIXORA Backend – Spring Boot REST API & PostgreSQL

Production-ready backend service for **FIXORA** (Civic Issue Reporting and Grama Panchayat Management Platform), engineered with **Java 21 LTS**, **Spring Boot 3.3.5**, **Spring Security 6**, **JJWT**, **Spring Data JPA**, **Flyway**, and **PostgreSQL 16**.

---

## 1. Quick Start (Local Run)

Ensure JDK 21 is installed and available.

1. Ensure a PostgreSQL instance is running locally on port 5432 (`fixora_db`).
2. Run the application using the included Maven wrapper:

Windows:
```cmd
mvnw.cmd spring-boot:run
```

Linux / macOS:
```bash
./mvnw spring-boot:run
```

- **API Base URL:** `http://localhost:8080/api`
- **Swagger UI:** `http://localhost:8080/swagger-ui/index.html`
- **Actuator Health Check:** `http://localhost:8080/actuator/health`

---

## 2. Testing & Building

### 2.1 Run Unit Tests
```bash
mvnw.cmd test
```
All 13 unit tests for authentication, JWT issuance, and issue lifecycle execution will run against in-memory H2.

### 2.2 Package Executable JAR
```bash
mvnw.cmd package -DskipTests=false
```
The output JAR is generated at `server/target/fixora-server-1.0.0.jar`.

---

## 3. Connecting to the React Frontend

1. In `d:\FIXORA\client\.env`, toggle:
   ```env
   VITE_USE_MOCK=false
   VITE_API_BASE_URL=http://localhost:8080/api
   ```
2. Start the Vite client:
   ```bash
   cd client
   npm run dev
   ```
3. Use the demo credentials to log in:
   - **Citizen:** `citizen@gmail.com` / `password123`
   - **Grama Panchayat Member:** `local@gmail.com` / `password123`
   - **Super Admin:** `admin@gmail.com` / `password123`

---

## 4. Project Structure

```text
server/
├── pom.xml                     # Maven configuration & dependencies
├── src/
│   ├── main/
│   │   ├── java/com/fixora/
│   │   │   ├── FixoraApplication.java
│   │   │   ├── admin/          # Super admin controllers & settings
│   │   │   ├── announcement/   # Announcements entity & repository
│   │   │   ├── audit/          # System audit trail
│   │   │   ├── auth/           # Login, registration, JWT DTOs
│   │   │   ├── category/       # Issue categories & icons
│   │   │   ├── citizen/        # Citizen profile & points
│   │   │   ├── common/         # Exceptions, enums, global handlers
│   │   │   ├── config/         # Security, CORS, OpenAPI, WebMvc
│   │   │   ├── dashboard/      # Citizen, Local, Admin dashboards
│   │   │   ├── department/     # Department management & workers
│   │   │   ├── issue/          # Issue lifecycle, routing, upvotes
│   │   │   ├── location/       # District, Mandal, Panchayat, Ward
│   │   │   ├── notification/   # User notifications
│   │   │   ├── project/        # Village infrastructure projects
│   │   │   ├── publicportal/   # Open civic transparency APIs
│   │   │   ├── reward/         # Civic points balance & history
│   │   │   ├── security/       # JWT filter & UserDetails service
│   │   │   ├── storage/        # File upload service
│   │   │   └── triage/         # AI triage & computer vision routing
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       ├── application-prod.yml
│   │       ├── application-test.yml
│   │       └── db/migration/
│   │           ├── V1__create_schema.sql
│   │           └── V2__seed_initial_data.sql
│   └── test/java/com/fixora/
│       ├── auth/AuthServiceTest.java
│       ├── issue/IssueServiceTest.java
│       └── security/JwtTokenProviderTest.java
└── README.md
```

---

## 5. Documentation Directory (`docs/`)

- [API Documentation](file:///d:/FIXORA/docs/API_DOCUMENTATION.md): Complete REST endpoint catalog and schemas.
- [Frontend-Backend API Mapping](file:///d:/FIXORA/docs/FRONTEND_BACKEND_API_MAPPING.md): Detailed audit and contract comparison.
- [Database ER Diagram](file:///d:/FIXORA/docs/DATABASE_ER_DIAGRAM.md): Mermaid relational diagram and schema definitions.
- [Authentication Flow](file:///d:/FIXORA/docs/AUTHENTICATION_FLOW.md): Token issuance, role mapping, and IDOR protection.
- [Deployment Guide](file:///d:/FIXORA/docs/DEPLOYMENT_GUIDE.md): Docker, environment variables, and production setup.
- [Testing Report](file:///d:/FIXORA/docs/TESTING_REPORT.md): Summary of unit test execution and static checks.
