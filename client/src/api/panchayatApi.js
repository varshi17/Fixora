import api from './axios';
import { MOCK_VILLAGE_DATA } from '../mocks/villageData';
import { getStoredProjects, saveStoredProjects } from '../mocks/panchayatProjects';
import { getStoredDepartmentIssues, saveStoredDepartmentIssues } from '../mocks/departmentIssues';
import { getStoredWorkers, saveStoredWorkers } from '../mocks/workers';
import { MOCK_ANNOUNCEMENTS } from '../mocks/announcements';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

const ANNOUNCEMENTS_KEY = 'fixora_panchayat_announcements';

function getStoredAnnouncements() {
  try {
    const raw = localStorage.getItem(ANNOUNCEMENTS_KEY);
    if (!raw) {
      localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(MOCK_ANNOUNCEMENTS));
      return [...MOCK_ANNOUNCEMENTS];
    }
    return JSON.parse(raw);
  } catch (err) {
    return [...MOCK_ANNOUNCEMENTS];
  }
}

function saveStoredAnnouncements(list) {
  try {
    localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(list));
  } catch (err) {
    console.error('Failed to save announcements', err);
  }
}

export const panchayatApi = {
  // 1. GET /api/panchayat/village
  getVillageOverview: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/panchayat/village');
      return res.data;
    }
    await delay(180);
    return JSON.parse(JSON.stringify(MOCK_VILLAGE_DATA));
  },

  // 2. GET /api/panchayat/dashboard
  getDashboard: async (wardFilter = 'ALL') => {
    if (!USE_MOCK) {
      const res = await api.get('/panchayat/dashboard', { params: { ward: wardFilter } });
      return res.data;
    }
    await delay(200);

    let issues = getStoredDepartmentIssues();
    if (wardFilter !== 'ALL') {
      issues = issues.filter((i) => i.ward?.toLowerCase().includes(wardFilter.toLowerCase()));
    }

    const totalComplaints = issues.length;
    const pendingComplaints = issues.filter((i) => i.status === 'PENDING').length;
    const inProgress = issues.filter((i) => i.status === 'IN_PROGRESS').length;
    const resolvedComplaints = issues.filter((i) => i.status === 'RESOLVED').length;
    const criticalIssues = issues.filter((i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED').length;

    const criticalList = issues
      .filter((i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED')
      .slice(0, 4);

    const recentComplaints = issues.slice(0, 6);
    const pendingApprovals = issues.filter((i) => i.status === 'PENDING').slice(0, 4);

    const projects = getStoredProjects();
    const activeProjects = projects.filter((p) => p.status === 'IN_PROGRESS' || p.status === 'APPROVED').slice(0, 4);

    return {
      village: MOCK_VILLAGE_DATA,
      stats: {
        totalComplaints,
        pendingComplaints,
        criticalIssues,
        inProgress,
        resolvedComplaints,
        avgResolutionTime: '18.4 hrs',
        resolutionRate: totalComplaints > 0 ? Math.round((resolvedComplaints / totalComplaints) * 100) : 0,
        registeredCitizens: MOCK_VILLAGE_DATA.demographics.registeredCitizens,
        activeWorkers: getStoredWorkers().length,
      },
      criticalList,
      recentComplaints,
      pendingApprovals,
      activeProjects,
    };
  },

  // 3. GET /api/panchayat/complaints
  getComplaints: async (filters = {}) => {
    if (!USE_MOCK) {
      const res = await api.get('/panchayat/complaints', { params: filters });
      return res.data;
    }
    await delay(180);

    let issues = getStoredDepartmentIssues();
    const { status, priority, category, ward, search } = filters;

    if (status && status !== 'ALL') {
      issues = issues.filter((i) => i.status === status);
    }
    if (priority && priority !== 'ALL') {
      issues = issues.filter((i) => i.priority === priority);
    }
    if (category && category !== 'ALL') {
      issues = issues.filter((i) => i.category === category);
    }
    if (ward && ward !== 'ALL') {
      issues = issues.filter((i) => i.ward?.toLowerCase().includes(ward.toLowerCase()));
    }
    if (search && search.trim()) {
      const q = search.toLowerCase();
      issues = issues.filter(
        (i) =>
          i.title?.toLowerCase().includes(q) ||
          i.id?.toLowerCase().includes(q) ||
          i.location?.address?.toLowerCase().includes(q) ||
          i.category?.toLowerCase().includes(q)
      );
    }

    return issues;
  },

  // 4. GET /api/panchayat/priority-queue
  getPriorityQueue: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/panchayat/priority-queue');
      return res.data;
    }
    await delay(180);

    const issues = getStoredDepartmentIssues();
    return issues
      .filter((i) => i.status !== 'RESOLVED' && i.status !== 'REJECTED')
      .sort((a, b) => (b.aiPriorityScore || 50) - (a.aiPriorityScore || 50));
  },

  // 5. PUT /api/panchayat/complaints/{id}/status
  updateComplaintStatus: async (complaintId, payload) => {
    if (!USE_MOCK) {
      const res = await api.put(`/panchayat/complaints/${complaintId}/status`, payload);
      return res.data;
    }
    await delay(250);

    const issues = getStoredDepartmentIssues();
    const index = issues.findIndex((i) => i.id === complaintId);
    if (index === -1) throw new Error('Complaint not found');

    const updated = {
      ...issues[index],
      status: payload.status || issues[index].status,
      resolutionProof: payload.resolutionProof || issues[index].resolutionProof,
      remarks: payload.remarks || issues[index].remarks,
      timeline: [
        ...(issues[index].timeline || []),
        {
          status: payload.status,
          title: `Status set to ${payload.status}`,
          description: payload.remarks || 'Updated by Grama Panchayat member desk',
          timestamp: new Date().toISOString(),
          actor: 'Panchayat Official'
        }
      ]
    };

    issues[index] = updated;
    saveStoredDepartmentIssues(issues);
    return updated;
  },

  // 6. POST /api/panchayat/complaints/{id}/assign
  assignWorker: async (complaintId, workerId, notes = '') => {
    if (!USE_MOCK) {
      const res = await api.post(`/panchayat/complaints/${complaintId}/assign`, { workerId, notes });
      return res.data;
    }
    await delay(250);

    const workers = getStoredWorkers();
    const worker = workers.find((w) => w.id === workerId);
    const workerName = worker ? worker.name : 'Panchayat Crew';

    const issues = getStoredDepartmentIssues();
    const index = issues.findIndex((i) => i.id === complaintId);
    if (index === -1) throw new Error('Complaint not found');

    const updated = {
      ...issues[index],
      status: 'IN_PROGRESS',
      assignedTo: workerName,
      assignedWorkerId: workerId,
      assignedAt: new Date().toISOString(),
      timeline: [
        ...(issues[index].timeline || []),
        {
          status: 'IN_PROGRESS',
          title: `Work order dispatched to ${workerName}`,
          description: notes || `Assigned to ${workerName} by Grama Panchayat Member desk`,
          timestamp: new Date().toISOString(),
          actor: 'Panchayat Official'
        }
      ]
    };

    issues[index] = updated;
    saveStoredDepartmentIssues(issues);

    if (worker) {
      worker.activeTasks = (worker.activeTasks || 0) + 1;
      saveStoredWorkers(workers);
    }

    return updated;
  },

  // 7. POST /api/panchayat/complaints/{id}/reject
  rejectComplaint: async (complaintId, reason) => {
    if (!USE_MOCK) {
      const res = await api.post(`/panchayat/complaints/${complaintId}/reject`, { reason });
      return res.data;
    }
    await delay(200);

    const issues = getStoredDepartmentIssues();
    const index = issues.findIndex((i) => i.id === complaintId);
    if (index === -1) throw new Error('Complaint not found');

    const updated = {
      ...issues[index],
      status: 'REJECTED',
      rejectionReason: reason,
      timeline: [
        ...(issues[index].timeline || []),
        {
          status: 'REJECTED',
          title: 'Complaint Rejected with Remarks',
          description: reason,
          timestamp: new Date().toISOString(),
          actor: 'Panchayat Official'
        }
      ]
    };

    issues[index] = updated;
    saveStoredDepartmentIssues(issues);
    return updated;
  },

  // 8. POST /api/panchayat/complaints/{id}/accept
  acceptComplaint: async (complaintId, notes = '') => {
    if (!USE_MOCK) {
      const res = await api.post(`/panchayat/complaints/${complaintId}/accept`, { notes });
      return res.data;
    }
    await delay(200);

    const issues = getStoredDepartmentIssues();
    const index = issues.findIndex((i) => i.id === complaintId);
    if (index === -1) throw new Error('Complaint not found');

    const updated = {
      ...issues[index],
      status: 'IN_PROGRESS',
      timeline: [
        ...(issues[index].timeline || []),
        {
          status: 'ACCEPTED',
          title: 'Complaint Accepted by Panchayat',
          description: notes || 'Verified and queued for dispatch',
          timestamp: new Date().toISOString(),
          actor: 'Panchayat Member'
        }
      ]
    };

    issues[index] = updated;
    saveStoredDepartmentIssues(issues);
    return updated;
  },

  // 9. GET /api/panchayat/projects
  getProjects: async (statusFilter = 'ALL') => {
    if (!USE_MOCK) {
      const res = await api.get('/panchayat/projects', { params: { status: statusFilter } });
      return res.data;
    }
    await delay(180);

    let projects = getStoredProjects();
    if (statusFilter && statusFilter !== 'ALL') {
      projects = projects.filter((p) => p.status === statusFilter);
    }
    return projects;
  },

  // 10. POST /api/panchayat/projects
  createProject: async (projectData) => {
    if (!USE_MOCK) {
      const res = await api.post('/panchayat/projects', projectData);
      return res.data;
    }
    await delay(250);

    const projects = getStoredProjects();
    const newId = `PRJ-2026-${String(projects.length + 1).padStart(2, '0')}`;
    const newProject = {
      id: newId,
      ...projectData,
      progressPercentage: Number(projectData.progressPercentage || 0),
      budgetLakhs: Number(projectData.budgetLakhs || 0),
      createdAt: new Date().toISOString(),
      lat: projectData.lat || 30.8655,
      lng: projectData.lng || 75.7680,
    };

    projects.unshift(newProject);
    saveStoredProjects(projects);
    return newProject;
  },

  // 11. PUT /api/panchayat/projects/{id}
  updateProject: async (projectId, projectData) => {
    if (!USE_MOCK) {
      const res = await api.put(`/panchayat/projects/${projectId}`, projectData);
      return res.data;
    }
    await delay(250);

    const projects = getStoredProjects();
    const index = projects.findIndex((p) => p.id === projectId);
    if (index === -1) throw new Error('Project not found');

    const updated = {
      ...projects[index],
      ...projectData,
      progressPercentage: Number(projectData.progressPercentage ?? projects[index].progressPercentage),
      budgetLakhs: Number(projectData.budgetLakhs ?? projects[index].budgetLakhs),
      updatedAt: new Date().toISOString()
    };

    projects[index] = updated;
    saveStoredProjects(projects);
    return updated;
  },

  // 12. DELETE /api/panchayat/projects/{id}
  deleteProject: async (projectId) => {
    if (!USE_MOCK) {
      const res = await api.delete(`/panchayat/projects/${projectId}`);
      return res.data;
    }
    await delay(200);

    const projects = getStoredProjects();
    const filtered = projects.filter((p) => p.id !== projectId);
    saveStoredProjects(filtered);
    return { success: true, id: projectId };
  },

  // 13. GET /api/panchayat/workers
  getWorkers: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/panchayat/workers');
      return res.data;
    }
    await delay(180);
    return getStoredWorkers();
  },

  // 14. POST /api/panchayat/workers
  createWorker: async (workerData) => {
    if (!USE_MOCK) {
      const res = await api.post('/panchayat/workers', workerData);
      return res.data;
    }
    await delay(250);

    const workers = getStoredWorkers();
    const newWorker = {
      id: `w_${Date.now()}`,
      activeTasks: 0,
      completedTasks: 0,
      status: 'AVAILABLE',
      rating: 4.8,
      ...workerData,
    };

    workers.unshift(newWorker);
    saveStoredWorkers(workers);
    return newWorker;
  },

  // 15. GET /api/panchayat/announcements
  getAnnouncements: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/panchayat/announcements');
      return res.data;
    }
    await delay(180);
    return getStoredAnnouncements();
  },

  // 16. POST /api/panchayat/announcements
  createAnnouncement: async (announcementData) => {
    if (!USE_MOCK) {
      const res = await api.post('/panchayat/announcements', announcementData);
      return res.data;
    }
    await delay(250);

    const list = getStoredAnnouncements();
    const newAnn = {
      id: `ann_${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...announcementData
    };

    list.unshift(newAnn);
    saveStoredAnnouncements(list);
    return newAnn;
  },

  // 17. DELETE /api/panchayat/announcements/{id}
  deleteAnnouncement: async (id) => {
    if (!USE_MOCK) {
      const res = await api.delete(`/panchayat/announcements/${id}`);
      return res.data;
    }
    await delay(200);

    const list = getStoredAnnouncements();
    const filtered = list.filter((a) => a.id !== id);
    saveStoredAnnouncements(filtered);
    return { success: true, id };
  },

  // 18. GET /api/panchayat/reports
  getReports: async (timeRange = 'THIS_MONTH') => {
    if (!USE_MOCK) {
      const res = await api.get('/panchayat/reports', { params: { range: timeRange } });
      return res.data;
    }
    await delay(250);

    const issues = getStoredDepartmentIssues();
    const total = issues.length;
    const resolved = issues.filter((i) => i.status === 'RESOLVED').length;
    const inProgress = issues.filter((i) => i.status === 'IN_PROGRESS').length;
    const pending = issues.filter((i) => i.status === 'PENDING').length;

    return {
      kpis: {
        totalComplaints: total,
        resolvedComplaints: resolved,
        pendingComplaints: pending,
        inProgressComplaints: inProgress,
        resolutionRate: total > 0 ? Math.round((resolved / total) * 100) : 0,
        avgResolutionHours: 18.4,
        citizenSatisfaction: 94.6,
      },
      categoryDistribution: [
        { name: 'Roads & Potholes', count: 18, color: '#0D9488' },
        { name: 'Garbage & Waste', count: 14, color: '#10B981' },
        { name: 'Streetlights', count: 9, color: '#F59E0B' },
        { name: 'Drainage & Water', count: 11, color: '#3B82F6' },
        { name: 'Drinking Water', count: 6, color: '#06B6D4' },
      ],
      wardPerformance: MOCK_VILLAGE_DATA.wards,
    };
  }
};
