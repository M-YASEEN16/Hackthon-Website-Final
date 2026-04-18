import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * AdminRoute — ensures only authenticated users with the "Admin" role
 * can access nested child routes.
 */
export default function AdminRoute() {
  const { user, loading } = useAuth();

  // Wait for auth to resolve
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0EDE8]">
        <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not logged in or not an Admin -> redirect to dashboard (or auth)
  if (!user) return <Navigate to="/auth" replace />;
  
  if (user.role !== 'Admin') {
    return <Navigate to="/dashboard" replace />;
  }

  // Authenticated as Admin -> proceed
  return <Outlet />;
}
