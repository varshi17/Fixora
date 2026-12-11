import api from './axios';
import {
  MOCK_STATS_SUMMARY,
  MOCK_REPORTS_TREND,
  MOCK_CATEGORY_DISTRIBUTION,
  MOCK_DEPARTMENT_PERFORMANCE,
  MOCK_WARD_HOTSPOTS
} from '../mocks/stats';
import { MOCK_NOTIFICATIONS } from '../mocks/notifications';
import { getStoredIssues } from '../mocks/issues';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export const dashboardApi = {
  // Citizen summary - strictly for the logged-in citizen's own issues
  getCitizenSummary: async (userId, userEmail) => {
    if (!USE_MOCK) {
      const response = await api.get('/dashboard/citizen');
      return response.data;
    }
    await delay(150);
    const issues = getStoredIssues();
    const currentUser = JSON.parse(localStorage.getItem('fixora_current_user') || '{}');
    const uid = userId || currentUser.id || 'usr_citizen_01';
    const email = userEmail || currentUser.email || 'citizen@gmail.com';

    // Strict citizen isolation (defaulting to Aarav Sharma's reports for demo citizen)
    const myIssues = issues.filter(
      (iss) =>
        iss.reportedBy?.id === uid ||
        iss.reportedBy?.email === email ||
        ((!uid || uid === 'usr_citizen_01') && (iss.reportedBy?.id === 'usr_citizen_01' || iss.reportedBy?.email === 'citizen@gmail.com'))
    );

    const pending = myIssues.filter((i) => i.status === 'PENDING').length;
    const inProgress = myIssues.filter((i) => i.status === 'IN_PROGRESS' || i.status === 'ASSIGNED').length;
    const resolved = myIssues.filter((i) => i.status === 'RESOLVED').length;

    return {
      stats: {
        totalReports: myIssues.length,
        pending,
        inProgress,
        resolved,
        civicPoints: currentUser.stats?.civicPoints || 850,
        impactCitizens: (resolved * 240) + (inProgress * 80) + 50
      },
      reportsTrend: [
        { month: 'Jun', reported: 1, resolved: 1 },
        { month: 'Jul', reported: 0, resolved: 0 },
        { month: 'Aug', reported: 1, resolved: 1 },
        { month: 'Sep', reported: 1, resolved: 1 },
        { month: 'Oct', reported: 1, resolved: 1 },
        { month: 'Nov', reported: myIssues.length, resolved }
      ],
      categoryDistribution: [
        { name: 'Road/Pothole', value: myIssues.filter(i => i.category === 'Road/Pothole').length || 1, color: '#f59e0b' },
        { name: 'Garbage', value: myIssues.filter(i => i.category === 'Garbage').length || 1, color: '#10b981' },
        { name: 'Waterlogging', value: myIssues.filter(i => i.category === 'Waterlogging').length || 1, color: '#06b6d4' },
        { name: 'Water Supply', value: myIssues.filter(i => i.category === 'Water Supply').length || 1, color: '#6366f1' }
      ],
      recentIssues: myIssues
    };
  },

  // Local Government / Department portal summary
  getLocalSummary: async (deptCode = 'PWD') => {
    if (!USE_MOCK) {
      const response = await api.get('/dashboard/local', { params: { deptCode } });
      return response.data;
    }
    await delay(200);
    const issues = getStoredIssues();
    const deptIssues = issues.filter((i) => i.deptCode === deptCode || deptCode === 'ALL');

    return {
      totalAssigned: deptIssues.length,
      pending: deptIssues.filter((i) => i.status === 'PENDING' || i.status === 'ASSIGNED').length,
      inProgress: deptIssues.filter((i) => i.status === 'IN_PROGRESS').length,
      resolved: deptIssues.filter((i) => i.status === 'RESOLVED').length,
      criticalCount: deptIssues.filter((i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED').length,
      avgResolutionHours: 24.5,
      slaComplianceRate: 91.6,
      issues: deptIssues
    };
  },

  // Super Admin summary (City-wide telemetry)
  getAdminAnalytics: async () => {
    if (!USE_MOCK) {
      const response = await api.get('/dashboard/admin');
      return response.data;
    }
    await delay(250);
    const issues = getStoredIssues();

    return {
      citySummary: {
        ...MOCK_STATS_SUMMARY,
        totalIssuesReported: issues.length + 4880,
        totalResolved: issues.filter((i) => i.status === 'RESOLVED').length + 4110
      },
      departmentPerformance: MOCK_DEPARTMENT_PERFORMANCE,
      wardHotspots: MOCK_WARD_HOTSPOTS,
      reportsTrend: MOCK_REPORTS_TREND,
      categoryDistribution: MOCK_CATEGORY_DISTRIBUTION
    };
  },

  getNotifications: async () => {
    if (!USE_MOCK) {
      const response = await api.get('/notifications');
      return response.data;
    }
    await delay(150);
    return MOCK_NOTIFICATIONS;
  }
};
