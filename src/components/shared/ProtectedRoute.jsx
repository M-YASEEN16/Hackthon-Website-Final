import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * ProtectedRoute — redirects unauthenticated users to /auth
 * Logged-in users pass through to the nested <Outlet />
 */
export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  // While auth state is loading, show nothing (prevents flash)
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0EDE8]">
        <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not logged in → go to auth page
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // Logged in → render the child routes
  return <Outlet />;
}
