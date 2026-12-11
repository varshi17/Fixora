# FIXORA REST API Documentation

**Interactive OpenAPI / Swagger UI:** `http://localhost:8080/swagger-ui/index.html`  
**OpenAPI Specification JSON:** `http://localhost:8080/api-docs`  
**Base URL:** `http://localhost:8080/api`  
**Protocol:** HTTPS (Production) / HTTP (Local Development)  
**Authentication Standard:** RFC 6750 Bearer Tokens (`Authorization: Bearer <jwt_access_token>`)

---

## 1. Global Standard Response & Error Handling

### Successful Responses
Most endpoints return the JSON resource directly (matching existing frontend client expectations to preserve client array methods like `.map()`, `.filter()`, etc.). Mutation responses returning status wrappers follow this structure:

```json
{
  "success": true,
  "status": 200,
  "message": "Operation completed successfully",
  "data": { ... },
  "timestamp": "2026-11-12T19:30:00Z"
}
```

### Error Responses
All errors intercepted by `GlobalExceptionHandler` return:

```json
{
  "success": false,
  "status": 404,
  "message": "Complaint not found with ID: FIX-2026-1051",
  "timestamp": "2026-11-12T19:30:00Z",
  "path": "/api/issues/FIX-2026-1051",
  "errors": null
}
```

Validation failure format (`400 Bad Request`):
```json
{
  "success": false,
  "status": 400,
  "message": "Validation failed for one or more fields",
  "timestamp": "2026-11-12T19:30:00Z",
  "path": "/api/auth/register",
  "errors": {
    "email": "must be a well-formed email address",
    "password": "Password must be at least 6 characters"
  }
}
```

---

## 2. Authentication & User Profile (`/api/auth`)

### 2.1 Login
- **Endpoint:** `POST /api/auth/login`
- **Access:** Public
- **Request Body:**
  ```json
  {
    "email": "citizen@gmail.com",
    "password": "password123",
    "role": "citizen"
  }
  ```
