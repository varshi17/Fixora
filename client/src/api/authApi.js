import api from './axios';
import { MOCK_USERS } from '../mocks/users';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export const authApi = {
  login: async ({ email, password, role: selectedRole }) => {
    if (!USE_MOCK) {
      const response = await api.post('/auth/login', { email, password, role: selectedRole });
      return response.data;
    }

    await delay(250);

    // Look for matching demo user
    const user = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!user || user.password !== password) {
      throw {
        response: {
          data: {
            message: 'Invalid email/ID or password. Use demo accounts: citizen@gmail.com / citizen123, local@gmail.com / local123, or admin@gmail.com / admin123'
          }
        }
      };
    }

    // Role Validation against the UI Role Dropdown
    if (selectedRole) {
      const roleNormalized = user.role.toLowerCase();
      let matches = false;

      if (selectedRole === 'citizen' && (roleNormalized === 'citizen' || roleNormalized === 'user')) {
        matches = true;
      } else if (selectedRole === 'local' && (roleNormalized === 'local' || roleNormalized === 'panchayat')) {
        matches = true;
      } else if (selectedRole === 'admin' && roleNormalized === 'admin') {
        matches = true;
      }

      if (!matches) {
        const roleLabels = {
          citizen: 'Citizen',
          local: 'Grama Panchayat Member',
          admin: 'Super Admin'
        };
        const actualRoleLabels = {
          citizen: 'Citizen',
          user: 'Citizen',
          local: 'Grama Panchayat Member',
          panchayat: 'Grama Panchayat Member',
          admin: 'Super Admin'
        };

        throw {
          response: {
            data: {
              message: `Role mismatch: You selected "${roleLabels[selectedRole] || selectedRole}", but these credentials belong to a ${actualRoleLabels[roleNormalized] || user.role} account. Please select the corresponding role in the dropdown.`
            }
          }
        };
      }
    }

    const token = `mock_jwt_${user.role}_${user.id}_${Date.now()}`;
    return {
      token,
      user: { ...user, password: undefined }
    };
  },

  register: async (userData) => {
    if (!USE_MOCK) {
      const response = await api.post('/auth/register', userData);
      return response.data;
    }

    await delay(300);
    const newUser = {
      id: 'usr_' + Date.now(),
      name: userData.name,
      email: userData.email,
      phone: userData.phone || '+91 98765 00000',
      role: 'citizen',
      ward: userData.ward || 'Ward 12 - Model Town Market',
      mandal: 'Ludhiana West',
      district: 'Ludhiana',
      city: 'Ludhiana',
      status: 'ACTIVE',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      stats: {
        totalReports: 0,
        pending: 0,
        inProgress: 0,
        resolved: 0,
        civicPoints: 100, // Welcome points
        impactCount: 0
      },
      badges: [
        { id: 'registered', name: 'Citizen Registered', icon: 'UserCheck', date: new Date().toISOString().split('T')[0], desc: 'Joined Fixora community' }
      ]
    };

    const token = `mock_jwt_citizen_${newUser.id}_${Date.now()}`;
    return { token, user: newUser };
  },

  guestLogin: async () => {
    if (!USE_MOCK) {
      const response = await api.post('/auth/guest');
      return response.data;
    }
    await delay(150);
    const guestUser = {
      id: 'usr_guest',
      name: 'Guest Citizen',
      email: 'guest@fixora.local',
      role: 'citizen',
      isGuest: true,
      ward: 'Ward 12 - Model Town Market',
      mandal: 'Ludhiana West',
      district: 'Ludhiana',
      city: 'Ludhiana',
      status: 'ACTIVE',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      stats: {
        totalReports: 0,
        pending: 0,
        inProgress: 0,
        resolved: 0,
        civicPoints: 0,
        impactCount: 0
      },
      badges: []
    };

    const token = `mock_guest_token_${Date.now()}`;
    return { token, user: guestUser };
  },

  getProfile: async () => {
    if (!USE_MOCK) {
      const response = await api.get('/auth/me');
      return response.data;
    }
    const current = localStorage.getItem('fixora_current_user');
    return current ? JSON.parse(current) : null;
  },

  updateProfile: async (updatedData) => {
    if (!USE_MOCK) {
      const response = await api.put('/auth/profile', updatedData);
      return response.data;
    }
    await delay(200);
    const current = JSON.parse(localStorage.getItem('fixora_current_user') || '{}');
    const merged = { ...current, ...updatedData };
    localStorage.setItem('fixora_current_user', JSON.stringify(merged));
    return merged;
  }
};
