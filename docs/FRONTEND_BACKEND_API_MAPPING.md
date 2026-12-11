# FIXORA – Frontend-to-Backend API Integration Audit & Contract Specification

This document provides a comprehensive audit of all frontend API modules in `client/src/api/`, their current execution status (Axios HTTP vs. LocalStorage mock only), expected request/response payloads, roles, and mapped Spring Boot endpoints.

---

## 1. Authentication Module (`authApi.js`)

| Frontend Function | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components / Pages | Role Required | Status in Frontend | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|---|
| `login` | `POST` | `/api/auth/login` | `{ email, password, role }` | None | `{ token, user: { id, name, email, role, phone, ward, mandal, district, city, status, avatar, stats, badges, department, deptCode, designation } }` | `LoginPage`, `CitizenLoginPage`, `LocalLoginPage`, `AdminLoginPage` | Public / Anonymous | Has Axios branch | `POST /api/auth/login` |
| `register` | `POST` | `/api/auth/register` | `{ name, email, phone, password, ward, mandal, district }` | None | `{ token, user: { id, name, email, role: 'citizen', ... } }` | `RegisterPage` | Public / Anonymous | Has Axios branch | `POST /api/auth/register` |
| `guestLogin` | `POST` | `/api/auth/guest` | None | None | `{ token, user: { id, name: 'Guest Citizen', role: 'citizen', isGuest: true, ... } }` | `LoginPage`, `CitizenLoginPage` | Public / Anonymous | **Mock-only** | `POST /api/auth/guest` |
| `getProfile` | `GET` | `/api/auth/me` | None | None | `{ id, name, email, role, phone, ward, mandal, district, city, stats, badges, ... }` | `ProfileSettingsPage`, `LocalProfilePage` | Any Authenticated | Has Axios branch | `GET /api/auth/me` |
| `updateProfile` | `PUT` | `/api/auth/profile` | `{ name, phone, ward, address, avatar, ... }` | None | `{ id, name, email, role, ... }` (Updated user) | `ProfileSettingsPage`, `LocalProfilePage` | Any Authenticated | Has Axios branch | `PUT /api/auth/profile` |
| *Refresh Token* | `POST` | `/api/auth/refresh` | `{ refreshToken }` or Cookie | None | `{ token, refreshToken }` | Axios Interceptor | Any Authenticated | To be added in Axios | `POST /api/auth/refresh` |
| *Logout* | `POST` | `/api/auth/logout` | None | None | `{ message: "Logged out successfully" }` | `AuthContext.jsx` | Any Authenticated | To be added in Axios | `POST /api/auth/logout` |

---

## 2. Issue Management Module (`issueApi.js`)

