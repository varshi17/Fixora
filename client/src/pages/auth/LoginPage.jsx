import React from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { CitizenLoginPage } from './CitizenLoginPage';
import { LocalLoginPage } from './LocalLoginPage';
import { AdminLoginPage } from './AdminLoginPage';

/**
 * Common Login Route Handler (/login)
 * Supports ?role=citizen | ?role=local | ?role=admin
 * or location.state.requiredRole, cleanly routing to the
 * respective production-grade portal authentication view.
 */
export function LoginPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const queryRole = searchParams.get('role');
  const activeRole = queryRole || location.state?.requiredRole || location.state?.role || 'citizen';

  if (activeRole === 'admin') {
    return <AdminLoginPage />;
  }

  if (activeRole === 'local' || activeRole === 'panchayat') {
    return <LocalLoginPage />;
  }

  return <CitizenLoginPage />;
}
