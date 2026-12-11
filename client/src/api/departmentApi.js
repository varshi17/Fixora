import api from './axios';
import { getStoredDepartmentIssues, saveStoredDepartmentIssues } from '../mocks/departmentIssues';
import { getStoredWorkers, saveStoredWorkers } from '../mocks/workers';
import { MOCK_DEPARTMENTS } from '../mocks/departments';
import { MOCK_ANNOUNCEMENTS } from '../mocks/announcements';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

// Initial notifications for officials
const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif_01',
    title: 'Emergency P0 Hazard Logged',
    message: 'New critical drainage overflow reported opposite Govt Girls Senior Sec School, Civil Lines.',
    type: 'CRITICAL',
    ticketId: 'FIX-2026-1051',
    timestamp: '2026-11-03T07:15:00.000Z',
    read: false
  },
  {
    id: 'notif_02',
    title: 'AI Priority Score Escalated',
    message: 'Complaint #FIX-2026-1082 (Model Town pothole) received 18 citizen confirmations. AI priority escalated to 94/100.',
    type: 'AI_PRIORITY',
    ticketId: 'FIX-2026-1082',
    timestamp: '2026-11-03T11:45:00.000Z',
    read: false
  },
  {
    id: 'notif_03',
    title: 'Work Order In Progress',
    message: 'Worker Surjit Kumar updated status of ticket #FIX-2026-1082 to IN_PROGRESS.',
    type: 'WORKER_UPDATE',
    ticketId: 'FIX-2026-1082',
    timestamp: '2026-11-03T11:00:00.000Z',
    read: true
  },
  {
    id: 'notif_04',
    title: 'Citizen Upvote Milestone',
    message: 'Ticket #FIX-2026-1075 exceeded 20 resident confirmations.',
    type: 'CONFIRMATION',
    ticketId: 'FIX-2026-1075',
    timestamp: '2026-11-01T12:00:00.000Z',
    read: true
  },
  {
    id: 'notif_05',
    title: 'SLA Window Approaching',
    message: 'Ticket #FIX-2026-1064 (Streetlights blackout) has 4 hours remaining before SLA breach.',
    type: 'DEADLINE',
    ticketId: 'FIX-2026-1064',
    timestamp: '2026-11-02T15:00:00.000Z',
    read: false
  }
];

function getStoredNotifications() {
  const data = localStorage.getItem('fixora_dept_notifications');
  if (data) {
    try { return JSON.parse(data); } catch { }
  }
  localStorage.setItem('fixora_dept_notifications', JSON.stringify(INITIAL_NOTIFICATIONS));
  return INITIAL_NOTIFICATIONS;
}

function saveStoredNotifications(notifs) {
  localStorage.setItem('fixora_dept_notifications', JSON.stringify(notifs));
}

function getStoredAnnouncements() {
  const data = localStorage.getItem('fixora_dept_announcements');
  if (data) {
    try { return JSON.parse(data); } catch { }
  }
  localStorage.setItem('fixora_dept_announcements', JSON.stringify(MOCK_ANNOUNCEMENTS));
  return MOCK_ANNOUNCEMENTS;
}

function saveStoredAnnouncements(ann) {
  localStorage.setItem('fixora_dept_announcements', JSON.stringify(ann));
}