| Frontend Function | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components / Pages | Role Required | Status in Frontend | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|---|
| `getMyIssues` | `GET` | `/api/issues/my` | None | None | `Array<Issue>` (Strict citizen isolation) | `MyReportsPage`, `CitizenOverviewPage` | `ROLE_CITIZEN` | Has Axios branch | `GET /api/issues/my` |
| `getIssueById` | `GET` | `/api/issues/{id}` | None | None | `Issue` object with `timeline`, `aiAnalysis`, `resolutionProof` | `CitizenReportDetailPage`, `LocalIssueDetailPage`, `IssueDetailDrawer` | Any Authenticated | Has Axios branch | `GET /api/issues/{id}` |
| `getAllIssues` | `GET` | `/api/issues` | None | `status, category, department, ward, priority, search` | `Array<Issue>` | `LocalIssuesPage`, `AdminIssuesPage`, `AdminCityMapPage` | `ROLE_PANCHAYAT_OFFICIAL`, `ROLE_SUPER_ADMIN` | Has Axios branch | `GET /api/issues` |
| `getNearbyIssues` | `GET` | `/api/issues/nearby` | None | `lat, lng, radius, category, status` | `Array<Issue>` | `NearbyFeedPage`, `CitizenMapPage` | `ROLE_CITIZEN` | Has Axios branch | `GET /api/issues/nearby` |
| `createIssue` | `POST` | `/api/issues` | `{ category, subcategory, customOtherText, description, photos, photoUrl, additionalPhotos, address, ward, panchayat, street, landmark, locationInstructions, lat, lng }` | None | `Issue` object with generated `id` (e.g. `FIX-2026-XXXX`), `status: 'PENDING'`, initial `timeline` | `ReportIssuePage` | `ROLE_CITIZEN` | Has Axios branch | `POST /api/issues` |
| `confirmIssue` | `POST` | `/api/issues/{id}/confirm` | None | None | `Issue` with updated `confirmationsCount` and `userConfirmed: boolean` | `IssueCard`, `IssueDetailDrawer`, `NearbyFeedPage` | `ROLE_CITIZEN` | Has Axios branch | `POST /api/issues/{id}/confirm` |
| `updateIssueStatus` | `PATCH` | `/api/issues/{id}/status` | `{ status, remarks, proofPhotoUrl, officerName, assignedWorker }` | None | Updated `Issue` object with appended timeline | `LocalIssuesPage`, `LocalIssueDetailPage`, `AssignedIssuesPage` | `ROLE_PANCHAYAT_OFFICIAL`, `ROLE_SUPER_ADMIN` | Has Axios branch | `PATCH /api/issues/{id}/status` |
| `findNearbySimilar` | `GET` | `/api/issues/similar` | None | `category, lat, lng` | `Array<Issue>` (Top 2 similar active complaints within radius) | `ReportIssuePage`, `SimilarIssuesCard` | `ROLE_CITIZEN` | **Mock-only** | `GET /api/issues/similar` |

---

## 3. Dashboard & Analytics Module (`dashboardApi.js`)

| Frontend Function | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components / Pages | Role Required | Status in Frontend | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|---|
| `getCitizenSummary` | `GET` | `/api/dashboard/citizen` | None | None | `{ stats: { totalReports, pending, inProgress, resolved, civicPoints, impactCitizens }, reportsTrend: [...], categoryDistribution: [...], recentIssues: [...] }` | `CitizenOverviewPage` | `ROLE_CITIZEN` | Has Axios branch | `GET /api/dashboard/citizen` |
| `getLocalSummary` | `GET` | `/api/dashboard/local` | None | `deptCode` | `{ totalAssigned, pending, inProgress, resolved, criticalCount, avgResolutionHours, slaComplianceRate, issues: [...] }` | `LocalDashboardPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/dashboard/local` |
| `getAdminAnalytics` | `GET` | `/api/dashboard/admin` | None | None | `{ citySummary: {...}, departmentPerformance: [...], wardHotspots: [...], reportsTrend: [...], categoryDistribution: [...] }` | `AdminDashboardPage`, `AdminAnalyticsPage` | `ROLE_SUPER_ADMIN` | Has Axios branch | `GET /api/dashboard/admin` |
| `getNotifications` | `GET` | `/api/notifications` | None | None | `Array<Notification>` | `NotificationsPage`, `CitizenHeader` | Any Authenticated | Has Axios branch | `GET /api/notifications` |

---

## 4. Local Panchayat Module (`panchayatApi.js`)

