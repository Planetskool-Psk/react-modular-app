import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@acme/ui";
import { useAuth } from "@acme/shared";
import AuthLayout from "../components/AuthLayout";

// Register form validation schema
const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(6, "Please confirm your password")
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

/**
 * Register Page Component
 * Naye user ke liye registration form
 * Name, email, password aur confirm password fields
 */
export default function RegisterPage() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      // API call for registration - mock implementation
      await registerUser(data.name, data.email, data.password);
      
      // Check if we're in standalone mode or integrated mode
      if (window.location.port === "5001") {
        // Standalone auth module - redirect to main app
        window.location.href = "http://localhost:5173/dashboard";
      } else {
        // Integrated mode - use normal navigation
        navigate("/dashboard");
      }
    } catch (err) {
      setError("root", {
        message: "Registration failed. Please try again."
      });
      console.error("Registration error:", err);
    }
  };

  return (
    <AuthLayout title="Create Account" subtitle="Join us and start your journey">
      <div className="auth-card fade-in">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name Input */}
          <div>
            <label htmlFor="name" className="form-label">
              Full Name
            </label>
            <input
              {...register("name")}
              type="text"
              id="name"
              className={`form-input ${errors.name ? "border-red-300 focus:border-red-500 focus:ring-red-500" : ""}`}
              placeholder="Enter your full name"
              autoComplete="name"
            />
            {errors.name && (
              <p className="form-error">{errors.name.message}</p>
            )}
          </div>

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
              placeholder="Enter your email"
              autoComplete="email"
            />
            {errors.email && (
              <p className="form-error">{errors.email.message}</p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              {...register("password")}
              type="password"
              id="password"
              className={`form-input ${errors.password ? "border-red-300 focus:border-red-500 focus:ring-red-500" : ""}`}
              placeholder="Create a strong password"
              autoComplete="new-password"
            />
            {errors.password && (
              <p className="form-error">{errors.password.message}</p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              Must be at least 6 characters long
            </p>
          </div>

          {/* Confirm Password Input */}
          <div>
            <label htmlFor="confirmPassword" className="form-label">
              Confirm Password
            </label>
            <input
              {...register("confirmPassword")}
              type="password"
              id="confirmPassword"
              className={`form-input ${errors.confirmPassword ? "border-red-300 focus:border-red-500 focus:ring-red-500" : ""}`}
              placeholder="Confirm your password"
              autoComplete="new-password"
            />
            {errors.confirmPassword && (
              <p className="form-error">{errors.confirmPassword.message}</p>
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

          {/* Terms Notice */}
          <div className="text-xs text-gray-500 text-center">
            By creating an account, you agree to our{" "}
            <a href="#" className="text-blue-600 hover:text-blue-700">Terms of Service</a>{" "}
            and{" "}
            <a href="#" className="text-blue-600 hover:text-blue-700">Privacy Policy</a>
          </div>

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
                Creating account...
              </div>
            ) : (
              "Create Account"
            )}
          </Button>

          {/* Login Link */}
          <div className="text-center space-y-3">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Already have an account?</span>
              </div>
            </div>
            <Link
              to="/auth/login"
              className="block w-full text-center py-2 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Sign in instead
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}
