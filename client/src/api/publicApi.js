import api from './axios';
import { getStoredIssues } from '../mocks/issues';
import { MOCK_PANCHAYATS } from '../mocks/adminData';
import { MOCK_ANNOUNCEMENTS } from '../mocks/announcements';
import { MOCK_DEPARTMENT_PERFORMANCE } from '../mocks/stats';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Public Data Service
 * Provides sanitized, aggregate public statistics without exposing private citizen data.
 */
export const publicApi = {
  getPublicSummary: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/public/summary');
      return res.data;
    }
    await delay(100);
    const issues = getStoredIssues();

    const totalComplaints = issues.length + 4880; // Baseline aggregate + live mock issues
    const resolvedComplaints = issues.filter((i) => i.status === 'RESOLVED').length + 4110;
    const inProgressComplaints = issues.filter(
      (i) => i.status === 'IN_PROGRESS' || i.status === 'ASSIGNED'
    ).length + 420;
    const pendingComplaints = issues.filter(
      (i) => i.status === 'PENDING' || i.status === 'SUBMITTED' || i.status === 'UNDER_REVIEW'
    ).length + 290;
    const criticalComplaints = issues.filter(
      (i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED'
    ).length + 18;

    const totalPanchayats = MOCK_PANCHAYATS.length + 28; // Registered Panchayats count
    const avgResolutionHours = '24.5 hrs';

    // Department performance with dynamic counts
    const departmentPerformance = MOCK_DEPARTMENT_PERFORMANCE.map((dept) => {
      const matchIssues = issues.filter((i) => i.deptCode === dept.code || i.department?.includes(dept.code));
      return {
        ...dept,
        totalAssigned: dept.totalAssigned + matchIssues.length,
        resolved: dept.resolved + matchIssues.filter((i) => i.status === 'RESOLVED').length
      };
    });

    // Sanitized Recently Resolved Issues (Never expose citizen names, phone, exact address)
    const recentlyResolved = issues
      .filter((i) => i.status === 'RESOLVED')
      .map((i) => ({
        id: i.id,
        title: i.title,
        category: i.category,
        status: i.status,
        ward: i.ward,
        mandal: i.mandal,
        reportedAt: i.reportedAt,
        updatedAt: i.updatedAt,
        photoUrl: i.photoUrl,
        resolutionProof: i.resolutionProof,
        department: i.department,
        confirmationsCount: i.confirmationsCount,
        // Privacy Preservation:
        reportedBy: {
          name: 'Verified Citizen Resident',
          initials: 'V.R.',
          isAnonymous: true
        }
      }));

    // Ongoing Civic Activities Feed
    const ongoingActivities = issues
      .filter((i) => i.status === 'IN_PROGRESS' || i.status === 'ASSIGNED')
      .slice(0, 4)
      .map((i) => ({
        id: i.id,
        title: i.title,
        category: i.category,
        ward: i.ward,
        department: i.department,
        status: i.status,
        updatedAt: i.updatedAt || i.reportedAt,
        workerDispatched: i.assignedWorker ? 'Crew Dispatched to Location' : 'Inspection Queued'
      }));

    return {
      kpis: {
        totalComplaints,
        resolvedComplaints,
        pendingComplaints,
        inProgressComplaints,
        criticalComplaints,
        totalPanchayats,
        avgResolutionHours,
        resolutionRate: `${((resolvedComplaints / totalComplaints) * 100).toFixed(1)}%`
      },
      recentlyResolved,
      ongoingActivities,
      departmentPerformance,
      announcements: MOCK_ANNOUNCEMENTS
    };
  },

  /**
   * Sanitized public map data: coordinates and issue titles only; no private citizen identity
   */
  getPublicMapIssues: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/public/issues');
      return res.data;
    }
    await delay(100);
    const issues = getStoredIssues();
    return issues.map((i) => ({
      id: i.id,
      title: i.title,
      category: i.category,
      status: i.status,
      priority: i.priority,
      lat: i.lat,
      lng: i.lng,
      ward: i.ward,
      mandal: i.mandal,
      department: i.department,
      reportedAt: i.reportedAt,
      photoUrl: i.photoUrl,
      // Sanitized reporter
      reportedBy: {
        name: 'Verified Resident',
        isAnonymous: true
      }
    }));
  }
};
