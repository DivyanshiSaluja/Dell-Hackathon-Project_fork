import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import type { UserRole } from '../../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles 
}) => {
  const { isLoggedIn, currentUser } = useAuthStore();
  const location = useLocation();

  if (!isLoggedIn || !currentUser) {
    // Redirect to login but save the current location they were trying to access
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Handle wrong role access redirects
  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    const roleDashboards: Record<UserRole, string> = {
      organizer: '/organizer',
      participant: '/participant',
      reviewer: '/reviewer'
    };
    return <Navigate to={roleDashboards[currentUser.role]} replace />;
  }

  // Profile setup redirect:
  // If user signed up but hasn't completed reviewer profile / participant profile,
  // redirect them to setup form first (unless they are already on it)
  const isSetupPath = location.pathname.includes('/profile') || location.pathname.includes('/register');
  if (!currentUser.isProfileComplete && !isSetupPath) {
    if (currentUser.role === 'reviewer') {
      return <Navigate to="/reviewer/profile" replace />;
    }
  }

  return <>{children}</>;
};
