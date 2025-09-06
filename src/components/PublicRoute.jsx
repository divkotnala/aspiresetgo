// src/components/PublicRoute.jsx

import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const PublicRoute = ({ children }) => {
  const { user } = useSelector((state) => state.auth);

  // If the user IS logged in, redirect them away from this page
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  // If the user is NOT logged in, show the page
  return children;
};

export default PublicRoute;