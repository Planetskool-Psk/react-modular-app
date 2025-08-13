import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@acme/shared";
import DashboardModule from "./Module";

// Main App component for standalone module
export default function App() {
  const { isAuthenticated } = useAuth();

  // Agar user authenticated nahi hai toh login page redirect kar do
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-4">Please login to access the dashboard</p>
          <a
            href="/auth/login"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard/*" element={<DashboardModule />} />
        <Route path="*" element={<div>404 • Not found</div>} />
      </Routes>
    </div>
  );
}
