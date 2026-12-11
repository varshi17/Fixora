import api from './axios';
import { getStoredIssues, saveStoredIssues } from '../mocks/issues';
import { ISSUE_CATEGORIES } from '../utils/constants';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const issueApi = {
  // Get ONLY the current logged-in citizen's reports (Strict privacy isolation)
  getMyIssues: async (userId, userEmail) => {
    if (!USE_MOCK) {
      const response = await api.get('/issues/my');
      return response.data;
    }
    await delay(150);
    const issues = getStoredIssues();
    const currentUser = JSON.parse(localStorage.getItem('fixora_current_user') || '{}');
    const uid = userId || currentUser.id || 'usr_citizen_01';
    const email = userEmail || currentUser.email || 'citizen@gmail.com';
    
    // Strict isolation: ONLY return issues reported by this citizen
    return issues.filter(
      (iss) =>
        iss.reportedBy?.id === uid ||
        iss.reportedBy?.email === email ||
        ((!uid || uid === 'usr_citizen_01') && (iss.reportedBy?.id === 'usr_citizen_01' || iss.reportedBy?.email === 'citizen@gmail.com')) ||
        (currentUser.isGuest && iss.reportedBy?.id === 'usr_guest')
    );
  },

  // Get single issue by ID
  getIssueById: async (id) => {
    if (!USE_MOCK) {
      const response = await api.get(`/issues/${id}`);
      return response.data;
    }
    await delay(150);
    const issues = getStoredIssues();
    const found = issues.find((i) => i.id === id);
    if (!found) throw new Error('Issue not found');
    return found;
  },

  // Get all issues (For Local Officials and Super Admin)
  getAllIssues: async (filters = {}) => {
    if (!USE_MOCK) {
      const response = await api.get('/issues', { params: filters });
      return response.data;
    }
    await delay(250);
    let list = [...getStoredIssues()];

    if (filters.status && filters.status !== 'ALL') {
      list = list.filter((i) => i.status === filters.status);
    }
    if (filters.category && filters.category !== 'ALL') {
      list = list.filter((i) => i.category === filters.category);
    }
    if (filters.department && filters.department !== 'ALL') {
      list = list.filter((i) => i.deptCode === filters.department || i.department === filters.department);
    }
    if (filters.ward && filters.ward !== 'ALL') {
      list = list.filter((i) => i.ward === filters.ward);
    }
    if (filters.priority && filters.priority !== 'ALL') {
      list = list.filter((i) => i.priority === filters.priority);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.address.toLowerCase().includes(q) ||
          i.id.toLowerCase().includes(q) ||
          (i.ward && i.ward.toLowerCase().includes(q))
      );
    }
    return list;
  },

  // Get nearby issues (For community feed and map)
  getNearbyIssues: async (params = {}) => {
    if (!USE_MOCK) {
      const response = await api.get('/issues/nearby', { params });
      return response.data;
    }
    await delay(200);
    return getStoredIssues();
  },

  // Create new report
  createIssue: async (reportData) => {
    if (!USE_MOCK) {
      const response = await api.post('/issues', reportData);
      return response.data;
    }
    await delay(450);
    const issues = getStoredIssues();
    const currentUser = JSON.parse(localStorage.getItem('fixora_current_user') || '{}');
    const categoryConfig = ISSUE_CATEGORIES.find((c) => c.id === reportData.category) || ISSUE_CATEGORIES[0];
    const ticketId = `FIX-2026-${Math.floor(1200 + Math.random() * 8700)}`;

    const newIssue = {
      id: ticketId,
      title: reportData.title || `${reportData.subcategory || categoryConfig.label} reported near ${reportData.ward ? reportData.ward.split('-')[1]?.trim() : 'Ludhiana'}`,
      description: reportData.description || 'Reported via Fixora Citizen Mobile Web App with verified photo proof.',
      category: reportData.category || 'Road/Pothole',
      subcategory: reportData.subcategory || '',
      customOtherText: reportData.customOtherText || '',
      status: 'PENDING',
      priority: reportData.aiPriority || 'HIGH',
      mandal: reportData.mandal || 'Ludhiana West',
      panchayat: reportData.panchayat || 'Baddowal Grama Panchayat',
      ward: reportData.ward || currentUser.ward || 'Ward 12 - Model Town Market',
      address: reportData.address || 'Model Town, Ludhiana, Punjab 141002',
      landmark: reportData.landmark || '',
      locationInstructions: reportData.locationInstructions || '',
      lat: reportData.lat || 30.8926,
      lng: reportData.lng || 75.8362,
      reportedBy: {
        id: currentUser.id || 'usr_guest',
        name: currentUser.name || 'Citizen Reporter',
        email: currentUser.email || 'citizen@gmail.com',
        avatar: currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'
      },
      photoUrl: reportData.photoUrl || (reportData.photos && reportData.photos[0]) || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800',
      additionalPhotos: reportData.additionalPhotos || (reportData.photos && reportData.photos.slice(1)) || [],
      department: categoryConfig.department,
      deptCode: categoryConfig.deptCode,
      reportedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      confirmationsCount: 1,
      userConfirmed: true,
      aiAnalysis: {
        category: reportData.category,
        confidence: reportData.aiConfidence || 0.95,
        severity: reportData.aiPriority || 'HIGH',
        priorityTier: reportData.aiPriority || 'HIGH',
        riskAssessment: 'Simulated AI Triage: Classified by Fixora Computer Vision. Routed to assigned zonal municipal department.',
        duplicateDetected: false
      },
      timeline: [
        {
          status: 'PENDING',
          title: 'Complaint Logged by Citizen',
          description: 'Filed with verified GPS coordinates and photo evidence.',
          timestamp: new Date().toISOString(),
          actor: currentUser.name || 'Citizen'
        },
        {
          status: 'ASSIGNED',
          title: `Auto-Routed to ${categoryConfig.deptCode}`,
          description: `Dispatched to ${categoryConfig.department} jurisdiction.`,
          timestamp: new Date(Date.now() + 60000).toISOString(),
          actor: 'Fixora AI Engine'
        }
      ]
    };

    const updated = [newIssue, ...issues];
    saveStoredIssues(updated);
    return newIssue;
  },

  // Confirm / Upvote an issue
  confirmIssue: async (id) => {
    if (!USE_MOCK) {
      const response = await api.post(`/issues/${id}/confirm`);
      return response.data;
    }
    await delay(150);
    const issues = getStoredIssues();
    const updated = issues.map((iss) => {
      if (iss.id === id) {
        const userConfirmed = !iss.userConfirmed;
        return {
          ...iss,
          confirmationsCount: userConfirmed ? (iss.confirmationsCount || 0) + 1 : Math.max(0, (iss.confirmationsCount || 1) - 1),
          userConfirmed
        };
      }
      return iss;
    });
    saveStoredIssues(updated);
    return updated.find((i) => i.id === id);
  },

  // Update status (Local Official or Super Admin) with resolution proof
  updateIssueStatus: async (id, { status, remarks, proofPhotoUrl, officerName, assignedWorker }) => {
    if (!USE_MOCK) {
      const response = await api.patch(`/issues/${id}/status`, { status, remarks, proofPhotoUrl, officerName, assignedWorker });
      return response.data;
    }
    await delay(250);
    const issues = getStoredIssues();
    const updated = issues.map((iss) => {
      if (iss.id === id) {
        const newTimeline = [...(iss.timeline || [])];
        const statusTitleMap = {
          ASSIGNED: assignedWorker ? `Assigned to ${assignedWorker}` : 'Assigned to Municipal Staff',
          IN_PROGRESS: 'Work Order Dispatched on Ground',
          RESOLVED: 'Resolution Completed & Verified',
          REJECTED: 'Complaint Declined or Duplicate'
        };

        newTimeline.push({
          status,
          title: statusTitleMap[status] || `Status updated to ${status}`,
          description: remarks || 'Official municipal status progression update.',
          timestamp: new Date().toISOString(),
          actor: officerName || 'Municipal Official'
        });

        const resObj = {
          ...iss,
          status,
          updatedAt: new Date().toISOString(),
          assignedWorker: assignedWorker || iss.assignedWorker,
          timeline: newTimeline
        };

        if (status === 'RESOLVED') {
          resObj.resolutionProof = {
            photoUrl: proofPhotoUrl || 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800',
            completedAt: new Date().toISOString(),
            remarks: remarks || 'Civic hazard rectified and cleared.',
            officerName: officerName || 'Municipal Executive Engineer'
          };
        }
        return resObj;
      }
      return iss;
    });
    saveStoredIssues(updated);
    return updated.find((i) => i.id === id);
  },

  // Proximity duplicate check
  findNearbySimilar: async (category, lat, lng) => {
    if (!USE_MOCK) {
      const response = await api.get('/issues/similar', { params: { category, lat, lng } });
      return response.data;
    }
    await delay(150);
    const issues = getStoredIssues();
    if (!category) return [];

    return issues.filter((i) => {
      if (i.category !== category) return false;
      if (i.status === 'RESOLVED' || i.status === 'REJECTED') return false;
      return true;
    }).slice(0, 2);
  },

  // Close verified issue (Citizen or Admin)
  closeIssue: async (id, remarks) => {
    if (!USE_MOCK) {
      const response = await api.post(`/issues/${id}/close`, { remarks });
      return response.data;
    }
    await delay(150);
    const issues = getStoredIssues();
    const updated = issues.map((iss) => (iss.id === id ? { ...iss, status: 'CLOSED', updatedAt: new Date().toISOString() } : iss));
    saveStoredIssues(updated);
    return updated.find((i) => i.id === id);
  },

  // Reopen issue if resolution is unsatisfactory (Citizen)
  reopenIssue: async (id, reason) => {
    if (!USE_MOCK) {
      const response = await api.post(`/issues/${id}/reopen`, { reason });
      return response.data;
    }
    await delay(150);
    const issues = getStoredIssues();
    const updated = issues.map((iss) => (iss.id === id ? { ...iss, status: 'REOPENED', updatedAt: new Date().toISOString() } : iss));
    saveStoredIssues(updated);
    return updated.find((i) => i.id === id);
  }
};
