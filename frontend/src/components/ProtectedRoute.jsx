import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {
  // Get user info stored during login
  const userRole = localStorage.getItem('userRole');

  if (!userRole) {
    // If not logged in at all, go to login
    return <Navigate to="/login" />;
  }

  if (allowedRole && userRole !== allowedRole) {
    // If logged in but role doesn't match, go to their rightful portal
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;