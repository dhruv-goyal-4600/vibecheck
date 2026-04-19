import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="font-headline italic text-2xl text-primary animate-pulse">Loading...</div>
      </div>
    );
  }

  if (!isLoggedIn) {
     // Optional: You could show a toast or alert here
     return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
