# FIXORA Authentication and Authorization Flow

## 1. Architectural Overview

FIXORA implements a stateless, token-based security architecture utilizing **Spring Security 6**, **JSON Web Tokens (JJWT 0.12.6)**, and **BCrypt** password encryption (strength 12). 

The platform supports three primary external user entry points and five internal role classifications:

### Frontend Portal to Backend Role Mapping

| Frontend Selection | Backend Role | Portal Access | Permissions |
|---|---|---|---|
| **Citizen** | `ROLE_CITIZEN` | Citizen Mobile Web App | Report issues, upvote, track own complaints, earn civic points, view public stats |
| **Grama Panchayat Member** | `ROLE_PANCHAYAT_OFFICIAL` | Local Panchayat Portal | Triage village queue, assign workers, resolve complaints with proof, manage projects |
| **Department Official** | `ROLE_DEPARTMENT_OFFICIAL` | Department Workspace | Manage work orders, field workers, department SLAs |
| **Super Admin** | `ROLE_SUPER_ADMIN` | Super Admin Portal | Platform-wide analytics, jurisdiction hierarchies, user accounts, AI monitoring, audit logs |
| **Field Maintenance Worker**| `ROLE_WORKER` | Assigned Field Tasks | View assigned tasks, submit on-ground updates |

---

## 2. Authentication Sequence Diagrams

### 2.1 User Login Sequence

```mermaid
sequenceDiagram
    autonumber
    actor User as Citizen / Official / Admin
    participant React as React Frontend (Axios)
    participant Filter as JwtAuthenticationFilter
    participant Controller as AuthController
    participant Service as AuthService
    participant DB as PostgreSQL
    participant JWT as JwtTokenProvider

    User->>React: Enters Email, Password, & Selects Role
    React->>Controller: POST /api/auth/login { email, password, role }
    Controller->>Service: authenticate(loginRequest)
    Service->>DB: findByEmail(email)
    DB-->>Service: User entity (with BCrypt hash & role)
    
    Service->>Service: Verify BCrypt password & role compatibility
    alt Credentials Invalid or Role Mismatch
        Service-->>Controller: BadCredentialsException / UnauthorizedException
        Controller-->>React: 401 Unauthorized / 403 Forbidden { message: "Role mismatch..." }
        React-->>User: Display error notification
    else Credentials & Role Valid
        Service->>JWT: generateToken(userDetails)
        JWT-->>Service: Signed JWT Access Token (24h validity)
        Service->>JWT: generateRefreshToken(user.id)
        JWT-->>Service: UUID Refresh Token (7d validity)
        Service->>DB: update lastLoginAt
        Service-->>Controller: AuthResponse { token, refreshToken, userDto }
        Controller-->>React: 200 OK { token, user: { ... } }
        React->>React: Store token in localStorage (or HttpOnly cookie)
        React-->>User: Redirect to authorized portal dashboard
    end
```

---

### 2.2 Authenticated Request Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Authenticated User
    participant React as React Frontend
    participant Filter as JwtAuthenticationFilter
    participant Provider as JwtTokenProvider
    participant Context as SecurityContextHolder
    participant Endpoint as Protected Controller (e.g. IssueController)

    User->>React: Performs action (e.g. Report Complaint)
    React->>Filter: HTTP Request + Header `Authorization: Bearer <token>`
    Filter->>Filter: Extract Bearer token from header
    Filter->>Provider: validateToken(token)
    alt Token Missing or Expired
        Provider-->>Filter: Invalid / Expired Signature
        Filter-->>React: 401 Unauthorized
        React->>React: Clear local session & redirect to /login
    else Token Valid
        Provider-->>Filter: Username / User ID extracted
        Filter->>Context: setAuthentication(UsernamePasswordAuthenticationToken)
        Filter->>Endpoint: Proceed with FilterChain
        Endpoint->>Endpoint: Enforce `@PreAuthorize` or Role Checks
        Endpoint-->>React: 200 OK / 201 Created (Data Payload)
    end
```

---

## 3. Security Hardening & Isolation Controls

### 3.1 Untrusted Client Role Rejection
The frontend role dropdown is **strictly treated as an authorization intent assertion**. The server extracts the genuine role from the database record associated with the verified email address. If the requested portal requires `ROLE_SUPER_ADMIN` but the credentials belong to `ROLE_CITIZEN`, authentication is categorically rejected with an explicit role mismatch error.

### 3.2 Cross-Panchayat IDOR Protection
1. **Citizens:** Citizen queries (`/api/issues/my`) retrieve complaints exclusively matching `issue.citizen_id = SecurityUtils.getCurrentUserId()`.
2. **Local Officials:** In production, Panchayat official queries are bound to `user.panchayat_id`. Access to complaint records belonging to other Panchayats is blocked at the service layer.
3. **Super Admin:** Only users verified with `ROLE_SUPER_ADMIN` in the JWT authorities are permitted access to `/api/admin/**` routes.

### 3.3 Public Registration Safeguards
The public registration endpoint `POST /api/auth/register` is hardcoded to assign `ROLE_CITIZEN`. Even if a client injects `"role": "ROLE_SUPER_ADMIN"` into the registration JSON payload, the backend strictly ignores the property and assigns `ROLE_CITIZEN`.

---

## 4. Token Configuration & Lifecycle

| Parameter | Configuration Property | Default Value | Notes |
|---|---|---|---|
| Secret Key | `jwt.secret` | 256-bit HMAC key | Must be overridden via `JWT_SECRET` in production |
| Access Token Validity | `jwt.expiration-ms` | 86,400,000 ms (24 hours) | Contains subject (email), userId, and role claim |
| Refresh Token Validity | `jwt.refresh-expiration-ms` | 604,800,000 ms (7 days) | Stored securely in database for rotation |
| Header Prefix | N/A | `Bearer ` | Compliant with RFC 6750 |

---

## 5. Demo Credentials for Testing

| Portal | Email | Password | Assigned Role |
|---|---|---|---|
| **Citizen Portal** | `citizen@gmail.com` | `password123` | `ROLE_CITIZEN` |
| **Local Panchayat Portal** | `local@gmail.com` | `password123` | `ROLE_PANCHAYAT_OFFICIAL` |
| **Super Admin Portal** | `admin@gmail.com` | `password123` | `ROLE_SUPER_ADMIN` |
