import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";

/**
 * Authentication Module - Modular authentication system
 * Yeh module standalone hai aur kisi bhi app mein import ho sakta hai
 * Features: Login, Register, Forgot Password
 */
export default function AuthModule() {
  return (
    <div className="auth-module">
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Routes>
    </div>
  );
}
