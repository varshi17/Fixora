import api from './axios';
import { MOCK_CITIZENS_LIST, MOCK_OFFICIALS_LIST, MOCK_WORKERS_LIST } from '../mocks/users';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

function getStored(key, initial) {
  const data = localStorage.getItem(key);
  if (data) {
    try { return JSON.parse(data); } catch { return initial; }
  }
  localStorage.setItem(key, JSON.stringify(initial));
  return initial;
}

function saveStored(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export const userApi = {
  getCitizens: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/citizens');
      return res.data;
    }
    await delay(200);
    return getStored('fixora_citizens', MOCK_CITIZENS_LIST);
  },

  getOfficials: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/admin/officials');
      return res.data;
    }
    await delay(200);
    return getStored('fixora_officials', MOCK_OFFICIALS_LIST);
  },

  getWorkers: async (department) => {
    if (!USE_MOCK) {
      const res = await api.get('/workers', { params: { department } });
      return res.data;
    }
    await delay(200);
    const workers = getStored('fixora_workers', MOCK_WORKERS_LIST);
    if (department && department !== 'ALL') {
      return workers.filter((w) => w.department === department);
    }
    return workers;
  },

  addCitizen: async (citizenData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/citizens', citizenData);
      return res.data;
    }
    await delay(300);
    const list = getStored('fixora_citizens', MOCK_CITIZENS_LIST);
    const created = {
      id: 'c_' + Date.now(),
      ...citizenData,
      reportsCount: 0,
      points: 50,
      status: 'ACTIVE',
      joinedDate: new Date().toISOString().split('T')[0]
    };
    saveStored('fixora_citizens', [created, ...list]);
    return created;
  },

  addOfficial: async (officialData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/officials', officialData);
      return res.data;
    }
    await delay(300);
    const list = getStored('fixora_officials', MOCK_OFFICIALS_LIST);
    const created = {
      id: 'o_' + Date.now(),
      ...officialData,
      status: 'ACTIVE'
    };
    saveStored('fixora_officials', [created, ...list]);
    return created;
  },

  addWorker: async (workerData) => {
    if (!USE_MOCK) {
      const res = await api.post('/admin/workers', workerData);
      return res.data;
    }
    await delay(300);
    const list = getStored('fixora_workers', MOCK_WORKERS_LIST);
    const created = {
      id: 'w_' + Date.now(),
      ...workerData,
      activeTasks: 0,
      status: 'AVAILABLE'
    };
    saveStored('fixora_workers', [created, ...list]);
    return created;
  },

  toggleUserStatus: async (type, id) => {
    if (!USE_MOCK) {
      const res = await api.patch(`/admin/users/${id}/toggle-status`);
      return res.data;
    }
    await delay(200);
    const key = type === 'citizen' ? 'fixora_citizens' : type === 'official' ? 'fixora_officials' : 'fixora_workers';
    const initial = type === 'citizen' ? MOCK_CITIZENS_LIST : type === 'official' ? MOCK_OFFICIALS_LIST : MOCK_WORKERS_LIST;
    const list = getStored(key, initial);
    const updated = list.map((item) =>
      item.id === id ? { ...item, status: item.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' } : item
    );
    saveStored(key, updated);
    return updated.find((i) => i.id === id);
  }
};