export const departmentApi = {
  // GET /api/department/dashboard
  getDashboardSummary: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/department/dashboard');
      return res.data;
    }
    await delay(150);
    const issues = getStoredDepartmentIssues();
    const workers = getStoredWorkers();

    const totalIssues = issues.length;
    const pendingIssues = issues.filter((i) => i.status === 'SUBMITTED' || i.status === 'UNDER_REVIEW').length;
    const criticalIssues = issues.filter((i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED').length;
    const inProgressIssues = issues.filter((i) => i.status === 'IN_PROGRESS' || i.status === 'ASSIGNED').length;
    const resolvedIssues = issues.filter((i) => i.status === 'RESOLVED').length;

    return {
      stats: {
        total: { count: totalIssues, trend: '+12%', comparison: '+3 from last week' },
        pending: { count: pendingIssues, trend: '-8%', comparison: '2 pending AI review' },
        critical: { count: criticalIssues, trend: '+2', comparison: 'Requires 4hr SLA action' },
        inProgress: { count: inProgressIssues, trend: '+15%', comparison: '5 crews deployed' },
        resolved: { count: resolvedIssues, trend: '+24%', comparison: 'Verified with photo proof' },
        avgResolutionHours: { count: '18.4 hrs', trend: '-2.1 hrs', comparison: 'Target: < 24.0 hrs' }
      },
      criticalQueue: issues.filter((i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED'),
      recentIssues: issues.slice(0, 5),
      workersActive: workers.filter((w) => w.status !== 'On Leave').length
    };
  },

  // GET /api/department/issues
  getIssues: async (filters = {}) => {
    if (!USE_MOCK) {
      const res = await api.get('/department/issues', { params: filters });
      return res.data;
    }
    await delay(150);
    let list = [...getStoredDepartmentIssues()];

    if (filters.status && filters.status !== 'ALL') {
      list = list.filter((i) => i.status === filters.status);
    }
    if (filters.priority && filters.priority !== 'ALL') {
      list = list.filter((i) => i.priority === filters.priority);
    }
    if (filters.category && filters.category !== 'ALL') {
      list = list.filter((i) => i.category === filters.category);
    }
    if (filters.ward && filters.ward !== 'ALL') {
      list = list.filter((i) => i.ward === filters.ward);
    }
    if (filters.assignedWorker && filters.assignedWorker !== 'ALL') {
      list = list.filter((i) => i.assignedWorker?.name === filters.assignedWorker);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (i) =>
          i.id.toLowerCase().includes(q) ||
          i.title.toLowerCase().includes(q) ||
          i.address.toLowerCase().includes(q) ||
          i.ward.toLowerCase().includes(q)
      );
    }

    // Sort
    if (filters.sortBy === 'oldest') {
      list.sort((a, b) => new Date(a.reportedAt) - new Date(b.reportedAt));
    } else if (filters.sortBy === 'priority') {
      const pMap = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
      list.sort((a, b) => (pMap[b.priority] || 0) - (pMap[a.priority] || 0));
    } else if (filters.sortBy === 'critical') {
      list.sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0));
    } else {
      // newest
      list.sort((a, b) => new Date(b.reportedAt) - new Date(a.reportedAt));
    }

    return list;
  },

  // GET /api/department/issues/priority
  getPriorityQueue: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/department/issues/priority');
      return res.data;
    }
    await delay(150);
    const list = getStoredDepartmentIssues().filter((i) => i.status !== 'RESOLVED' && i.status !== 'REJECTED');
    // Sort descending by AI score
    return list.sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0));
  },

  // GET /api/department/issues/{id}
  getIssueById: async (id) => {
    if (!USE_MOCK) {
      const res = await api.get(`/department/issues/${id}`);
      return res.data;
    }
    await delay(100);
    const issues = getStoredDepartmentIssues();
    const found = issues.find((i) => i.id === id);
    if (!found) throw new Error('Complaint not found');
    return found;
  },

  // PUT /api/department/issues/{id}/status
  updateStatus: async (id, { status, remarks, officerName }) => {
    if (!USE_MOCK) {
      const res = await api.put(`/department/issues/${id}/status`, { status, remarks, officerName });
      return res.data;
    }
    await delay(200);
    const issues = getStoredDepartmentIssues();
    const updated = issues.map((i) => {
      if (i.id === id) {
        const newTimeline = [...(i.timeline || [])];
        const statusMap = {
          SUBMITTED: 'Re-submitted for review',
          UNDER_REVIEW: 'Complaint Under Review by Zonal Officer',
          ASSIGNED: 'Work Order Dispatched to Field Crew',
          IN_PROGRESS: 'Repair Work Actively Underway On-Site',
          RESOLVED: 'Resolution Verified and Completed',
          REJECTED: 'Complaint Declined or Marked Duplicate'
        };
        newTimeline.push({
          status,
          title: statusMap[status] || `Status updated to ${status}`,
          remarks: remarks || `Official action recorded by ${officerName || 'Official'}`,
          timestamp: new Date().toISOString(),
          actor: officerName || 'Official'
        });
        return {
          ...i,
          status,
          updatedAt: new Date().toISOString(),
          timeline: newTimeline
        };
      }
      return i;
    });
    saveStoredDepartmentIssues(updated);
    return updated.find((i) => i.id === id);
  },

  // PUT /api/department/issues/{id}/priority
  updatePriority: async (id, { priority, aiScore, reason, officerName }) => {
    if (!USE_MOCK) {
      const res = await api.put(`/department/issues/${id}/priority`, { priority, aiScore, reason });
      return res.data;
    }
    await delay(150);
    const issues = getStoredDepartmentIssues();
    const updated = issues.map((i) => {
      if (i.id === id) {
        const newTimeline = [...(i.timeline || [])];
        newTimeline.push({
          status: i.status,
          title: `Priority Manually Overridden to ${priority}`,
          remarks: reason || `Priority tier adjusted by ${officerName || 'Official'}.`,
          timestamp: new Date().toISOString(),
          actor: officerName || 'Official'
        });
        return {
          ...i,
          priority,
          aiScore: aiScore !== undefined ? aiScore : i.aiScore,
          timeline: newTimeline
        };
      }
      return i;
    });
    saveStoredDepartmentIssues(updated);
    return updated.find((i) => i.id === id);
  },

  // POST /api/department/issues/{id}/assign
  assignWorker: async (id, { workerId, officerName, instructions }) => {
    if (!USE_MOCK) {
      const res = await api.post(`/department/issues/${id}/assign`, { workerId, officerName, instructions });
      return res.data;
    }
    await delay(200);
    const workers = getStoredWorkers();
    const worker = workers.find((w) => w.id === workerId);
    const issues = getStoredDepartmentIssues();

    const updated = issues.map((i) => {
      if (i.id === id) {
        const newTimeline = [...(i.timeline || [])];
        newTimeline.push({
          status: 'ASSIGNED',
          title: `Work Order Assigned to ${worker ? worker.name : 'Field Crew'}`,
          remarks: instructions || `Dispatched to ${worker?.designation || 'Worker'} (${worker?.mobile || ''})`,
          timestamp: new Date().toISOString(),
          actor: officerName || 'Official'
        });
        return {
          ...i,
          status: 'ASSIGNED',
          assignedWorker: worker ? { id: worker.id, name: worker.name, phone: worker.mobile, designation: worker.designation } : null,
          updatedAt: new Date().toISOString(),
          timeline: newTimeline
        };
      }
      return i;
    });
    saveStoredDepartmentIssues(updated);

    // Update worker task count
    if (worker) {
      const updatedWorkers = workers.map((w) =>
        w.id === workerId ? { ...w, currentWorkload: (w.currentWorkload || 0) + 1, status: 'Busy' } : w
      );
      saveStoredWorkers(updatedWorkers);
    }

    return updated.find((i) => i.id === id);
  },

  // POST /api/department/issues/{id}/resolve
  resolveIssue: async (id, { proofPhotoUrl, remarks, officerName, completionDate }) => {
    if (!USE_MOCK) {
      const res = await api.post(`/department/issues/${id}/resolve`, { proofPhotoUrl, remarks, officerName, completionDate });
      return res.data;
    }
    await delay(300);
    const issues = getStoredDepartmentIssues();
    const updated = issues.map((i) => {
      if (i.id === id) {
        const newTimeline = [...(i.timeline || [])];
        newTimeline.push({
          status: 'RESOLVED',
          title: 'Resolution Verified and Marked Completed',
          remarks: remarks || 'Civic hazard rectified and photo proof uploaded per government standard.',
          timestamp: completionDate || new Date().toISOString(),
          actor: officerName || 'Executive Engineer'
        });
        return {
          ...i,
          status: 'RESOLVED',
          updatedAt: new Date().toISOString(),
          timeline: newTimeline,
          resolutionProof: {
            photoUrl: proofPhotoUrl || 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800',
            completedAt: completionDate || new Date().toISOString(),
            remarks: remarks || 'Work completed per municipal specifications.',
            officerName: officerName || 'Executive Engineer'
          }
        };
      }
      return i;
    });
    saveStoredDepartmentIssues(updated);
    return updated.find((i) => i.id === id);
  },

  // GET /api/department/workers
  getWorkers: async (filters = {}) => {
    if (!USE_MOCK) {
      const res = await api.get('/department/workers', { params: filters });
      return res.data;
    }
    await delay(150);
    let list = getStoredWorkers();
    if (filters.status && filters.status !== 'ALL') {
      list = list.filter((w) => w.status === filters.status);
    }
    if (filters.department && filters.department !== 'ALL') {
      list = list.filter((w) => w.department === filters.department || w.deptCode === filters.department);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (w) => w.name.toLowerCase().includes(q) || w.designation.toLowerCase().includes(q) || w.assignedArea.toLowerCase().includes(q)
      );
    }
    return list;
  },

  // POST /api/department/workers
  createWorker: async (workerData) => {
    if (!USE_MOCK) {
      const res = await api.post('/department/workers', workerData);
      return res.data;
    }
    await delay(200);
    const workers = getStoredWorkers();
    const created = {
      id: 'w_' + Date.now().toString().slice(-4),
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120',
      currentWorkload: 0,
      taskCompletionCount: 0,
      status: 'Available',
      rating: 5.0,
      joinedDate: new Date().toISOString().split('T')[0],
      ...workerData
    };
    const updated = [created, ...workers];
    saveStoredWorkers(updated);
    return created;
  },

  // PUT /api/department/workers/{id}
  updateWorker: async (id, workerData) => {
    if (!USE_MOCK) {
      const res = await api.put(`/department/workers/${id}`, workerData);
      return res.data;
    }
    await delay(150);
    const workers = getStoredWorkers();
    const updated = workers.map((w) => (w.id === id ? { ...w, ...workerData } : w));
    saveStoredWorkers(updated);
    return updated.find((w) => w.id === id);
  },

  // DELETE /api/department/workers/{id}
  deleteWorker: async (id) => {
    if (!USE_MOCK) {
      const res = await api.delete(`/department/workers/${id}`);
      return res.data;
    }
    await delay(150);
    const workers = getStoredWorkers();
    const updated = workers.filter((w) => w.id !== id);
    saveStoredWorkers(updated);
    return true;
  },

  // GET /api/department/reports
  getReportsAnalytics: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/department/reports');
      return res.data;
    }
    await delay(200);
    return {
      kpi: {
        total: 148,
        resolutionRate: '89.4%',
        avgResolutionHours: '18.4 hrs',
        pendingComplaints: 16,
        criticalComplaints: 2,
        citizenSatisfaction: '4.7 / 5.0'
      },
      monthlyTrends: [
        { month: 'Jun', received: 84, resolved: 76 },
        { month: 'Jul', received: 110, resolved: 98 },
        { month: 'Aug', received: 142, resolved: 128 },
        { month: 'Sep', received: 135, resolved: 122 },
        { month: 'Oct', received: 165, resolved: 149 },
        { month: 'Nov', received: 148, resolved: 132 }
      ],
      categoryDistribution: [
        { name: 'Potholes', count: 42, color: '#0d9488' },
        { name: 'Garbage', count: 35, color: '#10b981' },
        { name: 'Streetlights', count: 28, color: '#f59e0b' },
        { name: 'Drainage', count: 24, color: '#3b82f6' },
        { name: 'Waterlogging', count: 12, color: '#6366f1' },
        { name: 'Water supply', count: 7, color: '#ec4899' }
      ],
      wardPerformance: [
        { ward: 'Ward 12 (Model Town)', received: 48, resolved: 44, compliance: '91.6%' },
        { ward: 'Ward 7 (Sarabha Nagar)', received: 34, resolved: 31, compliance: '91.2%' },
        { ward: 'Ward 15 (Dugri)', received: 29, resolved: 25, compliance: '86.2%' },
        { ward: 'Ward 4 (Civil Lines)', received: 22, resolved: 20, compliance: '90.9%' },
        { ward: 'Ward 1 (Chaura Bazaar)', received: 15, resolved: 12, compliance: '80.0%' }
      ],
      workerLeaderboard: [
        { name: 'Surjit Kumar', designation: 'Road Gang', completed: 48, rating: 4.8 },
        { name: 'Harpreet Singh', designation: 'Sanitation', completed: 74, rating: 4.9 },
        { name: 'Gurmeet Singh', designation: 'Lineman', completed: 39, rating: 4.7 },
        { name: 'Rakesh Sharma', designation: 'Drainage', completed: 52, rating: 4.6 }
      ]
    };
  },

  // GET /api/department/notifications
  getNotifications: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/department/notifications');
      return res.data;
    }
    await delay(100);
    return getStoredNotifications();
  },

  // PUT /api/department/notifications/read
  markNotificationRead: async (id) => {
    if (!USE_MOCK) {
      const res = await api.put(`/department/notifications/${id}/read`);
      return res.data;
    }
    await delay(100);
    const list = getStoredNotifications();
    const updated = list.map((n) => (n.id === id ? { ...n, read: true } : n));
    saveStoredNotifications(updated);
    return true;
  },

  // PUT /api/department/notifications/read-all
  markAllNotificationsRead: async () => {
    if (!USE_MOCK) {
      const res = await api.put('/department/notifications/read-all');
      return res.data;
    }
    await delay(100);
    const list = getStoredNotifications();
    const updated = list.map((n) => ({ ...n, read: true }));
    saveStoredNotifications(updated);
    return true;
  },

  // Announcements CRUD
  getAnnouncements: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/department/announcements');
      return res.data;
    }
    await delay(100);
    return getStoredAnnouncements();
  },

  createAnnouncement: async (annData) => {
    if (!USE_MOCK) {
      const res = await api.post('/department/announcements', annData);
      return res.data;
    }
    await delay(200);
    const list = getStoredAnnouncements();
    const created = {
      id: 'ann_' + Date.now(),
      publishedAt: new Date().toISOString(),
      ...annData
    };
    saveStoredAnnouncements([created, ...list]);
    return created;
  },

  updateAnnouncement: async (id, annData) => {
    if (!USE_MOCK) {
      const res = await api.put(`/department/announcements/${id}`, annData);
      return res.data;
    }
    await delay(150);
    const list = getStoredAnnouncements();
    const updated = list.map((a) => (a.id === id ? { ...a, ...annData } : a));
    saveStoredAnnouncements(updated);
    return updated.find((a) => a.id === id);
  },

  deleteAnnouncement: async (id) => {
    if (!USE_MOCK) {
      const res = await api.delete(`/department/announcements/${id}`);
      return res.data;
    }
    await delay(150);
    const list = getStoredAnnouncements();
    const updated = list.filter((a) => a.id !== id);
    saveStoredAnnouncements(updated);
    return true;
  }
};
