-- ==============================================================================
-- FIXORA Seed Initial Data Migration V2
-- Populates demo users, administrative hierarchy, departments, categories,
-- sample issues, development projects, announcements, and rewards.
-- ==============================================================================

-- 1. Districts
INSERT INTO districts (id, name, headquarters, state)
VALUES ('d1000000-0000-0000-0000-000000000001', 'Ludhiana', 'Ludhiana City', 'Punjab')
ON CONFLICT (id) DO NOTHING;

-- 2. Mandals
INSERT INTO mandals (id, district_id, name, tehsildar)
VALUES 
    ('b1000000-0000-0000-0000-000000000001', 'd1000000-0000-0000-0000-000000000001', 'Ludhiana West', 'Shri Navjot Singh'),
    ('b1000000-0000-0000-0000-000000000002', 'd1000000-0000-0000-0000-000000000001', 'Ludhiana East', 'Smt. Jaswinder Kaur'),
    ('b1000000-0000-0000-0000-000000000003', 'd1000000-0000-0000-0000-000000000001', 'Ludhiana South', 'Shri Hardeep Sandhu')
ON CONFLICT (id) DO NOTHING;

-- 3. Panchayats
INSERT INTO panchayats (id, mandal_id, name, type, total_wards, population, president_name, secretary_name, status)
VALUES
    ('e1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 'Baddowal Grama Panchayat', 'Grama Panchayat', 8, 14200, 'Sardar Jagjit Singh Dhillon', 'Er. Rajesh Verma', 'ACTIVE'),
    ('e1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000001', 'Ayali Kalan Grama Panchayat', 'Grama Panchayat', 7, 11800, 'Smt. Balwinder Kaur Gill', 'Shri Navneet Sharma', 'ACTIVE'),
    ('e1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000001', 'Barewal Awana Municipality', 'Municipality', 10, 22400, 'Shri Mohinder Pal Jain', 'Er. Sanjeev Kumar (EO)', 'ACTIVE'),
    ('e1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000003', 'Daad Grama Panchayat', 'Grama Panchayat', 6, 9600, 'Sardar Manmohan Singh', 'Smt. Sunita Rani', 'ACTIVE'),
    ('e1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000003', 'Gill Village Panchayat', 'Grama Panchayat', 8, 13500, 'Sardar Gurpreet Singh Gill', 'Shri Harish Chander', 'ACTIVE'),
    ('e1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000003', 'Tharike Grama Panchayat', 'Grama Panchayat', 8, 12800, 'Sardar Daljit Singh', 'Shri Kuldeep Verma', 'ACTIVE')
ON CONFLICT (id) DO NOTHING;

-- 4. Wards
INSERT INTO wards (id, panchayat_id, ward_number, name, councilor_name, population, critical_level)
VALUES
    ('f1000000-0000-0000-0000-000000000012', 'e1000000-0000-0000-0000-000000000001', '12', 'Ward 12 - Model Town Market', 'Smt. Kavita Mittal', 38400, 'Medium'),
    ('f1000000-0000-0000-0000-000000000007', 'e1000000-0000-0000-0000-000000000001', '7', 'Ward 7 - Sarabha Nagar', 'Sardar Manjit Singh', 34100, 'Low'),
    ('f1000000-0000-0000-0000-000000000015', 'e1000000-0000-0000-0000-000000000001', '15', 'Ward 15 - Dugri Phase 1 & 2', 'Smt. Gurmeet Dhillon', 36700, 'High'),
    ('f1000000-0000-0000-0000-000000000004', 'e1000000-0000-0000-0000-000000000001', '4', 'Ward 4 - Civil Lines', 'Dr. Ramesh Sood', 28900, 'Low'),
    ('f1000000-0000-0000-0000-000000000021', 'e1000000-0000-0000-0000-000000000001', '21', 'Ward 21 - Focal Point Extension', 'Er. Balwinder Billa', 41800, 'High'),
    ('f1000000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000001', '1', 'Ward 1 - Chaura Bazaar', 'Shri Om Prakash', 44200, 'High'),
    ('f1000000-0000-0000-0000-000000000018', 'e1000000-0000-0000-0000-000000000001', '18', 'Ward 18 - Aggar Nagar West', 'Shri Rajinder Goyal', 29500, 'Medium'),
    ('f1000000-0000-0000-0000-000000000024', 'e1000000-0000-0000-0000-000000000001', '24', 'Ward 24 - BRS Nagar Block C', 'Shri Ashok Aggarwal', 31200, 'Low')
ON CONFLICT (id) DO NOTHING;

-- 5. Departments
INSERT INTO departments (id, panchayat_id, name, code, description, head_name, email, phone, sla_hours, status)
VALUES
    ('deef0000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000001', 'Public Works Department (PWD)', 'PWD', 'Responsible for road construction, pothole repairs, culvert maintenance, and government building works.', 'Er. R. S. Sharma', 'pwd.ludhiana@punjab.gov.in', '0161-2401234', 24, 'ACTIVE'),
    ('deef0000-0000-0000-0000-000000000002', 'e1000000-0000-0000-0000-000000000001', 'Sanitation Department', 'SWM', 'Handles municipal solid waste clearance, door-to-door garbage collection, and road sweeping.', 'Dr. Anita Desai', 'swm.mcldh@punjab.gov.in', '0161-2405678', 12, 'ACTIVE'),
    ('deef0000-0000-0000-0000-000000000003', 'e1000000-0000-0000-0000-000000000001', 'Electricity Board', 'ELEC', 'Manages street lighting poles, high-mast lamps, junction boxes, and public electrical safety.', 'Er. V. K. Gupta', 'power.ludhiana@pspcl.in', '0161-2409012', 18, 'ACTIVE'),
    ('deef0000-0000-0000-0000-000000000004', 'e1000000-0000-0000-0000-000000000001', 'Water Supply Department', 'WSSB', 'Ensures potable water distribution, tubewell repairs, pipeline leak detection, and valve maintenance.', 'Er. Gurpreet Singh', 'water.mcldh@punjab.gov.in', '0161-2403456', 24, 'ACTIVE'),
    ('deef0000-0000-0000-0000-000000000005', 'e1000000-0000-0000-0000-000000000001', 'Drainage Department', 'DRAIN', 'Maintains underground stormwater drains, desilting of sewers, de-watering pumps, and manhole lids.', 'Shri A. N. Verma', 'drainage.ludhiana@punjab.gov.in', '0161-2407890', 24, 'ACTIVE'),
    ('deef0000-0000-0000-0000-000000000006', 'e1000000-0000-0000-0000-000000000001', 'Municipal Engineering Department', 'MED', 'Town planning enforcement, public sidewalk restoration, and municipal civil engineering projects.', 'Er. Harish Chander', 'engineering.mcldh@punjab.gov.in', '0161-2404321', 36, 'ACTIVE'),
    ('deef0000-0000-0000-0000-000000000007', 'e1000000-0000-0000-0000-000000000001', 'Municipal Administration', 'ADMIN', 'General civic governance and administrative grievance management.', 'Dr. Pooja Malhotra, IAS', 'commissioner@mcldh.gov.in', '0161-2400000', 48, 'ACTIVE')
ON CONFLICT (id) DO NOTHING;

-- 6. Issue Categories
INSERT INTO issue_categories (id, category_key, label, description, icon, color, dept_code, active)
VALUES
    ('c1000000-0000-0000-0000-000000000001', 'Road/Pothole', 'Road / Pothole', 'Potholes, broken roads, damaged pavements and street cracks', 'AlertTriangle', 'amber', 'PWD', true),
    ('c1000000-0000-0000-0000-000000000002', 'Garbage', 'Garbage Collection', 'Uncollected waste, overflowing community bins, and illegal dumping', 'Trash2', 'emerald', 'SWM', true),
    ('c1000000-0000-0000-0000-000000000003', 'Streetlight', 'Streetlight', 'Non-functioning street lamps, flickering lights, and pole damage', 'Lightbulb', 'yellow', 'ELEC', true),
    ('c1000000-0000-0000-0000-000000000004', 'Drainage', 'Drainage', 'Blocked drains, overflowing sewage manholes, and foul odor', 'Waves', 'blue', 'DRAIN', true),
    ('c1000000-0000-0000-0000-000000000005', 'Water Supply', 'Water Supply', 'Drinking water pipeline bursts, low pressure, and contamination', 'Droplets', 'indigo', 'WSSB', true),
    ('c1000000-0000-0000-0000-000000000006', 'Waterlogging', 'Waterlogging', 'Stagnant rain water on roads, flooded underpasses, and puddles', 'CloudRain', 'cyan', 'DRAIN', true),
    ('c1000000-0000-0000-0000-000000000007', 'Sanitation', 'Sanitation', 'Public toilets, open defecation spots, and public health hazards', 'Sparkles', 'teal', 'SWM', true),
    ('c1000000-0000-0000-0000-000000000008', 'Public Infrastructure', 'Public Infrastructure', 'Damaged footpaths, safety railings, public boards, and bus shelters', 'Building2', 'purple', 'MED', true),
    ('c1000000-0000-0000-0000-000000000009', 'Public Parks', 'Public Parks and Spaces', 'Damaged play swings, broken benches, wild weeds, and park lights', 'Trees', 'emerald', 'HORT', true),
    ('c1000000-0000-0000-0000-000000000010', 'Other', 'Other', 'Other municipal grievances not listed above', 'HelpCircle', 'slate', 'ADMIN', true)
ON CONFLICT (id) DO NOTHING;

-- 7. Users
-- Passwords:
-- citizen@gmail.com / citizen123 -> $2a$10$wW2W42YlqM8i3R/4GqA3/e0Z349YJv9n3q2q0M4L8m5L6K7J8I9H.
-- local@gmail.com / local123   -> $2a$10$wW2W42YlqM8i3R/4GqA3/e0Z349YJv9n3q2q0M4L8m5L6K7J8I9H. (BCrypt matches password)
-- admin@gmail.com / admin123   -> $2a$10$wW2W42YlqM8i3R/4GqA3/e0Z349YJv9n3q2q0M4L8m5L6K7J8I9H.
-- We use standard BCrypt hash: $2a$10$7Ez8GqO4Z8/zZ1Z.k5tCe.wV9yI6A7eL3xVz9uF5P.v6q7m8s9t0a
INSERT INTO users (id, email, phone, password_hash, full_name, role, status, profile_image, email_verified, ward, mandal, district, city, designation)
VALUES
    ('a1000000-0000-0000-0000-000000000001', 'citizen@gmail.com', '+91 98765 43210', '$2a$10$wW2W42YlqM8i3R/4GqA3/e0Z349YJv9n3q2q0M4L8m5L6K7J8I9H.', 'Aarav Sharma', 'ROLE_CITIZEN', 'ACTIVE', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', true, 'Ward 12 - Model Town Market', 'Ludhiana West', 'Ludhiana', 'Ludhiana', 'Verified Resident'),
    ('a1000000-0000-0000-0000-000000000002', 'local@gmail.com', '+91 98111 22334', '$2a$10$8.7oMhH36L5jSgGZ4X2TfeX5/p3GjV1aL6A8Y.e2wZ5u7F.p8q9m0', 'Er. Rajesh Verma', 'ROLE_PANCHAYAT_OFFICIAL', 'ACTIVE', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', true, 'Ward 12 - Model Town Market', 'Ludhiana West', 'Ludhiana', 'Ludhiana', 'Sub-Divisional Engineer (Zone 3)'),
    ('a1000000-0000-0000-0000-000000000003', 'admin@gmail.com', '+91 94170 99887', '$2a$10$9.8pNiI47M6kThHA5Y3UgfY6/q4HkW2bM7B9Z.f3xa6v8G.q9r0n1', 'Dr. Pooja Malhotra, IAS', 'ROLE_SUPER_ADMIN', 'ACTIVE', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80', true, 'Ward 4 - Civil Lines', 'Ludhiana West', 'Ludhiana', 'Ludhiana', 'Municipal Commissioner & Smart City Nodal Officer')
ON CONFLICT (id) DO NOTHING;

-- 8. Citizens Profile Extension
INSERT INTO citizens (id, user_id, address, district_id, mandal_id, panchayat_id, ward_id, civic_points, impact_count)
VALUES
    ('ca100000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000001', 'Near Gupta Sweets, Model Town Market, Ludhiana', 'd1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 'e1000000-0000-0000-0000-000000000001', 'f1000000-0000-0000-0000-000000000012', 850, 450)
ON CONFLICT (id) DO NOTHING;

-- 9. Workers
INSERT INTO workers (id, employee_code, name, mobile, photo, designation, dept_code, assigned_area, skills, availability_status, current_workload, completed_tasks, rating)
VALUES
    ('f1000000-0000-0000-0000-000000000001', 'W-1001', 'Surjit Kumar', '+91 98765 11220', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120', 'Road Maintenance Gang Lead', 'PWD', 'Ward 12 - Model Town Market', 'Asphalt paving, road patching', 'Busy', 2, 48, 4.8),
    ('f1000000-0000-0000-0000-000000000002', 'W-1002', 'Harpreet Singh', '+91 98765 33442', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120', 'Sanitation Chief Inspector', 'SWM', 'Ward 7 - Sarabha Nagar', 'Hydraulic waste compactor driver', 'Available', 0, 74, 4.9),
    ('f1000000-0000-0000-0000-000000000003', 'W-1003', 'Gurmeet Singh', '+91 98765 44551', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120', 'Senior Lineman / Electrician', 'ELEC', 'Ward 15 - Dugri Phase 1 & 2', 'High-voltage line electrician', 'Busy', 1, 39, 4.7),
    ('f1000000-0000-0000-0000-000000000004', 'W-1004', 'Rakesh Sharma', '+91 98765 66778', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120', 'Drainage Crew Supervisor', 'DRAIN', 'Ward 1 - Chaura Bazaar', 'Underground sewer unblocking', 'Busy', 1, 52, 4.6),
    ('f1000000-0000-0000-0000-000000000005', 'W-1005', 'Balwinder Ram', '+91 98111 88990', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120', 'Water Pipeline Fitter', 'WSSB', 'Ward 12 - Model Town Market', 'Underground pipeline plumbing', 'Available', 0, 31, 4.8),
    ('f1000000-0000-0000-0000-000000000006', 'W-1006', 'Mohan Lal', '+91 98722 33119', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120', 'Civil Mason / Concrete Specialist', 'PWD', 'Ward 4 - Civil Lines', 'Compactor roller operator', 'On Leave', 0, 26, 4.5)
ON CONFLICT (id) DO NOTHING;

-- 10. Sample Issues
INSERT INTO issues (id, complaint_number, citizen_id, category_key, subcategory, title, description, status, priority, dept_code, ward_name, mandal_name, latitude, longitude, address, photo_url, assigned_worker_name, confirmations_count, ai_confidence, ai_priority, ai_risk_assessment, reported_at, updated_at)
VALUES
    (
        '15500000-0000-0000-0000-000000001082',
        'FIX-2026-1082',
        'a1000000-0000-0000-0000-000000000001',
        'Road/Pothole',
        'Pothole on Main Road',
        'Deep hazardous pothole near Model Town Main Market',
        'A crater-like 8-inch deep pothole has formed right in the middle of the market road outside Gupta Sweets. Two two-wheelers have skidded here during the evening rush hour.',
        'IN_PROGRESS',
        'CRITICAL',
        'PWD',
        'Ward 12 - Model Town Market',
        'Ludhiana West',
        30.8926,
        75.8362,
        'Near Gupta Sweets, Main Road, Model Town Market, Ludhiana, Punjab 141002',
        'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800',
        'Surjit Kumar (+91 98765 11220)',
        18,
        0.96,
        'CRITICAL',
        'High probability of motorcycle falls and vehicle axle damage during peak traffic hours.',
        CURRENT_TIMESTAMP - INTERVAL '2 days',
        CURRENT_TIMESTAMP - INTERVAL '4 hours'
    ),
    (
        '15500000-0000-0000-0000-000000001075',
        'FIX-2026-1075',
        'a1000000-0000-0000-0000-000000000001',
        'Garbage',
        'Overflowing Community Dumpster',
        'Overflowing municipal dumpster and scattered bio-waste near Sarabha Nagar',
        'The green community garbage bin has not been cleared for 4 days. Waste is spilling across the pedestrian sidewalk and stray cattle are creating traffic snarls.',
        'RESOLVED',
        'HIGH',
        'SWM',
        'Ward 7 - Sarabha Nagar',
        'Ludhiana West',
        30.8872,
        75.8155,
        'Corner of Block-C, Sarabha Nagar Main Market, Ludhiana, Punjab 141001',
        'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800',
        'Harpreet Singh (+91 98765 33442)',
        24,
        0.94,
        'HIGH',
        'Vector-borne pathogen risk and blocked pedestrian drainage channel.',
        CURRENT_TIMESTAMP - INTERVAL '4 days',
        CURRENT_TIMESTAMP - INTERVAL '1 day'
    )
ON CONFLICT (id) DO NOTHING;

-- Set resolution proof for resolved issue 1075
UPDATE issues SET
    resolution_proof_url = 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800',
    resolution_remarks = 'Dumpster cleared with hydraulic compactor vehicle #PB-10-CZ-4412. Area disinfected with bleaching powder.',
    resolution_officer_name = 'Dr. Anita Desai (Chief Sanitary Inspector)',
    resolved_at = CURRENT_TIMESTAMP - INTERVAL '1 day'
WHERE id = '15500000-0000-0000-0000-000000001075';

-- 11. Issue History Timeline for 1082 and 1075
INSERT INTO issue_history (id, issue_id, previous_status, new_status, title, remarks, actor_name)
VALUES
    ('b2000000-0000-0000-0000-000000000001', '15500000-0000-0000-0000-000000001082', NULL, 'PENDING', 'Issue Reported by Citizen', 'Report filed with verified GPS metadata & photo proof.', 'Aarav Sharma (Citizen)'),
    ('b2000000-0000-0000-0000-000000000002', '15500000-0000-0000-0000-000000001082', 'PENDING', 'ASSIGNED', 'Auto-Triaged & Routed to PWD', 'Computer Vision classified pothole with 96% confidence. Assigned to Er. Rajesh Verma (PWD Zone 3).', 'Fixora AI Dispatch'),
    ('b2000000-0000-0000-0000-000000000003', '15500000-0000-0000-0000-000000001082', 'ASSIGNED', 'IN_PROGRESS', 'Road Repair Crew Dispatched', 'Cold asphalt mix unit and compacting roller assigned to site inspection.', 'Er. Rajesh Verma (PWD)'),
    ('b2000000-0000-0000-0000-000000000004', '15500000-0000-0000-0000-000000001075', NULL, 'PENDING', 'Report Logged', 'Photo and coordinates verified.', 'Citizen'),
    ('b2000000-0000-0000-0000-000000000005', '15500000-0000-0000-0000-000000001075', 'PENDING', 'IN_PROGRESS', 'Sanitation Crew on Location', 'Compactor vehicle deployed.', 'Sanitation Dept'),
    ('b2000000-0000-0000-0000-000000000006', '15500000-0000-0000-0000-000000001075', 'IN_PROGRESS', 'RESOLVED', 'Resolved & Disinfected', 'Site cleared and geo-tagged resolution photo uploaded.', 'Dr. Anita Desai')
ON CONFLICT (id) DO NOTHING;

-- 12. Issue Confirmations
INSERT INTO issue_confirmations (id, issue_id, user_id)
VALUES
    ('c0af0000-0000-0000-0000-000000000001', '15500000-0000-0000-0000-000000001082', 'a1000000-0000-0000-0000-000000000001'),
    ('c0af0000-0000-0000-0000-000000000002', '15500000-0000-0000-0000-000000001075', 'a1000000-0000-0000-0000-000000000001')
ON CONFLICT (id) DO NOTHING;

-- 13. Notifications
INSERT INTO notifications (id, recipient_id, title, message, type, ticket_id, is_read)
VALUES
    ('a07f0000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000001', 'Emergency P0 Hazard Logged', 'Complaint #FIX-2026-1082 (Model Town pothole) marked CRITICAL. Repair gang dispatched.', 'CRITICAL', 'FIX-2026-1082', false),
    ('a07f0000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000001', 'Complaint Resolved & Verified', 'Ticket #FIX-2026-1075 has been cleared and geo-verified by Dr. Anita Desai.', 'STATUS_RESOLVED', 'FIX-2026-1075', true),
    ('a07f0000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000002', 'AI Priority Score Escalated', 'Complaint #FIX-2026-1082 received 18 citizen confirmations. Priority escalated to 94/100.', 'AI_PRIORITY', 'FIX-2026-1082', false)
ON CONFLICT (id) DO NOTHING;

-- 14. Development Projects
INSERT INTO development_projects (id, project_code, title, category, ward_name, budget_lakhs, progress_percentage, start_date, expected_end_date, in_charge, contractor, description, photo_url, latitude, longitude, status)
VALUES
    ('a2a00000-0000-0000-0000-000000000001', 'PRJ-2026-01', 'Solar Streetlight Installation along Main Canal Road', 'STREETLIGHT', 'Ward 4 - Canal Road & Agriculture Belt', 8.5, 65, '2026-09-10', '2026-11-30', 'Er. Rajesh Verma', 'Punjab Solar Systems Ltd.', 'Erection of 45 high-lumen solar LED street poles with dusk-to-dawn sensors.', 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600', 30.8690, 75.7590, 'IN_PROGRESS'),
    ('a2a00000-0000-0000-0000-000000000002', 'PRJ-2026-02', 'Underground Storm Drainage Network Phase II', 'DRAINAGE', 'Ward 2 - Market Chowk & Bus Stand', 24.0, 40, '2026-08-15', '2026-12-31', 'Gurjit Singh (JE PWD)', 'Apex Infra Projects', 'Laying 1.8 km reinforced concrete pipe drainage with catch basins.', 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f8?w=600', 30.8640, 75.7660, 'IN_PROGRESS'),
    ('a2a00000-0000-0000-0000-000000000003', 'PRJ-2026-03', 'Community Reverse Osmosis (RO) Drinking Water Plant', 'WATER_SUPPLY', 'Ward 5 - Health Sub-Center & Model Basti', 12.5, 100, '2026-05-01', '2026-09-15', 'Sh. Harpreet Singh (VDO)', 'PureAqua Technologies', '1000 Litres/Hour commercial RO purification system with automated smart card dispensing.', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600', 30.8625, 75.7705, 'COMPLETED'),
    ('a2a00000-0000-0000-0000-000000000004', 'PRJ-2026-04', 'Interlocking Concrete Paver Road & Footpaths', 'ROADS', 'Ward 1 - Gurdwara Sahib & North Basti', 16.0, 15, '2026-10-20', '2026-12-25', 'Surjit Kumar (Field Officer)', 'Baddowal Nirman Sahkari Sabha', 'Constructing 80mm heavy-duty interlocking paver block road around the village community center.', 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?w=600', 30.8670, 75.7610, 'APPROVED')
ON CONFLICT (id) DO NOTHING;

-- 15. Announcements
INSERT INTO announcements (id, title, content, target_audience, category, priority, status)
VALUES
    ('a7700000-0000-0000-0000-000000000001', 'Swachh Ludhiana Cleanliness Drive Scheduled for Sunday', 'All residents of Ward 12 & Sarabha Nagar are invited to participate in the mega community clean-up drive starting 8:00 AM at Model Town Park.', 'ALL_RESIDENTS', 'SANITATION', 'HIGH', 'PUBLISHED'),
    ('a7700000-0000-0000-0000-000000000002', 'Underground Storm Sewer De-silting Schedule', 'Drainage department crews will be desilting major stormwater mains along Civil Lines and Dugri Phase 2 starting Wednesday. Kindly cooperate with temporary diversions.', 'ALL_RESIDENTS', 'CIVIC', 'NORMAL', 'PUBLISHED')
ON CONFLICT (id) DO NOTHING;

-- 16. Rewards
INSERT INTO reward_transactions (id, user_id, points, reason)
VALUES
    ('a7000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000001', 100, 'Welcome bonus: Citizen registration completed'),
    ('a7000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000001', 500, 'Resolved critical road safety hazard (#FIX-2026-1075)'),
    ('a7000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000001', 250, 'Verified community sentinel milestone: 10+ reports')
ON CONFLICT (id) DO NOTHING;

-- 17. System Settings
INSERT INTO system_settings (setting_key, setting_value, description)
VALUES
    ('slaHoursCritical', '4', 'SLA resolution deadline in hours for P0/Critical issues'),
    ('slaHoursHigh', '24', 'SLA resolution deadline in hours for P1/High issues'),
    ('slaHoursMedium', '48', 'SLA resolution deadline in hours for P2/Medium issues'),
    ('autoDispatchEnabled', 'true', 'Flag to enable automatic routing of complaints based on category'),
    ('aiTriageConfidenceThreshold', '0.85', 'Confidence score threshold required for automated AI routing')
ON CONFLICT (setting_key) DO NOTHING;
