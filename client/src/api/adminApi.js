import api from './axios';
import { MOCK_USERS } from '../mocks/users';
import { MOCK_DEPARTMENTS } from '../mocks/departments';
import { MOCK_LOCATION_HIERARCHY, MOCK_WARDS } from '../mocks/locations';
import { MOCK_ANNOUNCEMENTS } from '../mocks/announcements';
import {
  MOCK_STATS_SUMMARY,
  MOCK_REPORTS_TREND,
  MOCK_CATEGORY_DISTRIBUTION,
  MOCK_DEPARTMENT_PERFORMANCE,
  MOCK_WARD_HOTSPOTS,
  MOCK_AUDIT_LOGS
} from '../mocks/stats';
import {
  MOCK_PANCHAYATS,
  MOCK_ADMIN_OFFICIALS,
  MOCK_AI_MONITORING,
  MOCK_CATEGORIES,
  MOCK_SYSTEM_SETTINGS
} from '../mocks/adminData';
import { INITIAL_ISSUES as MOCK_ISSUES } from '../mocks/issues';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

function getStored(key, initial) {
  const data = localStorage.getItem(key);
  if (data) {
    try {
      return JSON.parse(data);
    } catch {
      return initial;
    }
  }
  localStorage.setItem(key, JSON.stringify(initial));
  return initial;
}