- **Response (`200 OK`):**
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsIn...",
    "refreshToken": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
    "tokenType": "Bearer",
    "expiresIn": 86400,
    "user": {
      "id": "e0a1c028-...",
      "name": "Amanpreet Kaur",
      "email": "citizen@gmail.com",
      "role": "citizen",
      "ward": "Ward 12 - Model Town Market",
      "mandal": "Ludhiana West",
      "district": "Ludhiana",
      "city": "Ludhiana",
      "status": "ACTIVE",
      "avatar": "https://images.unsplash.com/...",
      "stats": {
        "totalReports": 3,
        "pending": 1,
        "inProgress": 1,
        "resolved": 1,
        "civicPoints": 420,
        "impactCount": 12
      },
      "badges": [...]
    }
  }
  ```

### 2.2 Register Citizen
- **Endpoint:** `POST /api/auth/register`
- **Access:** Public (Citizen self-registration only)
- **Request Body:**
  ```json
  {
    "name": "Gurmeet Singh",
    "email": "gurmeet.singh@example.com",
    "phone": "+91 98765 12345",
    "password": "SecurePassword123!",
    "ward": "Ward 12 - Model Town Market",
    "panchayatId": "b1b2c3d4-..."
  }
  ```
- **Response (`201 Created`):** Same schema as Login Response with 100 civic bonus points.

### 2.3 Guest Login
- **Endpoint:** `POST /api/auth/guest`
- **Access:** Public
- **Response (`200 OK`):** Ephemeral guest token and profile.

### 2.4 Get Current User Profile
- **Endpoint:** `GET /api/auth/me`
- **Access:** Authenticated (`Bearer <token>`)
- **Response (`200 OK`):** Current user DTO.

### 2.5 Update Profile
- **Endpoint:** `PUT /api/auth/profile`
- **Access:** Authenticated
- **Request Body:**
  ```json
  {
    "name": "Amanpreet K. Dhillon",
    "phone": "+91 98765 99999",
    "ward": "Ward 7 - Sarabha Nagar",
    "avatar": "https://..."
  }
  ```
- **Response (`200 OK`):** Updated user profile DTO.

---

## 3. Civic Issues Management (`/api/issues`)

### 3.1 Get Current Citizen's Issues
- **Endpoint:** `GET /api/issues/my`
- **Access:** `ROLE_CITIZEN`
- **Response (`200 OK`):** JSON Array of issues reported exclusively by the authenticated user.

### 3.2 Get All Issues (Filtered)
- **Endpoint:** `GET /api/issues`
- **Access:** `ROLE_PANCHAYAT_OFFICIAL`, `ROLE_SUPER_ADMIN`
- **Query Parameters:**
  - `status`: `PENDING`, `ASSIGNED`, `IN_PROGRESS`, `RESOLVED`, `REJECTED`, or `ALL`
  - `category`: Category name or `ALL`
  - `department`: Department code (e.g., `PWD`, `PHED`)
  - `ward`: Ward name
  - `priority`: `LOW`, `MEDIUM`, `HIGH`, `CRITICAL`
  - `search`: Keyword string
- **Response (`200 OK`):** JSON Array of `IssueDto` objects.

### 3.3 Get Issue Details
- **Endpoint:** `GET /api/issues/{id}`
- **Path Parameter:** `id` (Supports UUID or Ticket Number such as `FIX-2026-1051`)
- **Response (`200 OK`):** Complete `IssueDto` with timeline events, confirmations, and resolution proof.

### 3.4 Report New Civic Issue
- **Endpoint:** `POST /api/issues`
- **Access:** `ROLE_CITIZEN`
- **Request Body:**
  ```json
  {
    "title": "Severe road depression near Gurdwara",
    "description": "2-meter wide pothole causing waterlogging and traffic hazard.",
    "category": "Road/Pothole",
    "subcategory": "Deep Pothole",
    "ward": "Ward 12 - Model Town Market",
    "address": "Model Town Main Road, Ludhiana",
    "landmark": "Near Main Gurdwara Gate",
    "locationInstructions": "Opposite block C park entrance",
    "lat": 30.8926,
    "lng": 75.8362,
    "photoUrl": "https://example.com/uploads/pothole.jpg",
    "additionalPhotos": ["https://example.com/uploads/pothole2.jpg"],
    "aiPriority": "HIGH",
    "aiConfidence": 0.94
  }
  ```
- **Response (`201 Created`):** `IssueDto` with ticket ID (e.g. `FIX-2026-7842`) and auto-routed department.

### 3.5 Confirm / Upvote Issue
- **Endpoint:** `POST /api/issues/{id}/confirm`
- **Access:** Authenticated
- **Response (`200 OK`):** Updated issue with incremented/decremented confirmation count and toggled status.

### 3.6 Update Issue Status (Lifecycle Progression)
- **Endpoint:** `PATCH /api/issues/{id}/status`
- **Access:** `ROLE_PANCHAYAT_OFFICIAL`, `ROLE_SUPER_ADMIN`
- **Request Body:**
  ```json
  {
    "status": "RESOLVED",
    "remarks": "Asphalt patch completed and compacted by crew.",
    "proofPhotoUrl": "https://example.com/uploads/proof.jpg",
    "officerName": "Er. Ravinder Sharma",
    "assignedWorker": "Surjit Kumar"
  }
  ```
- **Response (`200 OK`):** Updated `IssueDto` containing new timeline event and `resolutionProof` block.

### 3.7 Assign Issue to Worker
- **Endpoint:** `POST /api/issues/{id}/assign`
- **Access:** `ROLE_PANCHAYAT_OFFICIAL`, `ROLE_SUPER_ADMIN`
- **Request Body:**
  ```json
  {
    "workerId": "7c9e6679-...",
    "workerName": "Surjit Kumar",
    "instructions": "Inspect road culvert before laying cold mix."
  }
  ```
- **Response (`200 OK`):** Updated `IssueDto` with persisted `IssueAssignment` entity record.

### 3.8 Citizen Close Issue
- **Endpoint:** `POST /api/issues/{id}/close`
- **Access:** `ROLE_CITIZEN` (Reporting Citizen only) or `ROLE_SUPER_ADMIN`
- **Request Body:**
  ```json
  {
    "remarks": "Citizen confirmed satisfactory resolution."
  }
  ```
- **Response (`200 OK`):** `IssueDto` transitioned to `CLOSED`.

### 3.9 Citizen Reopen Issue
- **Endpoint:** `POST /api/issues/{id}/reopen`
- **Access:** `ROLE_CITIZEN` (Reporting Citizen only) or `ROLE_SUPER_ADMIN`
- **Request Body:**
  ```json
  {
    "reason": "Hazard recurring after heavy rain."
  }
  ```
- **Response (`200 OK`):** `IssueDto` transitioned to `REOPENED` with alert notifications dispatched to municipal officials.

### 3.10 Nearby / Similar Proximity Check
- **Endpoint:** `GET /api/issues/similar`
- **Query Parameters:** `category`, `lat`, `lng`
- **Response (`200 OK`):** Array of existing active issues within 500 meters.

---

## 4. Dashboards & Analytics (`/api/dashboard`)

### 4.1 Citizen Portal Dashboard
- **Endpoint:** `GET /api/dashboard/citizen`
- **Access:** `ROLE_CITIZEN`
- **Response (`200 OK`):** Citizen KPIs (points, rank, active reports), recent reports, reward catalog, announcements.

### 4.2 Local Panchayat Portal Dashboard
- **Endpoint:** `GET /api/dashboard/local`
- **Access:** `ROLE_PANCHAYAT_OFFICIAL`
- **Response (`200 OK`):** Village overview, SLA compliance metrics, pending triage count, critical queue, active projects.

### 4.3 Super Admin Portal Dashboard
- **Endpoint:** `GET /api/dashboard/admin`
- **Access:** `ROLE_SUPER_ADMIN`
- **Response (`200 OK`):** State-wide KPIs, hourly/daily/weekly trends, category breakdowns, department SLAs, hotspot wards.

---

## 5. Grama Panchayat Operations (`/api/panchayat`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/panchayat/village` | Demographic profile, wards, elected representatives | Official, Admin |
| `GET` | `/api/panchayat/dashboard` | Panchayat dashboard statistics with ward filter | Official, Admin |
| `GET` | `/api/panchayat/complaints` | Paginated and filtered complaint records | Official, Admin |
| `GET` | `/api/panchayat/priority-queue`| AI-ranked priority queue with SLA breach indicators | Official, Admin |
| `PUT` | `/api/panchayat/complaints/{id}/status` | Update complaint status | Official, Admin |
| `POST`| `/api/panchayat/complaints/{id}/assign` | Assign field maintenance worker | Official, Admin |
| `GET` | `/api/panchayat/announcements` | Panchayat-specific resident announcements | Official, Admin |
| `POST`| `/api/panchayat/announcements` | Create resident announcement | Official, Admin |
| `DELETE`| `/api/panchayat/announcements/{id}` | Remove announcement | Official, Admin |
| `GET` | `/api/panchayat/projects` | Village development infrastructure projects | Official, Admin |
| `GET` | `/api/panchayat/reports` | Exportable analytics and ward performance metrics | Official, Admin |

