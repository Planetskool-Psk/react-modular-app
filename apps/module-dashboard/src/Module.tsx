import { Routes, Route } from "react-router-dom";
import DashboardHome from "./pages/DashboardHome";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import DashboardLayout from "./components/DashboardLayout";

/**
 * Dashboard Module - Main dashboard with navigation and user info
 * Yeh module authenticated users ke liye dashboard provide karta hai
 * Features: Home, Profile, Settings, Navigation
 */
export default function DashboardModule() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<DashboardHome />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </DashboardLayout>
  );
}
