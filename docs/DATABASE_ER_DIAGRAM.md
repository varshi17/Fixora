# FIXORA – Database Architecture & Entity Relationship (ER) Diagram

This document specifies the PostgreSQL relational schema, entity designs, constraints, indexes, and relationships for the FIXORA platform.

---

## 1. Relational Entity Overview

1. **`users`**: Platform user accounts (Citizen, Panchayat Official, Department Head, Worker, Super Admin).
2. **`citizens`**: Profile extension for registered citizens, linking to ward and location.
3. **`districts`**: Top-level administrative districts (e.g., Ludhiana).
4. **`mandals`**: Sub-district administrative divisions / tehsils (e.g., Ludhiana West, East, South).
5. **`panchayats`**: Local rural and peri-urban local governance bodies (e.g., Baddowal Grama Panchayat).
6. **`wards`**: Electoral / administrative municipal wards within Panchayats and Mandals.
7. **`departments`**: Municipal & civic departments (PWD, SWM, ELEC, DRAIN, WSSB, MED).
8. **`workers`**: Field crew, engineers, and operational staff assigned to departments and Panchayats.
9. **`issue_categories`**: Hierarchical civic issue categories (e.g., Road/Pothole, Garbage) and subcategories.
10. **`issues`**: Core civic complaints logged with GPS coordinates, title, description, SLA priority, and status.
11. **`issue_attachments`**: Photographs and documents attached to complaints (photo proofs, metadata).
12. **`issue_assignments`**: Assignment audit records linking complaints to workers and assigning officials.
13. **`issue_history`**: Audit trail of status transitions, remarks, timestamps, and actors.
14. **`issue_confirmations`**: Citizen upvotes / confirmations preventing duplicate submissions and boosting priority.
15. **`issue_comments`**: Dialogue and updates between citizens and municipal officials on complaints.
16. **`notifications`**: User-scoped alerts for status updates, assignments, announcements, and SLA breaches.
17. **`announcements`**: Official Panchayat and Admin circulars targeted to specific audiences/wards.
18. **`development_projects`**: Capital infrastructure and rural development projects (RO plants, solar lights, drainage).
19. **`reward_transactions`**: Points earned by citizens for filing verified reports, confirmations, and milestones.
20. **`audit_logs`**: Administrative and operational event auditing for accountability.
21. **`system_settings`**: Global configuration settings (SLA limits, auto-dispatch flags, AI triage rules).

---

## 2. Mermaid Entity Relationship (ER) Diagram

