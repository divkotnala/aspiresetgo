import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, status } = useSelector((state) => state.auth);
  const location = useLocation();

  // Show a loading indicator while we're checking for a user
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black/93">
        <div className="text-white text-xl">Loading your session...</div>
      </div>
    );
  }
  
  // 1. If we've finished checking and there's no user, redirect to login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  
  // 2. If the route requires specific roles and the user's role is not included, redirect
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect them to their dashboard, as they are logged in but not authorized
    return <Navigate to="/dashboard" replace />;
  }
  
  // If all checks pass, render the component
  return children;
};

export default ProtectedRoute;