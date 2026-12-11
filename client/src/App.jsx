import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { useAuth } from './context/AuthContext';

// Layouts
import { CitizenLayout } from './components/layout/CitizenLayout';
import { LocalLayout } from './components/layout/LocalLayout';
import { AdminLayout } from './components/layout/AdminLayout';

// Public Pages
import { LandingPage } from './pages/landing/LandingPage';
import { PublicTransparencyPage } from './pages/public/PublicTransparencyPage';

// Dedicated Auth Pages
import { CitizenLoginPage } from './pages/auth/CitizenLoginPage';
import { LocalLoginPage } from './pages/auth/LocalLoginPage';
import { AdminLoginPage } from './pages/auth/AdminLoginPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';

// Citizen Portal Pages (Private to user's reports)
import { CitizenOverviewPage } from './pages/citizen/CitizenOverviewPage';
import { MyReportsPage } from './pages/citizen/MyReportsPage';
import { CitizenReportDetailPage } from './pages/citizen/CitizenReportDetailPage';
import { NearbyFeedPage } from './pages/citizen/NearbyFeedPage';
import { NotificationsPage } from './pages/citizen/NotificationsPage';
import { RewardsPage } from './pages/citizen/RewardsPage';
import { ProfileSettingsPage } from './pages/citizen/ProfileSettingsPage';
import { ReportIssuePage } from './pages/citizen/ReportIssuePage';

// Local Government / Grama Panchayat Portal Pages
import { LocalDashboardPage } from './pages/local/LocalDashboardPage';
import { LocalIssuesPage } from './pages/local/LocalIssuesPage';
import { PriorityQueuePage } from './pages/local/PriorityQueuePage';
import { AssignedIssuesPage } from './pages/local/AssignedIssuesPage';
import { LocalIssueDetailPage } from './pages/local/LocalIssueDetailPage';
import { LocalWorkersPage } from './pages/local/LocalWorkersPage';
import { LocalDepartmentsPage } from './pages/local/LocalDepartmentsPage';
import { LocalAnnouncementsPage } from './pages/local/LocalAnnouncementsPage';
import { LocalReportsPage } from './pages/local/LocalReportsPage';
import { LocalNotificationsPage } from './pages/local/LocalNotificationsPage';
import { LocalProfilePage } from './pages/local/LocalProfilePage';
import { LocalSettingsPage } from './pages/local/LocalSettingsPage';
import { VillageOverviewPage } from './pages/local/VillageOverviewPage';
import { DevelopmentProjectsPage } from './pages/local/DevelopmentProjectsPage';

// Super Admin Portal Pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminCitizensPage } from './pages/admin/AdminCitizensPage';
import { AdminOfficialsPage } from './pages/admin/AdminOfficialsPage';
import { AdminPanchayatsPage } from './pages/admin/AdminPanchayatsPage';
import { AdminDepartmentsPage } from './pages/admin/AdminDepartmentsPage';
import { AdminDistrictsPage } from './pages/admin/AdminDistrictsPage';
import { AdminMandalsPage } from './pages/admin/AdminMandalsPage';
import { AdminWardsPage } from './pages/admin/AdminWardsPage';
import { AdminIssuesPage } from './pages/admin/AdminIssuesPage';
import { AdminAIMonitoringPage } from './pages/admin/AdminAIMonitoringPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { AdminAnnouncementsPage } from './pages/admin/AdminAnnouncementsPage';
import { AdminAuditLogsPage } from './pages/admin/AdminAuditLogsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

function ReportRedirect() {
  const { isAuthenticated, role } = useAuth();
  if (isAuthenticated && (role === 'citizen' || role === 'user')) {
    return <Navigate to="/citizen/report" replace />;
  }
  return <Navigate to="/login?role=citizen" replace />;
}