| Frontend Function | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components / Pages | Role Required | Status in Frontend | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|---|
| `getVillageOverview` | `GET` | `/api/panchayat/village` | None | None | `VillageData` (`villageName, panchayatName, demographics, officials, infrastructure, wards`) | `VillageOverviewPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/panchayat/village` |
| `getDashboard` | `GET` | `/api/panchayat/dashboard` | None | `ward` | `{ village, stats: { totalComplaints, pendingComplaints, criticalIssues, inProgress, resolvedComplaints, avgResolutionTime, resolutionRate, registeredCitizens, activeWorkers }, criticalList, recentComplaints, pendingApprovals, activeProjects }` | `LocalDashboardPage`, `PanchayatDashboardPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/panchayat/dashboard` |
| `getComplaints` | `GET` | `/api/panchayat/complaints` | None | `status, priority, category, ward, search` | `Array<DepartmentIssue>` | `LocalIssuesPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/panchayat/complaints` |
| `getPriorityQueue` | `GET` | `/api/panchayat/priority-queue` | None | None | `Array<DepartmentIssue>` (Sorted by priority and SLA deadline) | `PriorityQueuePage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/panchayat/priority-queue` |
| `updateComplaintStatus` | `PUT` | `/api/panchayat/complaints/{id}/status` | `{ status, remarks, resolutionProof }` | None | Updated `DepartmentIssue` | `LocalIssuesPage`, `LocalIssueDetailPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `PUT /api/panchayat/complaints/{id}/status` |
| `assignWorker` | `POST` | `/api/panchayat/complaints/{id}/assign` | `{ workerId, notes }` | None | Updated `DepartmentIssue` with `assignedTo, assignedWorkerId, assignedAt` | `LocalIssuesPage`, `PriorityQueuePage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `POST /api/panchayat/complaints/{id}/assign` |
| `rejectComplaint` | `POST` | `/api/panchayat/complaints/{id}/reject` | `{ reason }` | None | Updated `DepartmentIssue` with `status: 'REJECTED'` | `LocalIssuesPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `POST /api/panchayat/complaints/{id}/reject` |
| `acceptComplaint` | `POST` | `/api/panchayat/complaints/{id}/accept` | `{ notes }` | None | Updated `DepartmentIssue` with `status: 'IN_PROGRESS'` | `LocalIssuesPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `POST /api/panchayat/complaints/{id}/accept` |
| `getProjects` | `GET` | `/api/panchayat/projects` | None | `status` | `Array<DevelopmentProject>` | `DevelopmentProjectsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/panchayat/projects` |
| `createProject` | `POST` | `/api/panchayat/projects` | `{ title, category, ward, budgetLakhs, department, progressPercentage, startDate, expectedCompletionDate, inCharge, contractor, description, photo, lat, lng }` | None | Created `DevelopmentProject` | `DevelopmentProjectsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `POST /api/panchayat/projects` |
| `updateProject` | `PUT` | `/api/panchayat/projects/{id}` | Updated project fields | None | Updated `DevelopmentProject` | `DevelopmentProjectsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `PUT /api/panchayat/projects/{id}` |
| `deleteProject` | `DELETE` | `/api/panchayat/projects/{id}` | None | None | `{ success: true, id }` | `DevelopmentProjectsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `DELETE /api/panchayat/projects/{id}` |
| `getWorkers` | `GET` | `/api/panchayat/workers` | None | None | `Array<Worker>` | `LocalWorkersPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/panchayat/workers` |
| `createWorker` | `POST` | `/api/panchayat/workers` | `{ name, mobile, designation, department, deptCode, skills }` | None | Created `Worker` | `LocalWorkersPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `POST /api/panchayat/workers` |
| `getAnnouncements` | `GET` | `/api/panchayat/announcements` | None | None | `Array<Announcement>` | `LocalAnnouncementsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/panchayat/announcements` |
| `createAnnouncement` | `POST` | `/api/panchayat/announcements` | `{ title, content, targetAudience, category, priority, expiresAt }` | None | Created `Announcement` | `LocalAnnouncementsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `POST /api/panchayat/announcements` |
| `deleteAnnouncement` | `DELETE` | `/api/panchayat/announcements/{id}` | None | None | `{ success: true, id }` | `LocalAnnouncementsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `DELETE /api/panchayat/announcements/{id}` |
| `getReports` | `GET` | `/api/panchayat/reports` | None | `range` | `{ kpis: {...}, categoryDistribution: [...], wardPerformance: [...] }` | `LocalReportsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/panchayat/reports` |

---

## 5. Department Operations Module (`departmentApi.js`)

