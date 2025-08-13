import { Routes, Route, Navigate } from "react-router-dom";
import CoursesModule from "./Module";

// Main App component for standalone module
export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<Navigate to="/courses" replace />} />
        <Route path="/courses/*" element={<CoursesModule />} />
        <Route path="*" element={<div>404 • Not found</div>} />
      </Routes>
    </div>
  );
}
