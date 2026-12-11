import api from './axios';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));

export const workerApi = {
  // Get Worker Dashboard overview
  getDashboard: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/worker/dashboard');
      return res.data;
    }
    await delay(150);
    return {
      activeOrders: 2,
      completedOrders: 48,
      currentWorkload: 2,
      rating: 4.8,
      recentAssignments: []
    };
  },

  // Get assigned work orders
  getAssignments: async (status = 'ALL') => {
    if (!USE_MOCK) {
      const res = await api.get('/worker/assignments', { params: { status } });
      return res.data;
    }
    await delay(150);
    return [];
  },

  // Get single assignment detail
  getAssignmentDetails: async (id) => {
    if (!USE_MOCK) {
      const res = await api.get(`/worker/assignments/${id}`);
      return res.data;
    }
    await delay(150);
    return null;
  },

  // Accept work order
  acceptAssignment: async (id) => {
    if (!USE_MOCK) {
      const res = await api.post(`/worker/assignments/${id}/accept`);
      return res.data;
    }
    await delay(200);
    return { success: true, status: 'ACCEPTED' };
  },

  // Reject work order
  rejectAssignment: async (id, reason) => {
    if (!USE_MOCK) {
      const res = await api.post(`/worker/assignments/${id}/reject`, { reason });
      return res.data;
    }
    await delay(200);
    return { success: true, status: 'REJECTED' };
  },

  // Complete work order with verification proof
  completeAssignment: async (id, { proofPhotoUrl, remarks }) => {
    if (!USE_MOCK) {
      const res = await api.post(`/worker/assignments/${id}/complete`, { proofPhotoUrl, remarks });
      return res.data;
    }
    await delay(250);
    return { success: true, status: 'RESOLVED' };
  },

  // Get worker profile
  getProfile: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/worker/profile');
      return res.data;
    }
    await delay(150);
    return null;
  }
};