| Frontend Function | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components / Pages | Role Required | Status in Frontend | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|---|
| `getDashboardSummary` | `GET` | `/api/department/dashboard` | None | None | `{ stats: { total, pending, critical, inProgress, resolved, avgResolutionHours }, criticalQueue, recentIssues, workersActive }` | `DepartmentDashboardPage` | `ROLE_PANCHAYAT_OFFICIAL`, `ROLE_DEPARTMENT_OFFICIAL` | Has Axios branch | `GET /api/department/dashboard` |
| `getIssues` | `GET` | `/api/department/issues` | None | `status, priority, category, ward, assignedWorker, search, sortBy` | `Array<DepartmentIssue>` | `LocalDepartmentsPage`, `AssignedIssuesPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/department/issues` |
| `getPriorityQueue` | `GET` | `/api/department/issues/priority` | None | None | `Array<DepartmentIssue>` | `PriorityQueuePage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/department/issues/priority` |
| `getIssueById` | `GET` | `/api/department/issues/{id}` | None | None | `DepartmentIssue` | `LocalIssueDetailPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/department/issues/{id}` |
| `updateStatus` | `PUT` | `/api/department/issues/{id}/status` | `{ status, remarks, officerName }` | None | Updated `DepartmentIssue` | `LocalIssueDetailPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `PUT /api/department/issues/{id}/status` |
| `updatePriority` | `PUT` | `/api/department/issues/{id}/priority` | `{ priority, aiScore, reason }` | None | Updated `DepartmentIssue` | `PriorityQueuePage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `PUT /api/department/issues/{id}/priority` |
| `assignWorker` | `POST` | `/api/department/issues/{id}/assign` | `{ workerId, officerName, instructions }` | None | Updated `DepartmentIssue` | `LocalIssuesPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `POST /api/department/issues/{id}/assign` |
| `resolveIssue` | `POST` | `/api/department/issues/{id}/resolve` | `{ proofPhotoUrl, remarks, officerName, completionDate }` | None | Updated `DepartmentIssue` with `resolutionProof` | `LocalIssueDetailPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `POST /api/department/issues/{id}/resolve` |
| `getWorkers` | `GET` | `/api/department/workers` | None | `status, department, search` | `Array<Worker>` | `LocalWorkersPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/department/workers` |
| `createWorker` | `POST` | `/api/department/workers` | `Worker` payload | None | Created `Worker` | `LocalWorkersPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `POST /api/department/workers` |
| `updateWorker` | `PUT` | `/api/department/workers/{id}` | Updated worker payload | None | Updated `Worker` | `LocalWorkersPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `PUT /api/department/workers/{id}` |
| `deleteWorker` | `DELETE` | `/api/department/workers/{id}` | None | None | `boolean` / `{ success: true }` | `LocalWorkersPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `DELETE /api/department/workers/{id}` |
| `getReportsAnalytics` | `GET` | `/api/department/reports` | None | None | `{ kpi, monthlyTrends, categoryDistribution, wardPerformance, workerLeaderboard }` | `LocalReportsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/department/reports` |
| `getNotifications` | `GET` | `/api/department/notifications` | None | None | `Array<Notification>` | `LocalNotificationsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/department/notifications` |
| `markNotificationRead` | `PUT` | `/api/department/notifications/{id}/read` | None | None | `{ success: true }` | `LocalNotificationsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `PUT /api/department/notifications/{id}/read` |
| `markAllNotificationsRead` | `PUT` | `/api/department/notifications/read-all` | None | None | `{ success: true }` | `LocalNotificationsPage` | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `PUT /api/department/notifications/read-all` |
| `getAnnouncements` | `GET` | `/api/department/announcements` | None | None | `Array<Announcement>` | `LocalAnnouncementsPage` | `ROLE_PANCHAYAT_OFFICIAL` | **Mock-only** | `GET /api/department/announcements` |
| `createAnnouncement` | `POST` | `/api/department/announcements` | `Announcement` payload | None | Created `Announcement` | `LocalAnnouncementsPage` | `ROLE_PANCHAYAT_OFFICIAL` | **Mock-only** | `POST /api/department/announcements` |
| `updateAnnouncement` | `PUT` | `/api/department/announcements/{id}` | Updated payload | None | Updated `Announcement` | `LocalAnnouncementsPage` | `ROLE_PANCHAYAT_OFFICIAL` | **Mock-only** | `PUT /api/department/announcements/{id}` |
| `deleteAnnouncement` | `DELETE` | `/api/department/announcements/{id}` | None | None | `{ success: true }` | `LocalAnnouncementsPage` | `ROLE_PANCHAYAT_OFFICIAL` | **Mock-only** | `DELETE /api/department/announcements/{id}` |

