import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

/**
 * ProtectedRoute Component
 * Enforces strict role isolation across Citizen, Grama Panchayat, and Super Admin portals.
 */
export function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="w-9 h-9 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // 1. Not Authenticated -> Redirect to unified /login page
  if (!isAuthenticated || !user) {
    const primaryRequiredRole = allowedRoles?.[0] || 'citizen';
    return (
      <Navigate
        to="/login"
        state={{ from: location, requiredRole: primaryRequiredRole }}
        replace
      />
    );
  }

  // 2. Strict Role Authorization Validation
  const userRole = (user.role || '').toLowerCase();
  const isAuthorized = allowedRoles?.some((role) => {
    const r = role.toLowerCase();
    if (r === 'citizen' || r === 'user') {
      return userRole === 'citizen' || userRole === 'user';
    }
    if (r === 'local' || r === 'panchayat') {
      return userRole === 'local' || userRole === 'panchayat';
    }
    if (r === 'admin') {
      return userRole === 'admin';
    }
    return userRole === r;
  });

  if (allowedRoles && !isAuthorized) {
    toast.error(
      `Access Denied: Your account role (${userRole.toUpperCase()}) cannot access this portal. Role isolation is strictly enforced.`,
      { duration: 4000 }
    );

    // Redirect strictly to the user's authorized home portal
    if (userRole === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    if (userRole === 'local' || userRole === 'panchayat') {
      return <Navigate to="/local/dashboard" replace />;
    }
    return <Navigate to="/citizen/dashboard" replace />;
  }

  return children;
}
