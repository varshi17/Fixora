# FIXORA Remaining Backend Tasks & Audit Report

**Date of Audit:** November 12, 2026  
**Audited Stack:** Java 21 LTS, Spring Boot 3.3.5, Spring Security 6, PostgreSQL 16, React 18  

---

## 1. Feature Classification Matrix

| Domain Module | Feature / Endpoint | Current Status | Description / Gap Identified |
|---|---|---|---|
| **Worker Management** | Worker Enrollment by Officials | **PARTIAL** | Officials can create workers in `panchayats` and `departments`, but workers cannot be linked to user accounts for personal login. |
| **Worker Management** | Worker Self-Service Portal (`/api/worker/**`) | **MISSING** | No dedicated endpoints for authenticated workers to view their own task dashboard, assigned orders, or history. |
| **Worker Management** | Accept / Reject Work Order | **MISSING** | Workers cannot accept or reject dispatched assignments with rejection reasons. |
| **Worker Management** | Task Status Progression & Photo Upload | **PARTIAL** | Generic status update exists, but worker-specific completion with resolution photo and remarks verification is missing. |
| **Worker Management** | Worker Performance Metrics | **PARTIAL** | Worker entities have `completedTasks` and `rating`, but live calculation and leaderboard updates are not fully automated. |
| **Issue Workflow** | Submission & GPS Tagging | **COMPLETE** | Formats ticket number `FIX-2026-XXXX`, tags coordinates, routes department, creates timeline history. |
| **Issue Workflow** | Department & Panchayat Review | **COMPLETE** | Officials can review, filter, and prioritize tickets in their desks. |
| **Issue Workflow** | Assignment Entity Tracking | **PARTIAL** | `Issue` table is updated with assigned worker, but `IssueAssignment` entity records are not persisted. |
| **Issue Workflow** | State Transition Validation Rules | **PARTIAL** | Current service accepts any new status without validating permitted state machine transitions (e.g. `PENDING` -> `ASSIGNED` -> `IN_PROGRESS` -> `RESOLVED` -> `CLOSED`). |
| **Issue Workflow** | Citizen Complaint Reopening & Closure | **PARTIAL** | Citizens cannot reopen an unsatisfactorily resolved complaint or mark a resolved issue as officially `CLOSED`. |
| **Issue Workflow** | Audit & History Logging | **COMPLETE** | Every status update creates an immutable `IssueHistory` record with actor name and remarks. |
| **Rewards & Confirmations**| Citizen Upvotes & Confirmations | **COMPLETE** | Prevents duplicate upvotes via composite key and repository verification; toggles count accurately. |
| **Rewards & Confirmations**| Reward Transaction Ledger | **COMPLETE** | `RewardTransaction` records points for reporting (+50) and upvoting (+10). |
| **Rewards & Confirmations**| Dynamic Badge & Milestone Allocation| **PARTIAL** | Static badge list returned; needs dynamic calculation based on points thresholds (e.g., Bronze, Silver, Gold Civic Guardian). |
| **Rewards & Confirmations**| Duplicate Reward Protection | **PARTIAL** | Needs an explicit idempotency check so citizens do not receive multiple rewards for toggling confirmations on and off. |
| **Panchayat Management** | Village Overview & Demographics | **PARTIAL** | Demographics are static maps; should calculate live counts from registered citizens, active issues, and infrastructure. |
| **Panchayat Management** | Ward & Priority Queue | **COMPLETE** | Prioritizes `CRITICAL` issues with SLA compliance ordering. |
| **Panchayat Management** | Infrastructure Projects CRUD | **COMPLETE** | Supports full CRUD with progress tracking, budgets, contractors, and photos. |
| **Panchayat Management** | Panchayat Announcements CRUD | **COMPLETE** | Supports full publish, list, and delete workflow. |
| **Panchayat Management** | Panchayat Performance Analytics | **PARTIAL** | Reports endpoint contains hardcoded KPI maps and category distribution numbers. |
| **Panchayat Management** | Panchayat Jurisdiction Isolation | **PARTIAL** | Officials should be strictly bounded to complaints matching their assigned Panchayat ID. |
| **Department Management**| Department Dashboard | **COMPLETE** | Real-time counts of total, pending, critical, in-progress, and resolved complaints. |
| **Department Management**| Worker Roster Management | **COMPLETE** | Create, update, toggle status, and delete field workers. |
| **Department Management**| Department Performance Analytics | **PARTIAL** | `getReportsAnalytics()` contains hardcoded historical month trends and satisfaction scores. |
| **Super Admin** | User & Citizen Management | **COMPLETE** | List, add, update, and toggle active status across all platform accounts. |
| **Super Admin** | Administrative Hierarchy | **COMPLETE** | State -> District -> Mandal -> Panchayat -> Ward management. |
| **Super Admin** | Category Management | **COMPLETE** | Issue category and subcategory creation and updates. |
| **Super Admin** | Emergency Escalation & Reassignment| **COMPLETE** | Allows Admin to escalate any issue to `CRITICAL` or reassign department jurisdiction. |
| **Super Admin** | System Settings & Audit Logs | **COMPLETE** | Key-value settings persistence and immutable audit logs. |
| **Super Admin** | Real Database Analytics | **PARTIAL** | Baseline offsets (`+3840`, `+4880`) were used; metrics should be computed purely from database state. |
| **Public Transparency** | Public Issues & Map Feed | **COMPLETE** | Sanitized issues without citizen PII (names masked, phone/email stripped). |
| **Public Transparency** | Public KPI Summary | **COMPLETE** | Public resolution rates and active projects feed. |
| **Notifications** | User-Scoped Notification Center | **COMPLETE** | Isolated by `recipient_id`, with unread counts, single mark-as-read, and mark-all-as-read. |
| **AI Triage Engine** | Rule-Based Computer Vision Routing | **PARTIAL** | Working rule-based heuristic engine, but must explicitly label itself as "Rule-based Civic Triage" rather than simulated ML predictions. |
| **API Endpoints** | Global `/api/workers` Route | **BUG** | `userApi.js` calls `GET /api/workers`, which returned 404 because worker endpoints were nested under `/api/department` and `/api/panchayat`. |
| **Data Consistency** | Worker Entity vs Frontend Naming | **BUG** | Frontend expects `w.status` and `w.taskCompletionCount`, while entity has `availabilityStatus` and `completedTasks`. |

