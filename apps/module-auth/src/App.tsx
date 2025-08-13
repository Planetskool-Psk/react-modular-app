import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthModule from "./Module";

// Redirect component for dashboard route
function DashboardRedirect() {
  React.useEffect(() => {
    // Redirect to main app dashboard
    window.location.href = "http://localhost:5173/dashboard";
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting to dashboard...</p>
      </div>
    </div>
  );
}

// Main App component for standalone module
export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Navigate to="/auth/login" replace />} />
        <Route path="/auth/*" element={<AuthModule />} />
        <Route path="/dashboard" element={<DashboardRedirect />} />
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">404 • Page Not Found</h1>
              <p className="text-gray-600 mb-4">Use the main app at <code>localhost:5173</code> for full functionality.</p>
              <a 
                href="http://localhost:5173" 
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Go to Main App
              </a>
            </div>
          </div>
        } />
      </Routes>
    </div>
  );
}