---

## 6. Super Admin Portal (`/api/admin`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/admin/dashboard` | Platform metrics & trend analysis | Super Admin |
| `GET` | `/api/admin/users` | All registered user accounts | Super Admin |
| `POST`| `/api/admin/users` | Create user with specific role | Super Admin |
| `PUT` | `/api/admin/users/{id}` | Update user information | Super Admin |
| `PATCH`| `/api/admin/users/{id}/toggle-status` | Toggle user active/deactivated | Super Admin |
| `GET` | `/api/admin/citizens` | Citizen roster with civic points | Super Admin |
| `GET` | `/api/admin/officials` | Department & Panchayat officials | Super Admin |
| `POST`| `/api/admin/officials` | Create government official account | Super Admin |
| `POST`| `/api/admin/officials/{id}/reset-password` | Force password reset for official | Super Admin |
| `GET` | `/api/admin/panchayats` | Panchayats and municipal bodies | Super Admin |
| `POST`| `/api/admin/panchayats` | Register new Panchayat jurisdiction | Super Admin |
| `PUT` | `/api/admin/panchayats/{id}` | Update Panchayat boundary details | Super Admin |
| `GET` | `/api/admin/locations` | State -> District -> Mandal hierarchy | Super Admin |
| `POST`| `/api/admin/locations/districts` | Create administrative district | Super Admin |
| `POST`| `/api/admin/locations/districts/{id}/mandals` | Create Mandal within district | Super Admin |
| `GET` | `/api/admin/locations/wards` | List of municipal wards | Super Admin |
| `GET` | `/api/admin/departments` | Registered departments & SLA rules | Super Admin |
| `POST`| `/api/admin/departments` | Create municipal department | Super Admin |
| `GET` | `/api/admin/issues` | Platform-wide complaint list | Super Admin |
| `POST`| `/api/admin/issues/{id}/escalate` | Emergency escalation to Critical | Super Admin |
| `POST`| `/api/admin/issues/{id}/reassign` | Reassign issue department | Super Admin |
| `GET` | `/api/admin/ai/monitoring` | AI triage telemetry & override queue | Super Admin |
| `POST`| `/api/admin/ai/override` | Human-in-the-loop triage override | Super Admin |
| `GET` | `/api/admin/categories` | Issue categories and subcategories | Super Admin |
| `POST`| `/api/admin/categories` | Create new civic issue category | Super Admin |
| `GET` | `/api/admin/audit-logs` | Immutable audit trail | Super Admin |
| `GET` | `/api/admin/settings` | System-wide configuration flags | Super Admin |
| `POST`| `/api/admin/settings` | Save system settings | Super Admin |

