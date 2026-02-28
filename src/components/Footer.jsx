// Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStethoscope,
  faHeart,
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
  faClock,
  faShieldAlt,
  faMicrochip,
  faUsers,
  faFilePrescription,
  faCalendarCheck,
  faQuestionCircle,
  faFileContract,
  faLock,
  faNewspaper,
  faArrowRight,
  faChevronRight,
  faStar,
  faAward,
  faCertificate,
  faMobile,
  faLaptop,
} from "@fortawesome/free-solid-svg-icons";
import {
  faLinkedin as faLinkedinBrand,
  faTwitter as faTwitterBrand,
  faFacebook as faFacebookBrand,
  faInstagram as faInstagramBrand,
  faYoutube as faYoutubeBrand,
  faGithub as faGithubBrand,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Quick links sections
  const quickLinks = {
    company: [
      { name: "About Us", path: "/about", icon: faHeart },
      { name: "Features", path: "/features", icon: faMicrochip },
      { name: "Services", path: "/services", icon: faStethoscope },
      { name: "Pricing", path: "/pricing", icon: faStar },
      { name: "FAQ", path: "/faq", icon: faQuestionCircle },
      { name: "Contact", path: "/contact", icon: faEnvelope },
    ],
    features: [
      {
        name: "AI Diagnosis",
        path: "/features#ai-diagnosis",
        icon: faMicrochip,
      },
      { name: "Patient Management", path: "/features#patients", icon: faUsers },
      {
        name: "Appointments",
        path: "/features#appointments",
        icon: faCalendarCheck,
      },
      {
        name: "Prescriptions",
        path: "/features#prescriptions",
        icon: faFilePrescription,
      },
      { name: "Analytics", path: "/features#analytics", icon: faStar },
      { name: "Security", path: "/features#security", icon: faShieldAlt },
    ],
    legal: [
      { name: "Terms of Service", path: "/terms", icon: faFileContract },
      { name: "Privacy Policy", path: "/privacy", icon: faLock },
      { name: "HIPAA Compliance", path: "/hipaa", icon: faShieldAlt },
      { name: "Cookie Policy", path: "/cookies", icon: faNewspaper },
      { name: "Disclaimer", path: "/disclaimer", icon: faCertificate },
    ],
  };

  // Social media links
  const socialLinks = [
    {
      icon: faLinkedinBrand,
      href: "https://linkedin.com/company/cliniciq",
      label: "LinkedIn",
      color: "hover:bg-blue-600",
    },
    {
      icon: faTwitterBrand,
      href: "https://twitter.com/cliniciq",
      label: "Twitter",
      color: "hover:bg-sky-500",
    },
    {
      icon: faFacebookBrand,
      href: "https://facebook.com/cliniciq",
      label: "Facebook",
      color: "hover:bg-blue-700",
    },
    {
      icon: faInstagramBrand,
      href: "https://instagram.com/cliniciq",
      label: "Instagram",
      color: "hover:bg-pink-600",
    },
    {
      icon: faYoutubeBrand,
      href: "https://youtube.com/cliniciq",
      label: "YouTube",
      color: "hover:bg-red-600",
    },
    {
      icon: faGithubBrand,
      href: "https://github.com/cliniciq",
      label: "GitHub",
      color: "hover:bg-gray-800",
    },
  ];

  // Contact information
  const contactInfo = [
    { icon: faPhone, info: "+1 (555) 123-4567", sub: "24/7 Support" },
    { icon: faEnvelope, info: "info@cliniciq.com", sub: "Email us anytime" },
    {
      icon: faMapMarkerAlt,
      info: "123 Medical Center Dr",
      sub: "Suite 100, NY 10001",
    },
    { icon: faClock, info: "Mon - Fri: 9AM - 6PM", sub: "EST Timezone" },
  ];

  // App download links
  const appStores = [
    {
      name: "App Store",
      icon: faMobile,
      badge: "/api/placeholder/120/40",
      color: "bg-black",
    },
    {
      name: "Google Play",
      icon: faLaptop,
      badge: "/api/placeholder/120/40",
      color: "bg-green-600",
    },
  ];

  // Awards and certifications
  const certifications = [
    { name: "HIPAA Compliant", icon: faShieldAlt },
    { name: "GDPR Ready", icon: faCertificate },
    { name: "FDA Approved", icon: faAward },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-white to-green-50 border-t border-green-100">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-300 via-green-500 to-green-300"></div>

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 mb-12 text-white shadow-xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Stay Updated with CliniCIQ
              </h3>
              <p className="text-green-50">
                Get the latest updates on AI healthcare, features, and industry
                news.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-green-300"
              />
              <button className="px-6 py-3 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-200 flex items-center justify-center">
                Subscribe
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Company Info - 2 columns */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-200">
                <FontAwesomeIcon
                  icon={faStethoscope}
                  className="text-white text-xl"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">CliniCIQ</h2>
                <p className="text-xs text-green-600">AI-Powered Healthcare</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Revolutionizing clinic management with artificial intelligence. We
              provide smart, secure, and scalable solutions for modern
              healthcare practices.
            </p>

            {/* Certifications */}
            <div className="flex flex-wrap gap-2 mb-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-center bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs"
                >
                  <FontAwesomeIcon icon={cert.icon} className="mr-1" />
                  {cert.name}
                </div>
              ))}
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FontAwesomeIcon
                    key={star}
                    icon={faStar}
                    className="text-yellow-400 text-sm"
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500">4.9 (2.5k+ reviews)</span>
            </div>
          </div>

          {/* Quick Links - Company */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4 text-lg">Company</h3>
            <ul className="space-y-2">
              {quickLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="flex items-center text-gray-500 hover:text-green-600 text-sm group transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="mr-2 text-xs text-green-400 group-hover:translate-x-1 transition-transform"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links - Features */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4 text-lg">Features</h3>
            <ul className="space-y-2">
              {quickLinks.features.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="flex items-center text-gray-500 hover:text-green-600 text-sm group transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="mr-2 text-xs text-green-400 group-hover:translate-x-1 transition-transform"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4 text-lg">Legal</h3>
            <ul className="space-y-2">
              {quickLinks.legal.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="flex items-center text-gray-500 hover:text-green-600 text-sm group transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="mr-2 text-xs text-green-400 group-hover:translate-x-1 transition-transform"
                    />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact and App Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12 pt-8 border-t border-green-100">
          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4 text-lg">Contact Us</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon
                      icon={item.icon}
                      className="text-green-600 text-sm"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {item.info}
                    </p>
                    <p className="text-xs text-gray-500">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* App Download & Social */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4 text-lg">
              Get the App
            </h3>
            <div className="flex flex-wrap gap-3 mb-6">
              {appStores.map((store, index) => (
                <button
                  key={index}
                  className={`flex items-center space-x-2 ${store.color} text-white px-4 py-2 rounded-xl hover:opacity-90 transition-opacity`}
                >
                  <FontAwesomeIcon icon={store.icon} />
                  <span className="text-sm font-medium">{store.name}</span>
                </button>
              ))}
            </div>

            {/* Social Links */}
            <h3 className="font-bold text-gray-800 mb-3 text-lg">Follow Us</h3>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:text-white ${social.color} transition-all duration-300 transform hover:scale-110`}
                  aria-label={social.label}
                >
                  <FontAwesomeIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-green-100">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-sm text-gray-500">
              © {currentYear} CliniCIQ. All rights reserved.
              <span className="mx-2">|</span>
              <span className="text-green-600">
                AI-Powered Healthcare Solutions
              </span>
            </p>

            {/* Bottom Links */}
            <div className="flex flex-wrap justify-center gap-4 text-xs">
              <Link
                to="/sitemap"
                className="text-gray-400 hover:text-green-600"
              >
                Sitemap
              </Link>
              <Link
                to="/accessibility"
                className="text-gray-400 hover:text-green-600"
              >
                Accessibility
              </Link>
              <Link
                to="/cookies"
                className="text-gray-400 hover:text-green-600"
              >
                Cookie Settings
              </Link>
              <button className="text-gray-400 hover:text-green-600">
                Do Not Sell My Info
              </button>
            </div>

            {/* Made with love */}
            <p className="text-xs text-gray-400 flex items-center">
              Made with{" "}
              <FontAwesomeIcon
                icon={faHeart}
                className="text-red-400 mx-1 text-xs"
              />{" "}
              for better healthcare
            </p>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-6 flex flex-wrap justify-center items-center gap-4 text-xs text-gray-400">
          <span className="flex items-center">
            <FontAwesomeIcon icon={faLock} className="mr-1 text-green-500" />
            256-bit Encryption
          </span>
          <span>•</span>
          <span className="flex items-center">
            <FontAwesomeIcon
              icon={faShieldAlt}
              className="mr-1 text-green-500"
            />
            HIPAA Compliant
          </span>
          <span>•</span>
          <span className="flex items-center">
            <FontAwesomeIcon
              icon={faCertificate}
              className="mr-1 text-green-500"
            />
            ISO 27001 Certified
          </span>
          <span>•</span>
          <span className="flex items-center">
            <FontAwesomeIcon icon={faUsers} className="mr-1 text-green-500" />
            99.9% Uptime
          </span>
        </div>
      </div>

      {/* Floating back to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full shadow-lg hover:from-green-600 hover:to-green-700 transform hover:scale-110 transition-all duration-200 flex items-center justify-center z-50"
        aria-label="Back to top"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