function saveStored(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export const adminApi = {
  // 1. Dashboard Overview
  getDashboardSummary: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/dashboard');
      return res.data;
    }
    await delay(200);
    const users = getStored('fixora_users', MOCK_USERS);
    const officials = getStored('fixora_officials', MOCK_ADMIN_OFFICIALS);
    const panchayats = getStored('fixora_panchayats', MOCK_PANCHAYATS);
    const departments = getStored('fixora_departments', MOCK_DEPARTMENTS);
    const issues = getStored('fixora_issues_sih', MOCK_ISSUES);

    const totalCitizens = users.filter((u) => u.role === 'citizen' || u.role === 'user').length + 3840; // demo aggregate
    const resolvedCount = issues.filter((i) => i.status === 'RESOLVED').length;
    const pendingCount = issues.filter((i) => i.status === 'SUBMITTED' || i.status === 'UNDER_REVIEW').length;
    const criticalCount = issues.filter((i) => i.priority === 'CRITICAL' && i.status !== 'RESOLVED').length;

    return {
      kpis: {
        totalCitizens,
        totalOfficials: officials.length + 14,
        totalPanchayatsWards: panchayats.length + MOCK_WARDS.length,
        totalDepartments: departments.length,
        totalComplaints: 4892 + issues.length,
        resolvedComplaints: 4120 + resolvedCount,
        pendingComplaints: 42 + pendingCount,
        criticalComplaints: 6 + criticalCount
      },
      trendSeries: {
        daily: [
          { name: '08:00', received: 14, resolved: 11 },
          { name: '11:00', received: 28, resolved: 22 },
          { name: '14:00', received: 34, resolved: 29 },
          { name: '17:00', received: 22, resolved: 26 },
          { name: '20:00', received: 16, resolved: 18 }
        ],
        weekly: [
          { name: 'Mon', received: 84, resolved: 72 },
          { name: 'Tue', received: 96, resolved: 88 },
          { name: 'Wed', received: 112, resolved: 104 },
          { name: 'Thu', received: 90, resolved: 86 },
          { name: 'Fri', received: 105, resolved: 98 },
          { name: 'Sat', received: 64, resolved: 60 },
          { name: 'Sun', received: 48, resolved: 42 }
        ],
        monthly: MOCK_REPORTS_TREND,
        yearly: [
          { name: '2023', received: 3200, resolved: 2750 },
          { name: '2024', received: 4150, resolved: 3680 },
          { name: '2025', received: 4620, resolved: 4190 },
          { name: '2026 (YTD)', received: 4892, resolved: 4420 }
        ]
      },
      categoryDistribution: MOCK_CATEGORY_DISTRIBUTION,
      resolutionStatus: [
        { name: 'Resolved', value: 4120, fill: '#10b981' },
        { name: 'In Progress', value: 420, fill: '#0284c7' },
        { name: 'Pending Review', value: 260, fill: '#f59e0b' },
        { name: 'Rejected / Out of Scope', value: 92, fill: '#64748b' }
      ],
      departmentPerformance: MOCK_DEPARTMENT_PERFORMANCE,
      geographicalHotspots: MOCK_WARD_HOTSPOTS,
      panchayats: panchayats.slice(0, 5),
      underperformingDepartments: [
        { name: 'Public Works (PWD)', delayReason: 'Bitumen supply lag in Zone 3', pendingDaysAvg: 2.8, status: 'Notice Issued' },
        { name: 'Water Supply (WSSB)', delayReason: 'Deep bore replacement pipeline', pendingDaysAvg: 2.2, status: 'Under Review' }
      ]
    };
  },

  // 2. User Management
  getUsers: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/users');
      return res.data;
    }
    await delay(150);
    return getStored('fixora_users', MOCK_USERS);
  },

  addUser: async (userData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/users', userData);
      return res.data;
    }
    await delay(250);
    const users = getStored('fixora_users', MOCK_USERS);
    const created = {
      id: 'usr_' + Date.now(),
      status: 'ACTIVE',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120',
      registeredDate: new Date().toISOString(),
      ...userData
    };
    saveStored('fixora_users', [created, ...users]);
    return created;
  },

  updateUser: async (id, updates) => {
    if (!USE_MOCK) {
      const res = await api.put(`/admin/users/${id}`, updates);
      return res.data;
    }
    await delay(200);
    const users = getStored('fixora_users', MOCK_USERS);
    const updated = users.map((u) => (u.id === id ? { ...u, ...updates } : u));
    saveStored('fixora_users', updated);
    return true;
  },

  toggleUserStatus: async (id) => {
    if (!USE_MOCK) {
      const res = await api.patch(`/admin/users/${id}/toggle-status`);
      return res.data;
    }
    await delay(150);
    const users = getStored('fixora_users', MOCK_USERS);
    const updated = users.map((u) =>
      u.id === id ? { ...u, status: u.status === 'ACTIVE' ? 'DEACTIVATED' : 'ACTIVE' } : u
    );
    saveStored('fixora_users', updated);
    return true;
  },

  // 3. Citizen Management
  getCitizens: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/citizens');
      return res.data;
    }
    await delay(150);
    const users = getStored('fixora_users', MOCK_USERS);
    // Return all citizen accounts
    const citizens = users.filter((u) => u.role === 'citizen' || u.role === 'user');
    return citizens.concat([
      {
        id: 'usr_c_02',
        name: 'Simranjeet Singh Gill',
        email: 'simran.gill@gmail.com',
        phone: '+91 98140 *****',
        ward: 'Ward 7 - Sarabha Nagar',
        mandal: 'Ludhiana West',
        district: 'Ludhiana',
        totalComplaints: 7,
        resolvedComplaints: 6,
        confirmationsCount: 14,
        civicPoints: 1250,
        status: 'ACTIVE',
        registrationDate: '2026-06-12'
      },
      {
        id: 'usr_c_03',
        name: 'Pooja Chawla',
        email: 'pooja.chawla@gmail.com',
        phone: '+91 98888 *****',
        ward: 'Ward 15 - Dugri Phase 2',
        mandal: 'Ludhiana South',
        district: 'Ludhiana',
        totalComplaints: 5,
        resolvedComplaints: 4,
        confirmationsCount: 8,
        civicPoints: 920,
        status: 'ACTIVE',
        registrationDate: '2026-07-20'
      },
      {
        id: 'usr_c_04',
        name: 'Manpreet Kaur Sidhu',
        email: 'manpreet.sidhu@yahoo.co.in',
        phone: '+91 97799 *****',
        ward: 'Ward 4 - Civil Lines',
        mandal: 'Ludhiana East',
        district: 'Ludhiana',
        totalComplaints: 9,
        resolvedComplaints: 8,
        confirmationsCount: 22,
        civicPoints: 1680,
        status: 'ACTIVE',
        registrationDate: '2026-04-18'
      },
      {
        id: 'usr_c_05',
        name: 'Vikas Grover',
        email: 'vikas.grover@gmail.com',
        phone: '+91 98155 *****',
        ward: 'Ward 21 - Focal Point Extension',
        mandal: 'Ludhiana East',
        district: 'Ludhiana',
        totalComplaints: 3,
        resolvedComplaints: 2,
        confirmationsCount: 5,
        civicPoints: 640,
        status: 'ACTIVE',
        registrationDate: '2026-08-30'
      }
    ]);
  },

  // 4. Local Official Management
  getOfficials: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/officials');
      return res.data;
    }
    await delay(150);
    return getStored('fixora_officials', MOCK_ADMIN_OFFICIALS);
  },

  addOfficial: async (offData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/officials', offData);
      return res.data;
    }
    await delay(250);
    const list = getStored('fixora_officials', MOCK_ADMIN_OFFICIALS);
    const created = {
      id: 'off_' + Date.now(),
      status: 'ACTIVE',
      assignedTasks: 0,
      lastActive: 'Just registered',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120',
      ...offData
    };
    saveStored('fixora_officials', [created, ...list]);
    return created;
  },

  updateOfficial: async (id, updates) => {
    if (!USE_MOCK) {
      const res = await api.put(`/admin/officials/${id}`, updates);
      return res.data;
    }
    await delay(200);
    const list = getStored('fixora_officials', MOCK_ADMIN_OFFICIALS);
    const updated = list.map((o) => (o.id === id ? { ...o, ...updates } : o));
    saveStored('fixora_officials', updated);
    return true;
  },

  toggleOfficialStatus: async (id) => {
    if (!USE_MOCK) {
      const res = await api.patch(`/admin/officials/${id}/toggle-status`);
      return res.data;
    }
    await delay(150);
    const list = getStored('fixora_officials', MOCK_ADMIN_OFFICIALS);
    const updated = list.map((o) =>
      o.id === id ? { ...o, status: o.status === 'ACTIVE' ? 'DEACTIVATED' : 'ACTIVE' } : o
    );
    saveStored('fixora_officials', updated);
    return true;
  },

  resetOfficialPassword: async (id) => {
    if (!USE_MOCK) {
      const res = await api.post(`/admin/officials/${id}/reset-password`);
      return res.data;
    }
    await delay(200);
    return true;
  },

  // 5. Panchayats & Municipalities Management
  getPanchayats: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/panchayats');
      return res.data;
    }
    await delay(150);
    return getStored('fixora_panchayats', MOCK_PANCHAYATS);
  },

  addPanchayat: async (pData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/panchayats', pData);
      return res.data;
    }
    await delay(250);
    const list = getStored('fixora_panchayats', MOCK_PANCHAYATS);
    const created = {
      id: 'panch_' + Date.now(),
      status: 'ACTIVE',
      totalComplaints: 0,
      resolvedComplaints: 0,
      pendingComplaints: 0,
      criticalActive: 0,
      resolutionRate: '100%',
      avgTurnaroundHours: 12.0,
      ...pData
    };
    saveStored('fixora_panchayats', [created, ...list]);
    return created;
  },

  updatePanchayat: async (id, updates) => {
    if (!USE_MOCK) {
      const res = await api.put(`/admin/panchayats/${id}`, updates);
      return res.data;
    }
    await delay(200);
    const list = getStored('fixora_panchayats', MOCK_PANCHAYATS);
    const updated = list.map((p) => (p.id === id ? { ...p, ...updates } : p));
    saveStored('fixora_panchayats', updated);
    return true;
  },

  // 6. Geographical Locations
  getLocationHierarchy: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/locations');
      return res.data;
    }
    await delay(150);
    return getStored('fixora_locations', MOCK_LOCATION_HIERARCHY);
  },

  addDistrict: async (distData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/locations/districts', distData);
      return res.data;
    }
    await delay(200);
    const loc = getStored('fixora_locations', MOCK_LOCATION_HIERARCHY);
    const newDist = {
      id: 'dist_' + Date.now(),
      name: distData.name,
      headquarters: distData.headquarters || distData.name,
      totalMandals: 0,
      mandals: []
    };
    loc.districts.push(newDist);
    saveStored('fixora_locations', loc);
    return newDist;
  },

  addMandal: async (districtId, mandalData) => {
    if (!USE_MOCK) {
      const res = await api.post(`/admin/locations/districts/${districtId}/mandals`, mandalData);
      return res.data;
    }
    await delay(200);
    const loc = getStored('fixora_locations', MOCK_LOCATION_HIERARCHY);
    const targetDist = loc.districts.find((d) => d.id === districtId);
    if (targetDist) {
      const newMandal = {
        id: 'mandal_' + Date.now(),
        name: mandalData.name,
        tehsildar: mandalData.tehsildar || 'Designated Tehsildar',
        panchayatsWards: []
      };
      targetDist.mandals.push(newMandal);
      targetDist.totalMandals = targetDist.mandals.length;
      saveStored('fixora_locations', loc);
      return newMandal;
    }
    return null;
  },

  getWards: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/locations/wards');
      return res.data;
    }
    await delay(150);
    return MOCK_WARDS;
  },

  // 7. Department Management
  getDepartments: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/departments');
      return res.data;
    }
    await delay(150);
    return getStored('fixora_departments', MOCK_DEPARTMENTS);
  },

  addDepartment: async (deptData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/departments', deptData);
      return res.data;
    }
    await delay(250);
    const list = getStored('fixora_departments', MOCK_DEPARTMENTS);
    const created = {
      id: 'dept_' + Date.now(),
      activeComplaints: 0,
      resolvedComplaints: 0,
      ...deptData
    };
    saveStored('fixora_departments', [...list, created]);
    return created;
  },

  updateDepartment: async (id, updates) => {
    if (!USE_MOCK) {
      const res = await api.put(`/admin/departments/${id}`, updates);
      return res.data;
    }
    await delay(200);
    const list = getStored('fixora_departments', MOCK_DEPARTMENTS);
    const updated = list.map((d) => (d.id === id ? { ...d, ...updates } : d));
    saveStored('fixora_departments', updated);
    return true;
  },

  // 8. Global Complaint Management
  getAllIssues: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/issues');
      return res.data;
    }
    await delay(200);
    return getStored('fixora_issues_sih', MOCK_ISSUES);
  },

  escalateIssue: async (id, reason) => {
    if (!USE_MOCK) {
      const res = await api.post(`/admin/issues/${id}/escalate`, { reason });
      return res.data;
    }
    await delay(250);
    const list = getStored('fixora_issues_sih', MOCK_ISSUES);
    const updated = list.map((i) =>
      i.id === id
        ? {
            ...i,
            priority: 'CRITICAL',
            escalatedByAdmin: true,
            escalationReason: reason || 'Super Admin Emergency Escalation'
          }
        : i
    );
    saveStored('fixora_issues_sih', updated);
    return true;
  },

  reassignDepartment: async (id, deptCode, deptName) => {
    if (!USE_MOCK) {
      const res = await api.post(`/admin/issues/${id}/reassign`, { deptCode, deptName });
      return res.data;
    }
    await delay(250);
    const list = getStored('fixora_issues_sih', MOCK_ISSUES);
    const updated = list.map((i) =>
      i.id === id
        ? {
            ...i,
            deptCode,
            department: deptName,
            status: 'ASSIGNED',
            reassignedByAdmin: true
          }
        : i
    );
    saveStored('fixora_issues_sih', updated);
    return true;
  },

  // 9. AI Monitoring Centre
  getAiMonitoringData: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/ai/monitoring');
      return res.data;
    }
    await delay(200);
    return getStored('fixora_ai_monitoring', MOCK_AI_MONITORING);
  },

  overrideAiClassification: async (misId, targetDeptCode, targetDeptName, targetCategory) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/ai/override', { misId, targetDeptCode, targetDeptName, targetCategory });
      return res.data;
    }
    await delay(300);
    const data = getStored('fixora_ai_monitoring', MOCK_AI_MONITORING);
    data.misclassificationQueue = data.misclassificationQueue.filter((m) => m.id !== misId);
    saveStored('fixora_ai_monitoring', data);
    return true;
  },

  // 10. Category Management
  getCategories: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/categories');
      return res.data;
    }
    await delay(150);
    return getStored('fixora_categories', MOCK_CATEGORIES);
  },

  addCategory: async (catData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/categories', catData);
      return res.data;
    }
    await delay(250);
    const list = getStored('fixora_categories', MOCK_CATEGORIES);
    const created = {
      id: 'cat_' + Date.now(),
      totalReported: 0,
      activeComplaints: 0,
      ...catData
    };
    saveStored('fixora_categories', [...list, created]);
    return created;
  },

  updateCategory: async (id, updates) => {
    if (!USE_MOCK) {
      const res = await api.put(`/admin/categories/${id}`, updates);
      return res.data;
    }
    await delay(200);
    const list = getStored('fixora_categories', MOCK_CATEGORIES);
    const updated = list.map((c) => (c.id === id ? { ...c, ...updates } : c));
    saveStored('fixora_categories', updated);
    return true;
  },

  deleteCategory: async (id) => {
    if (!USE_MOCK) {
      const res = await api.delete(`/admin/categories/${id}`);
      return res.data;
    }
    await delay(200);
    const list = getStored('fixora_categories', MOCK_CATEGORIES);
    saveStored(
      'fixora_categories',
      list.filter((c) => c.id !== id)
    );
    return true;
  },

  // 11. Announcements
  getAnnouncements: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/announcements');
      return res.data;
    }
    await delay(150);
    return getStored('fixora_announcements', MOCK_ANNOUNCEMENTS);
  },

  createAnnouncement: async (annData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/announcements', annData);
      return res.data;
    }
    await delay(250);
    const list = getStored('fixora_announcements', MOCK_ANNOUNCEMENTS);
    const created = {
      id: 'ann_' + Date.now(),
      publishedAt: new Date().toISOString(),
      ...annData
    };
    saveStored('fixora_announcements', [created, ...list]);
    return created;
  },

  deleteAnnouncement: async (id) => {
    if (!USE_MOCK) {
      const res = await api.delete(`/admin/announcements/${id}`);
      return res.data;
    }
    await delay(150);
    const list = getStored('fixora_announcements', MOCK_ANNOUNCEMENTS);
    saveStored(
      'fixora_announcements',
      list.filter((a) => a.id !== id)
    );
    return true;
  },

  // 12. Audit Logs
  getAuditLogs: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/audit-logs');
      return res.data;
    }
    await delay(150);
    return getStored('fixora_audit_logs', MOCK_AUDIT_LOGS);
  },

  // 13. System Settings
  getSystemSettings: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/settings');
      return res.data;
    }
    await delay(150);
    return getStored('fixora_system_settings', MOCK_SYSTEM_SETTINGS);
  },

  saveSystemSettings: async (settings) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/settings', settings);
      return res.data;
    }
    await delay(250);
    saveStored('fixora_system_settings', settings);
    return true;
  }
};
