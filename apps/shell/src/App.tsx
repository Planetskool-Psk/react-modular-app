import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@acme/shared";
import Nav from "./components/Nav";
import PageLoader from "./components/PageLoader";
import ErrorBoundary from "./components/ErrorBoundary";
import AppRoutes from "./routes";

function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <ErrorBoundary>
      <div className="main-layout">
        <Nav />
        <main className="content-container">
          <React.Suspense fallback={<PageLoader />}>
            <Routes>
              <Route 
                path="/" 
                element={
                  <Navigate 
                    to={isAuthenticated ? "/dashboard" : "/auth/login"} 
                    replace 
                  />
                } 
              />
              {AppRoutes /* module routes live here */}
              <Route 
                path="*" 
                element={
                  <div className="flex items-center justify-center min-h-96">
                    <div className="text-center">
                      <div className="text-6xl mb-4">🔍</div>
                      <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
                      <p className="text-gray-600 mb-4">The page you're looking for doesn't exist.</p>
                      <button 
                        onClick={() => window.history.back()}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Go Back
                      </button>
                    </div>
                  </div>
                } 
              />
            </Routes>
          </React.Suspense>
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