export function App() {
  return (
    <Routes>
      {/* =========================================
          1. PUBLIC WEBSITE ROUTES (Unauthenticated)
          ========================================= */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/public/transparency" element={<PublicTransparencyPage />} />
      <Route path="/transparency" element={<Navigate to="/public/transparency" replace />} />
      <Route path="/public/map" element={<Navigate to="/public/transparency" replace />} />
      <Route path="/map" element={<Navigate to="/public/transparency" replace />} />

      {/* Dedicated Portal Login Pages & Unified Login */}
      <Route path="/citizen/login" element={<CitizenLoginPage />} />
      <Route path="/local/login" element={<LocalLoginPage />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Legacy Auth Redirects */}
      <Route path="/auth/login" element={<Navigate to="/login" replace />} />
      <Route path="/auth/register" element={<Navigate to="/register" replace />} />
      <Route path="/citizen/register" element={<Navigate to="/register" replace />} />

      {/* Public/Guest Report Shortcut redirects to Citizen Login or Citizen Report */}
      <Route path="/report" element={<ReportRedirect />} />

      {/* =========================================
          2. CITIZEN PORTAL (Strict Role: Citizen Only)
          ========================================= */}
      <Route
        path="/citizen"
        element={
          <ProtectedRoute allowedRoles={['citizen', 'user']}>
            <CitizenLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/citizen/dashboard" replace />} />
        <Route path="dashboard" element={<CitizenOverviewPage />} />
        <Route path="report" element={<ReportIssuePage />} />
        <Route path="reports" element={<MyReportsPage />} />
        <Route path="reports/:id" element={<CitizenReportDetailPage />} />
        <Route path="nearby" element={<NearbyFeedPage />} />
        <Route path="map" element={<Navigate to="/citizen/dashboard" replace />} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="rewards" element={<RewardsPage />} />
        <Route path="profile" element={<ProfileSettingsPage />} />
        <Route path="settings" element={<ProfileSettingsPage />} />
      </Route>
      <Route path="/user/*" element={<Navigate to="/citizen/dashboard" replace />} />

      {/* =========================================
          3. GRAMA PANCHAYAT PORTAL (Strict Role: Local Govt Only)
          ========================================= */}
      <Route
        path="/local"
        element={
          <ProtectedRoute allowedRoles={['local', 'panchayat']}>
            <LocalLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/local/dashboard" replace />} />
        <Route path="dashboard" element={<LocalDashboardPage />} />
        <Route path="village" element={<VillageOverviewPage />} />
        <Route path="complaints" element={<LocalIssuesPage />} />
        <Route path="issues" element={<LocalIssuesPage />} />
        <Route path="priority-queue" element={<PriorityQueuePage />} />
        <Route path="assigned" element={<AssignedIssuesPage />} />
        <Route path="issues/:id" element={<LocalIssueDetailPage />} />
        <Route path="workers" element={<LocalWorkersPage />} />
        <Route path="projects" element={<DevelopmentProjectsPage />} />
        <Route path="departments" element={<LocalDepartmentsPage />} />
        <Route path="announcements" element={<LocalAnnouncementsPage />} />
        <Route path="map" element={<Navigate to="/local/dashboard" replace />} />
        <Route path="reports" element={<LocalReportsPage />} />
        <Route path="notifications" element={<LocalNotificationsPage />} />
        <Route path="profile" element={<LocalProfilePage />} />
        <Route path="settings" element={<LocalSettingsPage />} />
        <Route path="panchayat" element={<Navigate to="/local/dashboard" replace />} />
        <Route path="panchayath" element={<Navigate to="/local/dashboard" replace />} />
      </Route>

      {/* Legacy Aliases redirecting into /local */}
      <Route path="/panchayat" element={<Navigate to="/local/dashboard" replace />} />
      <Route path="/panchayat/*" element={<Navigate to="/local/dashboard" replace />} />
      <Route path="/panchayath" element={<Navigate to="/local/dashboard" replace />} />
      <Route path="/panchayath/*" element={<Navigate to="/local/dashboard" replace />} />
      <Route path="/department" element={<Navigate to="/local/dashboard" replace />} />
      <Route path="/department/*" element={<Navigate to="/local/dashboard" replace />} />

      {/* =========================================
          4. SUPER ADMIN PORTAL (Strict Role: Admin Only)
          ========================================= */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="citizens" element={<AdminCitizensPage />} />
        <Route path="officials" element={<AdminOfficialsPage />} />
        <Route path="panchayats" element={<AdminPanchayatsPage />} />
        <Route path="departments" element={<AdminDepartmentsPage />} />
        <Route path="districts" element={<AdminDistrictsPage />} />
        <Route path="mandals" element={<AdminMandalsPage />} />
        <Route path="wards" element={<AdminWardsPage />} />
        <Route path="issues" element={<AdminIssuesPage />} />
        <Route path="ai-monitoring" element={<AdminAIMonitoringPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="map" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="analytics" element={<AdminAnalyticsPage />} />
        <Route path="announcements" element={<AdminAnnouncementsPage />} />
        <Route path="audit-logs" element={<AdminAuditLogsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      {/* Catch-all unknown paths redirect to public homepage */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