```mermaid
erDiagram
    users ||--o| citizens : "extends"
    users ||--o| workers : "is"
    users ||--o{ notifications : "receives"
    users ||--o{ issue_confirmations : "confirms"
    users ||--o{ issue_comments : "authors"
    users ||--o{ audit_logs : "triggers"
    users ||--o{ reward_transactions : "earns"

    districts ||--o{ mandals : "contains"
    mandals ||--o{ panchayats : "administers"
    panchayats ||--o{ wards : "subdivided into"
    panchayats ||--o{ departments : "contains"
    panchayats ||--o{ development_projects : "manages"
    panchayats ||--o{ announcements : "issues"

    citizens }o--|| wards : "resides in"
    citizens }o--|| panchayats : "belongs to"

    departments ||--o{ workers : "employs"
    departments ||--o{ issues : "assigned to"
    departments ||--o{ development_projects : "executes"

    issue_categories ||--o{ issue_categories : "parent/sub"
    issue_categories ||--o{ issues : "categorizes"

    issues ||--o{ issue_attachments : "has"
    issues ||--o{ issue_assignments : "assigned via"
    issues ||--o{ issue_history : "tracks"
    issues ||--o{ issue_confirmations : "upvoted by"
    issues ||--o{ issue_comments : "discussed in"
    issues ||--o{ reward_transactions : "generates"

    issues }o--|| citizens : "reported by"
    issues }o--|| panchayats : "located in"
    issues }o--|| wards : "ward"
    issues }o--o| workers : "assigned worker"

    workers ||--o{ issue_assignments : "assigned to"

    users {
        uuid id PK
        varchar email UK
        varchar phone
        varchar password_hash
        varchar full_name
        varchar role
        varchar status
        varchar profile_image
        boolean email_verified
        timestamp created_at
        timestamp updated_at
        timestamp last_login_at
    }

    citizens {
        uuid id PK
        uuid user_id FK
        varchar address
        uuid district_id FK
        uuid mandal_id FK
        uuid panchayat_id FK
        uuid ward_id FK
        integer civic_points
    }

    districts {
        uuid id PK
        varchar name UK
        varchar headquarters
        varchar state
    }

    mandals {
        uuid id PK
        uuid district_id FK
        varchar name
        varchar tehsildar
    }

    panchayats {
        uuid id PK
        uuid mandal_id FK
        varchar name
        varchar type
        integer total_wards
        integer population
        varchar president_name
        varchar secretary_name
        varchar status
    }

    wards {
        uuid id PK
        uuid panchayat_id FK
        varchar ward_number
        varchar name
        varchar councilor_name
        integer population
        varchar critical_level
    }

    departments {
        uuid id PK
        uuid panchayat_id FK
        varchar name
        varchar code UK
        varchar description
        varchar head_name
        varchar email
        varchar phone
        integer sla_hours
        varchar status
    }

    workers {
        uuid id PK
        uuid user_id FK
        varchar employee_code UK
        uuid department_id FK
        uuid panchayat_id FK
        varchar designation
        varchar assigned_area
        varchar skills
        varchar availability_status
        integer current_workload
        integer completed_tasks
        numeric rating
    }

    issue_categories {
        uuid id PK
        varchar key UK
        varchar label
        varchar description
        varchar icon
        varchar color
        varchar dept_code
        uuid parent_id FK
        boolean active
    }

    issues {
        uuid id PK
        varchar complaint_number UK
        uuid citizen_id FK
        uuid category_id FK
        varchar subcategory
        varchar title
        text description
        varchar status
        varchar priority
        uuid department_id FK
        uuid panchayat_id FK
        uuid ward_id FK
        varchar ward_name
        double_precision latitude
        double_precision longitude
        varchar address
        varchar landmark
        varchar location_instructions
        varchar photo_url
        varchar resolution_proof_url
        text resolution_remarks
        timestamp resolved_at
        uuid assigned_worker_id FK
        integer confirmations_count
        numeric ai_confidence
        varchar ai_priority
        text ai_risk_assessment
        timestamp reported_at
        timestamp updated_at
    }

    issue_attachments {
        uuid id PK
        uuid issue_id FK
        varchar file_name
        varchar file_url
        varchar content_type
        bigint file_size
        uuid uploaded_by FK
        timestamp created_at
    }

    issue_assignments {
        uuid id PK
        uuid issue_id FK
        uuid worker_id FK
        uuid assigned_by FK
        text assignment_notes
        timestamp assigned_at
        varchar status
    }

    issue_history {
        uuid id PK
        uuid issue_id FK
        varchar previous_status
        varchar new_status
        text remarks
        varchar actor_name
        uuid changed_by FK
        timestamp created_at
    }

    issue_confirmations {
        uuid id PK
        uuid issue_id FK
        uuid user_id FK
        timestamp created_at
    }

    issue_comments {
        uuid id PK
        uuid issue_id FK
        uuid user_id FK
        text message
        varchar visibility
        timestamp created_at
    }

    notifications {
        uuid id PK
        uuid recipient_id FK
        varchar title
        text message
        varchar type
        varchar ticket_id
        uuid related_entity_id
        boolean is_read
        timestamp created_at
    }

    announcements {
        uuid id PK
        uuid panchayat_id FK
        uuid created_by FK
        varchar title
        text content
        varchar target_audience
        varchar category
        varchar priority
        timestamp publish_date
        timestamp expiry_date
        varchar status
        timestamp created_at
    }

    development_projects {
        uuid id PK
        varchar project_code UK
        uuid panchayat_id FK
        uuid department_id FK
        varchar title
        varchar category
        varchar ward_name
        numeric budget_lakhs
        integer progress_percentage
        date start_date
        date expected_end_date
        varchar in_charge
        varchar contractor
        text description
        varchar photo_url
        double_precision latitude
        double_precision longitude
        varchar status
        timestamp created_at
        timestamp updated_at
    }

    reward_transactions {
        uuid id PK
        uuid user_id FK
        integer points
        varchar reason
        uuid related_issue_id FK
        timestamp created_at
    }

    audit_logs {
        uuid id PK
        uuid user_id FK
        varchar action
        varchar entity_type
        varchar entity_id
        text description
        varchar ip_address
        timestamp created_at
    }

    system_settings {
        varchar key PK
        text value
        varchar description
        timestamp updated_at
    }
```

---

## 3. Database Indexes & Performance Design

1. **`issues`**:
   - `idx_issues_complaint_number` (UNIQUE on `complaint_number`)
   - `idx_issues_citizen_id` (Filtered retrieval for Citizen reports)
   - `idx_issues_panchayat_id` (Panchayat multi-tenant isolation)
   - `idx_issues_dept_status` (`department_id, status` composite index for queue processing)
   - `idx_issues_geo` (`latitude, longitude` for spatial proximity matching)
   - `idx_issues_priority_status` (`priority, status, reported_at` for SLA escalation)
2. **`issue_confirmations`**:
   - `uk_issue_confirmations_user_issue` (UNIQUE on `(issue_id, user_id)` to prevent duplicate upvotes)
3. **`notifications`**:
   - `idx_notifications_recipient_read` (`recipient_id, is_read, created_at DESC`)
4. **`workers`**:
   - `idx_workers_dept_panchayat` (`department_id, panchayat_id, availability_status`)
5. **`reward_transactions`**:
   - `idx_rewards_user` (`user_id, created_at DESC`)
6. **`audit_logs`**:
   - `idx_audit_logs_user_date` (`user_id, created_at DESC`)
