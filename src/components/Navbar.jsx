// Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStethoscope,
  faHome,
  faInfoCircle,
  faBriefcase,
  faEnvelope,
  faQuestionCircle,
  faTag,
  faStar,
  faUserPlus,
  faSignInAlt,
  faBars,
  faTimes,
  faChevronDown,
  faShieldAlt,
  faHeartbeat,
  faMicrochip,
  faPhone,
  faMapMarkerAlt,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  // Public navigation items
  const navItems = [
    { path: "/", label: "Home", icon: faHome },
    { path: "/about", label: "About", icon: faInfoCircle },
    { path: "/services", label: "Services", icon: faBriefcase },
    // { path: "/features", label: "Features", icon: faStar },
    { path: "/pricing", label: "Pricing", icon: faTag },
    { path: "/faq", label: "FAQ", icon: faQuestionCircle },
    { path: "/contact", label: "Contact", icon: faEnvelope },
  ];

  // Features dropdown items
  const featuresDropdown = [
    {
      path: "/features#ai-diagnosis",
      label: "AI Diagnosis",
      icon: faMicrochip,
    },
    {
      path: "/features#patient-management",
      label: "Patient Management",
      icon: faHeartbeat,
    },
    {
      path: "/features#appointments",
      label: "Smart Appointments",
      icon: faClock,
    },
    {
      path: "/features#security",
      label: "Security & Compliance",
      icon: faShieldAlt,
    },
  ];

  const isActive = (path) => {
    if (path.includes("#")) {
      return location.pathname === path.split("#")[0];
    }
    return location.pathname === path;
  };

  const handleDropdownClick = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  // Add CSS animation as a style tag
  const fadeInAnimation = `
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-fadeIn {
      animation: fadeIn 0.2s ease-out;
    }
  `;

  return (
    <>
      {/* Add animation styles */}
      <style>{fadeInAnimation}</style>

      {/* Top Bar - Hidden on scroll */}
      <div
        className={`hidden lg:block bg-gradient-to-r from-green-500 to-green-600 text-white py-2 fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
          isScrolled ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faPhone} className="text-xs" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faEnvelope} className="text-xs" />
                <span>info@cliniciq.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="text-xs" />
                <span>123 Medical Center Dr, Suite 100</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span>🌟 Trusted by 500+ Clinics</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`fixed w-full z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg top-0"
            : "bg-white/80 backdrop-blur-sm top-0 lg:top-10"
        } border-b border-green-100`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo and Brand */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-3 group">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-lg shadow-green-200">
                  <FontAwesomeIcon
                    icon={faStethoscope}
                    className="text-white text-xl lg:text-2xl"
                  />
                </div>
                <div>
                  <span className="font-bold text-gray-800 text-xl lg:text-2xl tracking-tight">
                    CliniCIQ
                  </span>
                  <span className="hidden lg:block text-xs text-green-600 font-medium">
                    AI-Powered Healthcare
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <div key={item.path} className="relative">
                  {item.label === "Features" ? (
                    // Features dropdown
                    <div className="relative">
                      <button
                        onClick={() => handleDropdownClick("features")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-1 group ${
                          isActive(item.path)
                            ? "text-green-600 bg-green-50"
                            : "text-gray-600 hover:text-green-600 hover:bg-green-50"
                        }`}
                      >
                        <FontAwesomeIcon
                          icon={item.icon}
                          className="mr-2 text-sm"
                        />
                        <span>{item.label}</span>
                        <FontAwesomeIcon
                          icon={faChevronDown}
                          className={`text-xs transition-transform duration-200 ${
                            activeDropdown === "features" ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Dropdown Menu */}
                      {activeDropdown === "features" && (
                        <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-green-100 py-2 animate-fadeIn">
                          {featuresDropdown.map((feature) => (
                            <Link
                              key={feature.path}
                              to={feature.path}
                              className="flex items-center px-4 py-3 text-sm text-gray-600 hover:bg-green-50 hover:text-green-600 transition-colors"
                              onClick={() => setActiveDropdown(null)}
                            >
                              <FontAwesomeIcon
                                icon={feature.icon}
                                className="mr-3 text-green-500"
                              />
                              <span>{feature.label}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center ${
                        isActive(item.path)
                          ? "text-green-600 bg-green-50"
                          : "text-gray-600 hover:text-green-600 hover:bg-green-50"
                      }`}
                    >
                      <FontAwesomeIcon
                        icon={item.icon}
                        className="mr-2 text-sm"
                      />
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Auth Buttons - Desktop */}
            <div className="hidden lg:flex items-center space-x-3">
              <Link
                to="/login"
                className="px-5 py-2.5 text-green-600 border-2 border-green-500 rounded-lg font-medium hover:bg-green-50 transition-all duration-200 flex items-center"
              >
                <FontAwesomeIcon icon={faSignInAlt} className="mr-2" />
                Login
              </Link>
              <Link
                to="/signup"
                className="px-5 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg shadow-green-200 flex items-center"
              >
                <FontAwesomeIcon icon={faUserPlus} className="mr-2" />
                Register
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-green-600 hover:bg-green-50 focus:outline-none transition-colors"
                aria-label="Toggle menu"
              >
                <FontAwesomeIcon
                  icon={isOpen ? faTimes : faBars}
                  className="text-xl"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            isOpen
              ? "max-h-[500px] opacity-100 visible"
              : "max-h-0 opacity-0 invisible"
          }`}
        >
          <div className="px-4 py-3 space-y-1 bg-white border-t border-green-100">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? "text-green-600 bg-green-50"
                    : "text-gray-600 hover:text-green-600 hover:bg-green-50"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <FontAwesomeIcon icon={item.icon} className="mr-3 w-5" />
                {item.label}
              </Link>
            ))}

            {/* Mobile Auth Buttons */}
            <div className="pt-4 pb-3 border-t border-gray-100">
              <Link
                to="/login"
                className="flex items-center px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <FontAwesomeIcon icon={faSignInAlt} className="mr-3 w-5" />
                Login
              </Link>
              <Link
                to="/signup"
                className="flex items-center px-4 py-3 rounded-lg text-sm font-medium bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 transition-colors mt-2"
                onClick={() => setIsOpen(false)}
              >
                <FontAwesomeIcon icon={faUserPlus} className="mr-3 w-5" />
                Register
              </Link>
            </div>

            {/* Mobile Contact Info */}
            <div className="pt-4 pb-3 border-t border-gray-100">
              <div className="px-4 space-y-2">
                <div className="flex items-center text-sm text-gray-500">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="mr-3 w-5 text-green-500"
                  />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="mr-3 w-5 text-green-500"
                  />
                  <span>info@cliniciq.com</span>
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <FontAwesomeIcon
                    icon={faMapMarkerAlt}
                    className="mr-3 w-5 text-green-500"
                  />
                  <span>123 Medical Center Dr, Suite 100</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div
        className={`transition-all duration-300 ${
          isScrolled ? "h-16 lg:h-16" : "h-16 lg:h-28"
        }`}
      ></div>
    </>
  );
};

export default Navbar;
