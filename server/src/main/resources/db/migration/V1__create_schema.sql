-- ==============================================================================
-- FIXORA Database Schema Migration V1
-- Target: PostgreSQL 16+
-- ==============================================================================

-- 1. Districts
CREATE TABLE IF NOT EXISTS districts (
    id UUID PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    headquarters VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL DEFAULT 'Punjab',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Mandals / Tehsils
CREATE TABLE IF NOT EXISTS mandals (
    id UUID PRIMARY KEY,
    district_id UUID NOT NULL REFERENCES districts(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    tehsildar VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Panchayats / Urban Local Bodies
CREATE TABLE IF NOT EXISTS panchayats (
    id UUID PRIMARY KEY,
    mandal_id UUID NOT NULL REFERENCES mandals(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    type VARCHAR(50) NOT NULL DEFAULT 'Grama Panchayat',
    total_wards INT NOT NULL DEFAULT 8,
    population INT NOT NULL DEFAULT 10000,
    president_name VARCHAR(100),
    secretary_name VARCHAR(100),
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Wards
CREATE TABLE IF NOT EXISTS wards (
    id UUID PRIMARY KEY,
    panchayat_id UUID NOT NULL REFERENCES panchayats(id) ON DELETE CASCADE,
    ward_number VARCHAR(20) NOT NULL,
    name VARCHAR(150) NOT NULL,
    councilor_name VARCHAR(100),
    population INT DEFAULT 5000,
    critical_level VARCHAR(20) DEFAULT 'Low',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Departments
CREATE TABLE IF NOT EXISTS departments (
    id UUID PRIMARY KEY,
    panchayat_id UUID REFERENCES panchayats(id) ON DELETE SET NULL,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    head_name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(30),
    sla_hours INT NOT NULL DEFAULT 24,
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Users
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(30),
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role VARCHAR(50) NOT NULL, -- ROLE_CITIZEN, ROLE_PANCHAYAT_OFFICIAL, ROLE_SUPER_ADMIN, ROLE_DEPARTMENT_OFFICIAL, ROLE_WORKER
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    profile_image VARCHAR(500),
    email_verified BOOLEAN DEFAULT TRUE,
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    designation VARCHAR(100),
    ward VARCHAR(150),
    mandal VARCHAR(150),
    district VARCHAR(150),
    city VARCHAR(150),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP WITH TIME ZONE
);

-- 7. Citizens profile extension
CREATE TABLE IF NOT EXISTS citizens (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    address TEXT,
    district_id UUID REFERENCES districts(id) ON DELETE SET NULL,
    mandal_id UUID REFERENCES mandals(id) ON DELETE SET NULL,
    panchayat_id UUID REFERENCES panchayats(id) ON DELETE SET NULL,
    ward_id UUID REFERENCES wards(id) ON DELETE SET NULL,
    civic_points INT NOT NULL DEFAULT 100,
    impact_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Workers
CREATE TABLE IF NOT EXISTS workers (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    employee_code VARCHAR(50) UNIQUE,
    name VARCHAR(150) NOT NULL,
    mobile VARCHAR(30) NOT NULL,
    photo VARCHAR(500),
    designation VARCHAR(100) NOT NULL,
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    dept_code VARCHAR(50),
    panchayat_id UUID REFERENCES panchayats(id) ON DELETE SET NULL,
    assigned_area VARCHAR(150),
    skills TEXT,
    availability_status VARCHAR(30) NOT NULL DEFAULT 'Available', -- Available, Busy, On Leave
    current_workload INT NOT NULL DEFAULT 0,
    completed_tasks INT NOT NULL DEFAULT 0,
    rating NUMERIC(3, 1) DEFAULT 5.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. Issue Categories & Subcategories
CREATE TABLE IF NOT EXISTS issue_categories (
    id UUID PRIMARY KEY,
    category_key VARCHAR(100) NOT NULL UNIQUE,
    label VARCHAR(150) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    color VARCHAR(30),
    dept_code VARCHAR(50),
    parent_category_id UUID REFERENCES issue_categories(id) ON DELETE SET NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. Core Issues / Complaints
CREATE TABLE IF NOT EXISTS issues (
    id UUID PRIMARY KEY,
    complaint_number VARCHAR(50) NOT NULL UNIQUE,
    citizen_id UUID REFERENCES users(id) ON DELETE SET NULL,
    category_id UUID REFERENCES issue_categories(id) ON DELETE SET NULL,
    category_key VARCHAR(100) NOT NULL,
    subcategory VARCHAR(150),
    custom_other_text VARCHAR(255),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    priority VARCHAR(30) NOT NULL DEFAULT 'MEDIUM',
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    dept_code VARCHAR(50),
    panchayat_id UUID REFERENCES panchayats(id) ON DELETE SET NULL,
    ward_id UUID REFERENCES wards(id) ON DELETE SET NULL,
    ward_name VARCHAR(150),
    mandal_name VARCHAR(150),
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    address TEXT NOT NULL,
    landmark VARCHAR(255),
    location_instructions TEXT,
    photo_url VARCHAR(500),
    additional_photos TEXT, -- JSON array of URLs
    assigned_worker_id UUID REFERENCES workers(id) ON DELETE SET NULL,
    assigned_worker_name VARCHAR(150),
    confirmations_count INT NOT NULL DEFAULT 1,
    ai_confidence NUMERIC(4, 2) DEFAULT 0.95,
    ai_priority VARCHAR(30) DEFAULT 'MEDIUM',
    ai_risk_assessment TEXT,
    resolution_proof_url VARCHAR(500),
    resolution_remarks TEXT,
    resolution_officer_name VARCHAR(150),
    resolved_at TIMESTAMP WITH TIME ZONE,
    reported_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 11. Issue Attachments
CREATE TABLE IF NOT EXISTS issue_attachments (
    id UUID PRIMARY KEY,
    issue_id UUID NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    content_type VARCHAR(100),
    file_size BIGINT,
    uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 12. Issue Assignments
CREATE TABLE IF NOT EXISTS issue_assignments (
    id UUID PRIMARY KEY,
    issue_id UUID NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
    worker_id UUID NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
    assigned_by UUID REFERENCES users(id) ON DELETE SET NULL,
    assignment_notes TEXT,
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(30) NOT NULL DEFAULT 'ASSIGNED'
);

-- 13. Issue History & Timeline
CREATE TABLE IF NOT EXISTS issue_history (
    id UUID PRIMARY KEY,
    issue_id UUID NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
    previous_status VARCHAR(50),
    new_status VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    remarks TEXT,
    actor_name VARCHAR(150),
    changed_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 14. Issue Confirmations (Citizen Upvotes)
CREATE TABLE IF NOT EXISTS issue_confirmations (
    id UUID PRIMARY KEY,
    issue_id UUID NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uk_issue_user_confirmation UNIQUE (issue_id, user_id)
);

-- 15. Issue Comments
CREATE TABLE IF NOT EXISTS issue_comments (
    id UUID PRIMARY KEY,
    issue_id UUID NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    visibility VARCHAR(30) DEFAULT 'PUBLIC',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 16. Notifications
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY,
    recipient_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL DEFAULT 'SYSTEM',
    ticket_id VARCHAR(50),
    related_entity_id UUID,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 17. Announcements
CREATE TABLE IF NOT EXISTS announcements (
    id UUID PRIMARY KEY,
    panchayat_id UUID REFERENCES panchayats(id) ON DELETE SET NULL,
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    target_audience VARCHAR(100) DEFAULT 'ALL_RESIDENTS',
    category VARCHAR(100) DEFAULT 'CIVIC',
    priority VARCHAR(30) DEFAULT 'NORMAL',
    publish_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expiry_date TIMESTAMP WITH TIME ZONE,
    status VARCHAR(30) DEFAULT 'PUBLISHED',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 18. Development Projects
CREATE TABLE IF NOT EXISTS development_projects (
    id UUID PRIMARY KEY,
    project_code VARCHAR(50) NOT NULL UNIQUE,
    panchayat_id UUID REFERENCES panchayats(id) ON DELETE SET NULL,
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    ward_name VARCHAR(150),
    budget_lakhs NUMERIC(10, 2) NOT NULL DEFAULT 0.0,
    progress_percentage INT NOT NULL DEFAULT 0,
    start_date DATE,
    expected_end_date DATE,
    in_charge VARCHAR(150),
    contractor VARCHAR(150),
    description TEXT,
    photo_url VARCHAR(500),
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    status VARCHAR(50) NOT NULL DEFAULT 'PROPOSED', -- PROPOSED, APPROVED, IN_PROGRESS, COMPLETED
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 19. Rewards & Civic Points Transaction History
CREATE TABLE IF NOT EXISTS reward_transactions (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    points INT NOT NULL,
    reason VARCHAR(255) NOT NULL,
    related_issue_id UUID REFERENCES issues(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 20. Audit Logs
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id VARCHAR(100),
    description TEXT,
    ip_address VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 21. System Settings
CREATE TABLE IF NOT EXISTS system_settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value TEXT NOT NULL,
    description VARCHAR(255),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ==============================================================================
-- INDEXES FOR SCALE & HIGH-CONCURRENCY QUERYING
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_issues_citizen ON issues(citizen_id);
CREATE INDEX IF NOT EXISTS idx_issues_panchayat ON issues(panchayat_id);
CREATE INDEX IF NOT EXISTS idx_issues_status ON issues(status);
CREATE INDEX IF NOT EXISTS idx_issues_dept ON issues(dept_code);
CREATE INDEX IF NOT EXISTS idx_issues_geo ON issues(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient ON notifications(recipient_id, is_read, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_rewards_user ON reward_transactions(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_projects_panchayat ON development_projects(panchayat_id, status);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs(created_at DESC);
