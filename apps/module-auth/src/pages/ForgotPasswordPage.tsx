import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@acme/ui";
import AuthLayout from "../components/AuthLayout";

// Validation schema
const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

/**
 * Forgot Password Page Component
 * Password reset ke liye email input form
 * User ko reset link email mein bheja jaata hai
 */
export default function ForgotPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordForm) => {
    try {
      // Mock API call for password reset
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate random success/failure for demo
      if (Math.random() > 0.3) {
        setSubmittedEmail(data.email);
        setIsSubmitted(true);
      } else {
        setError("root", {
          message: "Failed to send reset email. Please try again later."
        });
      }
    } catch (err) {
      setError("root", {
        message: "Something went wrong. Please try again."
      });
    }
  };

  if (isSubmitted) {
    return (
      <AuthLayout title="Check Your Email" subtitle="We've sent you a password reset link">
        <div className="auth-card fade-in">
          <div className="text-center space-y-6">
            {/* Success Icon */}
            <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            {/* Success Message */}
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">Reset link sent!</h3>
              <p className="text-gray-600 text-sm">
                We've sent a password reset link to{" "}
                <span className="font-medium text-gray-900">{submittedEmail}</span>
              </p>
              <p className="text-gray-500 text-xs">
                Please check your inbox and follow the instructions to reset your password.
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setSubmittedEmail("");
                }}
                className="btn-secondary text-sm"
              >
                Send to different email
              </button>
              <div className="text-center">
                <Link
                  to="/auth/login"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
                >
                  ← Back to login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Forgot Password?" subtitle="Don't worry, we'll send you reset instructions">
      <div className="auth-card fade-in">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <input
              {...register("email")}
              type="email"
              id="email"
              className={`form-input ${errors.email ? "border-red-300 focus:border-red-500 focus:ring-red-500" : ""}`}
              placeholder="Enter your email address"
              autoComplete="email"
            />
            {errors.email && (
              <p className="form-error">{errors.email.message}</p>
            )}
          </div>

          {/* Server Error */}
          {errors.root && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-700 text-sm">{errors.root.message}</p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending reset link...
              </div>
            ) : (
              "Send Reset Link"
            )}
          </Button>

          {/* Back to Login */}
          <div className="text-center space-y-3">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">or</span>
              </div>
            </div>
            <Link
              to="/auth/login"
              className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
            >
              ← Return to login
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}