---

## 6. Super Admin Module (`adminApi.js`)

**CRITICAL FINDING: In the original codebase, 100% of `adminApi.js` functions modified `localStorage` only without calling Axios!**

| Frontend Function | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components / Pages | Role Required | Status in Frontend | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|---|
| `getDashboardSummary` | `GET` | `/api/admin/dashboard` | None | None | `{ kpis: { totalCitizens, totalOfficials, totalPanchayatsWards, totalDepartments, totalComplaints, resolvedComplaints, pendingComplaints, criticalComplaints }, trendSeries, categoryDistribution, resolutionStatus, departmentPerformance, geographicalHotspots, underperformingDepartments }` | `AdminDashboardPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/dashboard` |
| `getUsers` | `GET` | `/api/admin/users` | None | None | `Array<User>` | `AdminUsersPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/users` |
| `addUser` | `POST` | `/api/admin/users` | `User` object (`name, email, role, phone, ward, mandal, district, status`) | None | Created `User` | `AdminUsersPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/users` |
| `updateUser` | `PUT` | `/api/admin/users/{id}` | Updated user fields | None | `boolean` / Updated `User` | `AdminUsersPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `PUT /api/admin/users/{id}` |
| `toggleUserStatus` | `PATCH` | `/api/admin/users/{id}/toggle-status` | None | None | `boolean` | `AdminUsersPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `PATCH /api/admin/users/{id}/toggle-status` |
| `getCitizens` | `GET` | `/api/admin/citizens` | None | None | `Array<CitizenSummary>` | `AdminCitizensPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/citizens` |
| `getOfficials` | `GET` | `/api/admin/officials` | None | None | `Array<OfficialSummary>` | `AdminOfficialsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/officials` |
| `addOfficial` | `POST` | `/api/admin/officials` | `Official` object | None | Created `Official` | `AdminOfficialsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/officials` |
| `updateOfficial` | `PUT` | `/api/admin/officials/{id}` | Updated fields | None | `boolean` | `AdminOfficialsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `PUT /api/admin/officials/{id}` |
| `toggleOfficialStatus` | `PATCH` | `/api/admin/officials/{id}/toggle-status` | None | None | `boolean` | `AdminOfficialsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `PATCH /api/admin/officials/{id}/toggle-status` |
| `resetOfficialPassword` | `POST` | `/api/admin/officials/{id}/reset-password` | None | None | `{ success: true, message: "Password reset instructions generated" }` | `AdminOfficialsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/officials/{id}/reset-password` |
| `getPanchayats` | `GET` | `/api/admin/panchayats` | None | None | `Array<Panchayat>` | `AdminPanchayatsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/panchayats` |
| `addPanchayat` | `POST` | `/api/admin/panchayats` | `Panchayat` object | None | Created `Panchayat` | `AdminPanchayatsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/panchayats` |
| `updatePanchayat` | `PUT` | `/api/admin/panchayats/{id}` | Updated fields | None | `boolean` | `AdminPanchayatsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `PUT /api/admin/panchayats/{id}` |
| `getLocationHierarchy` | `GET` | `/api/admin/locations` | None | None | `{ state, districts: [...] }` | `AdminDistrictsPage`, `AdminMandalsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/locations` |
| `addDistrict` | `POST` | `/api/admin/locations/districts` | `{ name, headquarters }` | None | Created `District` | `AdminDistrictsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/locations/districts` |
| `addMandal` | `POST` | `/api/admin/locations/districts/{districtId}/mandals` | `{ name, tehsildar }` | None | Created `Mandal` | `AdminMandalsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/locations/districts/{districtId}/mandals` |
| `getWards` | `GET` | `/api/admin/locations/wards` | None | None | `Array<string>` | `AdminWardsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/locations/wards` |
| `getDepartments` | `GET` | `/api/admin/departments` | None | None | `Array<Department>` | `AdminDepartmentsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/departments` |
| `addDepartment` | `POST` | `/api/admin/departments` | `Department` object | None | Created `Department` | `AdminDepartmentsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/departments` |
| `updateDepartment` | `PUT` | `/api/admin/departments/{id}` | Updated department | None | `boolean` | `AdminDepartmentsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `PUT /api/admin/departments/{id}` |
| `getAllIssues` | `GET` | `/api/admin/issues` | None | None | `Array<Issue>` | `AdminIssuesPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/issues` |
| `escalateIssue` | `POST` | `/api/admin/issues/{id}/escalate` | `{ reason }` | None | `boolean` | `AdminIssuesPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/issues/{id}/escalate` |
| `reassignDepartment` | `POST` | `/api/admin/issues/{id}/reassign` | `{ deptCode, deptName }` | None | `boolean` | `AdminIssuesPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/issues/{id}/reassign` |
| `getAiMonitoringData` | `GET` | `/api/admin/ai/monitoring` | None | None | `{ systemHealth, realTimeTelemetry, modelPerformance, misclassificationQueue, recentTriaged }` | `AdminAIMonitoringPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/ai/monitoring` |
| `overrideAiClassification` | `POST` | `/api/admin/ai/override` | `{ misId, targetDeptCode, targetDeptName, targetCategory }` | None | `boolean` | `AdminAIMonitoringPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/ai/override` |
| `getCategories` | `GET` | `/api/admin/categories` | None | None | `Array<Category>` | `AdminCategoriesPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/categories` |
| `addCategory` | `POST` | `/api/admin/categories` | `Category` object | None | Created `Category` | `AdminCategoriesPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/categories` |
| `updateCategory` | `PUT` | `/api/admin/categories/{id}` | Updated category | None | `boolean` | `AdminCategoriesPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `PUT /api/admin/categories/{id}` |
| `deleteCategory` | `DELETE` | `/api/admin/categories/{id}` | None | None | `boolean` | `AdminCategoriesPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `DELETE /api/admin/categories/{id}` |
| `getAnnouncements` | `GET` | `/api/admin/announcements` | None | None | `Array<Announcement>` | `AdminAnnouncementsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/announcements` |
| `createAnnouncement` | `POST` | `/api/admin/announcements` | `Announcement` object | None | Created `Announcement` | `AdminAnnouncementsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/announcements` |
| `deleteAnnouncement` | `DELETE` | `/api/admin/announcements/{id}` | None | None | `boolean` | `AdminAnnouncementsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `DELETE /api/admin/announcements/{id}` |
| `getAuditLogs` | `GET` | `/api/admin/audit-logs` | None | None | `Array<AuditLog>` | `AdminAuditLogsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/audit-logs` |
| `getSystemSettings` | `GET` | `/api/admin/settings` | None | None | `SystemSettings` object | `AdminSettingsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `GET /api/admin/settings` |
| `saveSystemSettings` | `POST` | `/api/admin/settings` | Updated settings object | None | `boolean` | `AdminSettingsPage` | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/settings` |

---

## 7. Notification Module (`notificationApi.js`)

| Frontend Function | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components / Pages | Role Required | Status in Frontend | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|---|
| `getNotifications` | `GET` | `/api/notifications` | None | None | `Array<Notification>` | `NotificationsPage` | Any Authenticated | Has Axios branch | `GET /api/notifications` |
| `markAsRead` | `PATCH` | `/api/notifications/{id}/read` | None | None | Updated notification list or item | `NotificationsPage` | Any Authenticated | **Mock-only** | `PATCH /api/notifications/{id}/read` |
| `markAllAsRead` | `PATCH` | `/api/notifications/read-all` | None | None | Updated notification list | `NotificationsPage` | Any Authenticated | **Mock-only** | `PATCH /api/notifications/read-all` |

---

## 8. Public Portal Module (`publicApi.js`)

| Frontend Function | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components / Pages | Role Required | Status in Frontend | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|---|
| `getPublicSummary` | `GET` | `/api/public/summary` | None | None | `{ kpis: { totalComplaints, resolvedComplaints, pendingComplaints, inProgressComplaints, criticalComplaints, totalPanchayats, avgResolutionHours, resolutionRate }, recentlyResolved: [...], ongoingActivities: [...], departmentPerformance: [...], announcements: [...] }` | `LandingPage`, `PublicTransparencyPage` | Public / Anonymous | **Mock-only** | `GET /api/public/summary` |
| `getPublicMapIssues` | `GET` | `/api/public/issues` | None | None | `Array<SanitizedIssue>` (Only coordinates, titles, statuses; citizen privacy strictly preserved) | `PublicMapPage` | Public / Anonymous | **Mock-only** | `GET /api/public/issues` |

---

## 9. User Administration Module (`userApi.js`)

| Frontend Function | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components / Pages | Role Required | Status in Frontend | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|---|
| `getCitizens` | `GET` | `/api/admin/citizens` | None | None | `Array<Citizen>` | Admin views | `ROLE_SUPER_ADMIN` | Has Axios branch | `GET /api/admin/citizens` |
| `getOfficials` | `GET` | `/api/admin/officials` | None | None | `Array<Official>` | Admin views | `ROLE_SUPER_ADMIN` | Has Axios branch | `GET /api/admin/officials` |
| `getWorkers` | `GET` | `/api/workers` | None | `department` | `Array<Worker>` | Local views | `ROLE_PANCHAYAT_OFFICIAL` | Has Axios branch | `GET /api/workers` |
| `addCitizen` | `POST` | `/api/admin/citizens` | `Citizen` object | None | Created `Citizen` | Admin views | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/citizens` |
| `addOfficial` | `POST` | `/api/admin/officials` | `Official` object | None | Created `Official` | Admin views | `ROLE_SUPER_ADMIN` | **Mock-only** | `POST /api/admin/officials` |
| `addWorker` | `POST` | `/api/workers` | `Worker` object | None | Created `Worker` | Local / Admin | **Mock-only** | `POST /api/workers` |
| `toggleUserStatus` | `PATCH` | `/api/users/{id}/toggle-status` | None | `type` | Updated user | Admin views | `ROLE_SUPER_ADMIN` | **Mock-only** | `PATCH /api/users/{id}/toggle-status` |

