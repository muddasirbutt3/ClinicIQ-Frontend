// import React, { useState } from "react";
// import { authLogIn } from "../services/Api";
// import { validate } from "../utils/validation";

// function Login() {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [errors, setErrors] = useState({});
//   const [error, setError] = useState({});
//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//     setErrors({
//       ...errors,
//       [e.target.name]: "",
//     });
//   };
//   const validate = () => {
//     const newErrors = {};

//     // Email
//     if (!form.email) {
//       newErrors.email = "Email is required";
//     } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
//       newErrors.email = "Invalid email";
//     }
//     if (!form.username) {
//       newErrors.email = "username is required";
//     }

//     // Password (strong)
//     if (!form.password) {
//       newErrors.password = "Password is required";
//     } else if (
//       !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
//         form.password,
//       )
//     ) {
//       newErrors.password =
//         "Password must be at least 8 characters, include uppercase, lowercase, number, and special character";
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setErrors({});
//     if (!validate()) return;
//     setLoading(true);

//     try {
//       const res = await authLogIn();
//     } catch (err) {
//       setErrors(err.response?.data?.errors || {});
//       setError(err.response?.data?.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return <div>Login</div>;
// }

// export default Login;
// Login.jsx// Login.jsx
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLock,
  faEye,
  faEyeSlash,
  faStethoscope,
  faHospital,
  faHeart,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        console.log("Login attempted:", formData);
        // Add your login logic here
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements - Very Light Green & Transparent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Main Container - Clean Glassmorphic Design */}
      <div className="relative w-full max-w-5xl bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20">
        <div className="flex flex-col md:flex-row">
          {/* Left Side - Branding with Light Green Transparency */}
          <div className="md:w-1/2 bg-gradient-to-br from-green-400/90 to-green-500/90 backdrop-blur-sm p-10 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full -ml-20 -mb-20"></div>

            <div>
              {/* Logo */}
              <div className="flex items-center space-x-3 mb-12">
                <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faStethoscope}
                    className="text-2xl text-white"
                  />
                </div>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">
                    CliniCIQ
                  </h1>
                  <p className="text-white/80 text-sm">AI-Powered Healthcare</p>
                </div>
              </div>

              {/* Welcome Message */}
              <h2 className="text-3xl font-semibold mb-4 leading-tight">
                Smart Clinic
                <br />
                Management System
              </h2>
              <p className="text-white/90 mb-8 text-sm leading-relaxed">
                Streamline your practice with intelligent diagnosis, patient
                management, and predictive analytics.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                  <FontAwesomeIcon icon={faHospital} className="text-xl mb-2" />
                  <h3 className="font-medium text-sm">Digital Records</h3>
                  <p className="text-white/70 text-xs mt-1">
                    Secure & accessible
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-4">
                  <FontAwesomeIcon icon={faHeart} className="text-xl mb-2" />
                  <h3 className="font-medium text-sm">AI Diagnosis</h3>
                  <p className="text-white/70 text-xs mt-1">Smart assistance</p>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="mt-8 bg-white/10 backdrop-blur rounded-xl p-5">
              <p className="text-sm italic text-white/90">
                "CliniCIQ has revolutionized our practice. The AI features save
                us hours each day."
              </p>
              <div className="flex items-center mt-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">DR</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium">Dr. Sarah Mitchell</p>
                  <p className="text-xs text-white/70">City Medical Center</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="md:w-1/2 p-10 bg-white/95 backdrop-blur-sm">
            <div className="max-w-md mx-auto">
              {/* Header */}
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-800 mb-2">
                  Welcome Back
                </h3>
                <p className="text-gray-500">
                  Sign in to access your dashboard
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FontAwesomeIcon
                        icon={faEnvelope}
                        className="text-gray-400 group-focus-within:text-green-500 transition-colors"
                      />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`block w-full pl-11 pr-4 py-3.5 border ${
                        errors.email
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200"
                      } rounded-xl focus:outline-none focus:border-green-300 focus:ring-4 focus:ring-green-100 transition-all`}
                      placeholder="doctor@cliniciq.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-2 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FontAwesomeIcon
                        icon={faLock}
                        className="text-gray-400 group-focus-within:text-green-500 transition-colors"
                      />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`block w-full pl-11 pr-12 py-3.5 border ${
                        errors.password
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200"
                      } rounded-xl focus:outline-none focus:border-green-300 focus:ring-4 focus:ring-green-100 transition-all`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center"
                    >
                      <FontAwesomeIcon
                        icon={showPassword ? faEyeSlash : faEye}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      />
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      className="w-4 h-4 text-green-500 border-gray-300 rounded focus:ring-green-200 cursor-pointer"
                    />
                    <span className="ml-2 text-sm text-gray-600">
                      Remember me
                    </span>
                  </label>
                  <a
                    href="#"
                    className="text-sm text-green-600 hover:text-green-700 font-medium"
                  >
                    Forgot password?
                  </a>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3.5 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-green-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Signing in...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </button>

                {/* Contact Admin Link */}
                <p className="text-center text-sm text-gray-500">
                  New to CliniCIQ?{" "}
                  <a
                    href="#"
                    className="text-green-600 hover:text-green-700 font-medium"
                  >
                    Contact clinic administrator
                  </a>
                </p>
              </form>

              {/* Security Badge */}
              <div className="mt-8 flex items-center justify-center space-x-2">
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <FontAwesomeIcon
                    icon={faShieldAlt}
                    className="text-green-500"
                  />
                  <span>HIPAA Compliant</span>
                </div>
                <span className="text-gray-300">•</span>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                  <span>256-bit Encryption</span>
                </div>
              </div>

              {/* Demo Access Note */}
              <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-100">
                <p className="text-xs text-gray-600 text-center">
                  <span className="font-medium text-green-700">
                    Demo Access:
                  </span>{" "}
                  Use any email (e.g., demo@cliniciq.com) with password
                  "demo123" to explore
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
