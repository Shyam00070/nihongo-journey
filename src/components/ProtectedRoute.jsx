
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Wait until authentication status is checked
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F6F2]">
        <p className="text-[#B83A3A] text-lg">
          Checking your account...
        </p>
      </div>
    );
  }

  // Redirect users who are not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Allow authenticated users
  return children;
}

export default ProtectedRoute;