---

## 10. File Upload & Storage Module (`/api/uploads`)

| Operation | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components | Role Required | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|
| Upload Photo | `POST` | `/api/uploads` | `multipart/form-data` with `file` | None | `{ url: "/api/uploads/{filename}", fileName: "...", contentType: "image/jpeg", fileSize: 12345 }` | `IssueImageUploader`, Status Proof Modal | Authenticated | `POST /api/uploads` |
| Serve Photo | `GET` | `/api/uploads/{filename}` | None | None | Binary image file (`image/jpeg`, `image/png`, etc.) | Browsers / `<img>` tags | Public / Authenticated | `GET /api/uploads/{filename}` |

---

## 11. Rewards & Civic Points Module (`/api/rewards`)

| Operation | HTTP Method | Endpoint URL | Request Payload | Query Params | Expected Response Structure | Calling Components | Role Required | Backend Endpoint |
|---|---|---|---|---|---|---|---|---|
| My Rewards History | `GET` | `/api/rewards/my` | None | None | `{ points: 850, badges: [...], transactions: [...], rank: 2, leaderboard: [...] }` | `RewardsPage` | `ROLE_CITIZEN` | `GET /api/rewards/my` |

---

## Summary of Mock-Only Functions Requiring Frontend-to-Backend Wiring in Stage 10:
1. `authApi.guestLogin`: Add Axios call to `POST /auth/guest`.
2. `issueApi.findNearbySimilar`: Add Axios call to `GET /issues/similar`.
3. `adminApi`: All 35 methods must be updated to check `!USE_MOCK` and execute HTTP calls via `api`.
4. `notificationApi.markAsRead` and `markAllAsRead`: Add Axios calls to `PATCH /notifications/{id}/read` and `PATCH /notifications/read-all`.
5. `publicApi.getPublicSummary` and `getPublicMapIssues`: Add Axios calls to `GET /public/summary` and `GET /public/issues`.
6. `userApi.addCitizen`, `addOfficial`, `addWorker`, `toggleUserStatus`: Add Axios calls.
7. `departmentApi.getAnnouncements`, `createAnnouncement`, `updateAnnouncement`, `deleteAnnouncement`: Add Axios calls to `/department/announcements`.
