import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Session is null unless explicitly logged in via /login or persisted in localStorage
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('fixora_current_user');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('fixora_token') || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('fixora_current_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('fixora_current_user');
    }
  }, [user]);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const data = await authApi.login(credentials);
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('fixora_token', data.token);
      localStorage.setItem('fixora_current_user', JSON.stringify(data.user));
      toast.success(`Welcome back, ${data.user.name}!`);
      return data.user;
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Login failed. Please check credentials.';
      toast.error(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const data = await authApi.register(formData);
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('fixora_token', data.token);
      localStorage.setItem('fixora_current_user', JSON.stringify(data.user));
      toast.success(`Welcome to Fixora, ${data.user.name}!`);
      return data.user;
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      toast.error(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const loginAsGuest = async () => {
    setLoading(true);
    try {
      const data = await authApi.guestLogin();
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('fixora_token', data.token);
      localStorage.setItem('fixora_current_user', JSON.stringify(data.user));
      toast.success('Browsing as Guest Citizen');
      return data.user;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('fixora_token');
    localStorage.removeItem('fixora_current_user');
    toast.success('Logged out successfully');
  };

  const updateUser = (fields) => {
    setUser((prev) => ({ ...prev, ...fields }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        role: user?.role || null,
        loading,
        login,
        register,
        loginAsGuest,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