---

## 7. Public Open Portal (`/api/public`)

- **`GET /api/public/summary`**: Sanitized civic statistics (Total resolved, SLA compliance rate, department performance, public announcements). No citizen PII.
- **`GET /api/public/issues`**: Sanitized map coordinates, issue titles, and resolution badges for the public transparency map.

---

## 8. Notifications & File Storage

- **`GET /api/notifications`**: Retrieve personal notifications for the authenticated user.
- **`PATCH /api/notifications/{id}/read`**: Mark specific notification as read.
- **`PATCH /api/notifications/read-all`**: Mark all notifications as read.
- **`POST /api/uploads`**: Multipart form data file upload (`file: binary`). Returns `{ "fileUrl": "http://localhost:8080/uploads/uuid.jpg" }`.
- **`GET /uploads/{filename}`**: Static file retrieval for issue photos and resolution proofs.

---

## 9. Worker Portal Operations (`/api/worker` & `/api/workers`)

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/workers` | Roster of workers with optional department filter | Authenticated |
| `GET` | `/api/worker/dashboard` | Worker dashboard summary (active orders, completed tasks, workload, rating) | Worker, Admin |
| `GET` | `/api/worker/assignments` | List of work orders assigned to authenticated worker | Worker, Admin |
| `GET` | `/api/worker/assignments/{id}` | Detailed work order context with GPS and photos | Worker (Assigned only), Admin |
| `POST`| `/api/worker/assignments/{id}/accept` | Accept assigned work order and start work | Worker (Assigned only) |
| `POST`| `/api/worker/assignments/{id}/reject` | Decline assigned work order with reason | Worker (Assigned only) |
| `POST`| `/api/worker/assignments/{id}/complete`| Submit resolution with photographic evidence | Worker (Assigned only) |
| `GET` | `/api/worker/profile` | Authenticated worker profile | Worker |