---

## 2. Action Plan

1. **Step 1: Fix Worker Domain & Create Worker Portal (`com.fixora.worker`)**
   - Create `WorkerDto` exposing both `status` and `availabilityStatus`, `taskCompletionCount` and `completedTasks`.
   - Implement `GET /api/workers` for cross-department worker lookups.
   - Create `WorkerController` and `WorkerService` supporting `/api/worker/**` for worker dashboard, assignments, accept/reject, work order updates, and completion photo uploads.
   - Implement worker assignment persistence in `IssueAssignmentRepository`.

2. **Step 2: Complete Issue Workflow State Machine (`com.fixora.issue`)**
   - Implement valid status transitions:
     - `PENDING` -> `ASSIGNED` / `UNDER_REVIEW` / `REJECTED`
     - `ASSIGNED` -> `IN_PROGRESS` (upon worker acceptance)
     - `IN_PROGRESS` -> `RESOLVED` (upon completion proof submission)
     - `RESOLVED` -> `CLOSED` (verified by citizen/admin) or `REOPENED` (if unresolved)
   - Add citizen endpoints for `POST /api/issues/{id}/close` and `POST /api/issues/{id}/reopen`.
   - Prevent duplicate reward allocation on repeated upvote toggling.
   - Calculate citizen badge milestones dynamically based on lifetime civic points.

3. **Step 3: Replace Hardcoded Analytics with Live Database Calculations**
   - Update `DashboardService`, `PanchayatService`, and `DepartmentController` to compute real month trends, category distributions, and SLA metrics from database records.
   - Ensure the AI triage service explicitly labels its risk assessment as "Rule-based Computer Vision Heuristic Engine".

4. **Step 4: Expand Automated Tests**
   - Write comprehensive unit and integration tests covering Worker operations, valid status transitions, complaint reopening, duplicate reward prevention, and data isolation.
   - Run Maven test suite and verify 100% pass rate.

5. **Step 5: Update Documentation**
   - Update `docs/API_DOCUMENTATION.md`, `docs/FRONTEND_BACKEND_API_MAPPING.md`, and `server/README.md`.
