// import React from "react";
// import { authSignUp } from "../services/Api";

// function Signup() {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//     username: "",
//     confirmPassword: "",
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

//     // Confirm password
//     if (!form.confirmPassword) {
//       newErrors.confirmPassword = "Confirm password is required";
//     } else if (form.password !== form.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match";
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
//       const res = await authSignUp();
//     } catch (err) {
//       setErrors(err.response?.data?.errors || {});
//       setError(err.response?.data?.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };
//   return <div>Signup</div>;
// }

// export default Signup;
// Signup.jsx
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faLock,
  faEye,
  faEyeSlash,
  faStethoscope,
  faHospital,
  faHeart,
  faShieldAlt,
  faCheckCircle,
  faTimesCircle,
  faBuilding,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    clinicName: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    number: false,
    special: false,
    uppercase: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }

    // Check password strength
    if (name === "password") {
      setPasswordStrength({
        length: value.length >= 8,
        number: /\d/.test(value),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(value),
        uppercase: /[A-Z]/.test(value),
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (
      !/(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])(?=.*[A-Z])/.test(formData.password)
    ) {
      newErrors.password =
        "Password must contain at least one number, one special character, and one uppercase letter";
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Clinic name validation
    if (!formData.clinicName.trim()) {
      newErrors.clinicName = "Clinic/Medical Center name is required";
    }

    // Terms agreement
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "You must agree to the terms and conditions";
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
        console.log("Signup data:", {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          clinicName: formData.clinicName,
        });
        // Add your signup logic here
        alert(
          "Registration successful! Please check your email to verify your account.",
        );
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  const getPasswordStrengthColor = () => {
    const strengthCount =
      Object.values(passwordStrength).filter(Boolean).length;
    if (strengthCount === 0) return "bg-gray-200";
    if (strengthCount <= 2) return "bg-red-500";
    if (strengthCount === 3) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getPasswordStrengthText = () => {
    const strengthCount =
      Object.values(passwordStrength).filter(Boolean).length;
    if (strengthCount === 0) return "Very Weak";
    if (strengthCount <= 2) return "Weak";
    if (strengthCount === 3) return "Medium";
    return "Strong";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Main Container */}
      <div className="relative w-full max-w-6xl bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20">
        <div className="flex flex-col md:flex-row">
          {/* Left Side - Branding */}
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
                Join the Future
                <br />
                of Clinic Management
              </h2>
              <p className="text-white/90 mb-8 text-sm leading-relaxed">
                Start your 14-day free trial today. No credit card required.
              </p>

              {/* Benefits List */}
              <div className="space-y-4 mt-8">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-xs" />
                  </div>
                  <span className="text-sm">
                    AI-powered diagnosis assistance
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-xs" />
                  </div>
                  <span className="text-sm">Complete patient management</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-xs" />
                  </div>
                  <span className="text-sm">
                    Digital prescriptions & records
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-xs" />
                  </div>
                  <span className="text-sm">
                    Advanced analytics & reporting
                  </span>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="mt-8 bg-white/10 backdrop-blur rounded-xl p-5">
              <p className="text-sm italic text-white/90">
                "Setting up our clinic on CliniCIQ was effortless. The AI
                features are game-changing!"
              </p>
              <div className="flex items-center mt-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold">DR</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium">Dr. James Wilson</p>
                  <p className="text-xs text-white/70">
                    Wellness Medical Center
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Signup Form */}
          <div className="md:w-1/2 p-10 bg-white/95 backdrop-blur-sm">
            <div className="max-w-md mx-auto">
              {/* Header */}
              <div className="text-center mb-6">
                <h3 className="text-3xl font-bold text-gray-800 mb-2">
                  Create Account
                </h3>
                <p className="text-gray-500">
                  Register your clinic to get started
                </p>
              </div>

              {/* Signup Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FontAwesomeIcon
                        icon={faUser}
                        className="text-gray-400 group-focus-within:text-green-500 transition-colors"
                      />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`block w-full pl-11 pr-4 py-3 border ${
                        errors.name
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200"
                      } rounded-xl focus:outline-none focus:border-green-300 focus:ring-4 focus:ring-green-100 transition-all`}
                      placeholder="Dr. John Smith"
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-2 text-xs text-red-500">{errors.name}</p>
                  )}
                </div>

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
                      className={`block w-full pl-11 pr-4 py-3 border ${
                        errors.email
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200"
                      } rounded-xl focus:outline-none focus:border-green-300 focus:ring-4 focus:ring-green-100 transition-all`}
                      placeholder="admin@clinic.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-2 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Clinic Name Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Clinic/Medical Center Name
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FontAwesomeIcon
                        icon={faBuilding}
                        className="text-gray-400 group-focus-within:text-green-500 transition-colors"
                      />
                    </div>
                    <input
                      type="text"
                      name="clinicName"
                      value={formData.clinicName}
                      onChange={handleChange}
                      className={`block w-full pl-11 pr-4 py-3 border ${
                        errors.clinicName
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200"
                      } rounded-xl focus:outline-none focus:border-green-300 focus:ring-4 focus:ring-green-100 transition-all`}
                      placeholder="City Medical Center"
                    />
                  </div>
                  {errors.clinicName && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.clinicName}
                    </p>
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
                      className={`block w-full pl-11 pr-12 py-3 border ${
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

                  {/* Password Strength Indicator */}
                  {formData.password && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-500">
                          Password strength:
                        </span>
                        <span
                          className="text-xs font-medium"
                          style={{
                            color:
                              passwordStrength.length &&
                              passwordStrength.number &&
                              passwordStrength.special &&
                              passwordStrength.uppercase
                                ? "#10b981"
                                : "#6b7280",
                          }}
                        >
                          {getPasswordStrengthText()}
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getPasswordStrengthColor()} transition-all duration-300`}
                          style={{
                            width: `${(Object.values(passwordStrength).filter(Boolean).length / 4) * 100}%`,
                          }}
                        ></div>
                      </div>

                      {/* Password Requirements */}
                      <div className="grid grid-cols-2 gap-2 mt-3">
                        <div className="flex items-center space-x-1">
                          <FontAwesomeIcon
                            icon={
                              passwordStrength.length
                                ? faCheckCircle
                                : faTimesCircle
                            }
                            className={`text-xs ${passwordStrength.length ? "text-green-500" : "text-gray-300"}`}
                          />
                          <span className="text-xs text-gray-500">
                            Min 8 characters
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FontAwesomeIcon
                            icon={
                              passwordStrength.number
                                ? faCheckCircle
                                : faTimesCircle
                            }
                            className={`text-xs ${passwordStrength.number ? "text-green-500" : "text-gray-300"}`}
                          />
                          <span className="text-xs text-gray-500">
                            One number
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FontAwesomeIcon
                            icon={
                              passwordStrength.special
                                ? faCheckCircle
                                : faTimesCircle
                            }
                            className={`text-xs ${passwordStrength.special ? "text-green-500" : "text-gray-300"}`}
                          />
                          <span className="text-xs text-gray-500">
                            Special character
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FontAwesomeIcon
                            icon={
                              passwordStrength.uppercase
                                ? faCheckCircle
                                : faTimesCircle
                            }
                            className={`text-xs ${passwordStrength.uppercase ? "text-green-500" : "text-gray-300"}`}
                          />
                          <span className="text-xs text-gray-500">
                            Uppercase letter
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {errors.password && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FontAwesomeIcon
                        icon={faLock}
                        className="text-gray-400 group-focus-within:text-green-500 transition-colors"
                      />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`block w-full pl-11 pr-12 py-3 border ${
                        errors.confirmPassword
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200"
                      } rounded-xl focus:outline-none focus:border-green-300 focus:ring-4 focus:ring-green-100 transition-all`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute inset-y-0 right-0 pr-4 flex items-center"
                    >
                      <FontAwesomeIcon
                        icon={showConfirmPassword ? faEyeSlash : faEye}
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                      />
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-2 text-xs text-red-500">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 text-green-500 border-gray-300 rounded focus:ring-green-200 cursor-pointer"
                  />
                  <label className="ml-2 text-sm text-gray-600">
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="text-green-600 hover:text-green-700 font-medium"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/policy"
                      className="text-green-600 hover:text-green-700 font-medium"
                    >
                      Privacy Policy
                    </Link>
                  </label>
                </div>
                {errors.agreeTerms && (
                  <p className="text-xs text-red-500">{errors.agreeTerms}</p>
                )}

                {/* Signup Button */}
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
                      Creating Account...
                    </>
                  ) : (
                    "Create Account"
                  )}
                </button>

                {/* Login Link */}
                <p className="text-center text-sm text-gray-500">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-green-600 hover:text-green-700 font-medium"
                  >
                    Sign in
                  </Link>
                </p>
              </form>

              {/* Free Trial Note */}
              <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-100">
                <p className="text-xs text-gray-600 text-center">
                  <span className="font-medium text-green-700">
                    ✨ 14-day free trial
                  </span>
                  <br />
                  No credit card required. Full access to all features.
                </p>
              </div>

              {/* Security Badge */}
              <div className="mt-4 flex items-center justify-center space-x-2">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
