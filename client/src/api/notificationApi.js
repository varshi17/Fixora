import api from './axios';
import { MOCK_NOTIFICATIONS } from '../mocks/notifications';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

function getStored() {
  const data = localStorage.getItem('fixora_notifications');
  if (data) {
    try { return JSON.parse(data); } catch { return MOCK_NOTIFICATIONS; }
  }
  localStorage.setItem('fixora_notifications', JSON.stringify(MOCK_NOTIFICATIONS));
  return MOCK_NOTIFICATIONS;
}

function saveStored(data) {
  localStorage.setItem('fixora_notifications', JSON.stringify(data));
}

export const notificationApi = {
  getNotifications: async () => {
    if (!USE_MOCK) {
      const res = await api.get('/notifications');
      return res.data;
    }
    await delay(150);
    return getStored();
  },

  markAsRead: async (id) => {
    if (!USE_MOCK) {
      const res = await api.patch(`/notifications/${id}/read`);
      return res.data;
    }
    await delay(100);
    const list = getStored();
    const updated = list.map((n) => (n.id === id ? { ...n, read: true } : n));
    saveStored(updated);
    return updated;
  },

  markAllAsRead: async () => {
    if (!USE_MOCK) {
      const res = await api.patch('/notifications/read-all');
      return res.data;
    }
    await delay(100);
    const list = getStored();
    const updated = list.map((n) => ({ ...n, read: true }));
    saveStored(updated);
    return updated;
  }
};
