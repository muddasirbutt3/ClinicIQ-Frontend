// TermsOfService.jsx
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStethoscope,
  faShieldAlt,
  faGavel,
  faFileContract,
  faCheckCircle,
  faExclamationTriangle,
  faUserShield,
  faClock,
  faEnvelope,
  faPrint,
  faDownload,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const TermsOfService = () => {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showAcceptModal, setShowAcceptModal] = useState(false);
  const lastUpdated = "March 1, 2026";

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob(
      [document.getElementById("terms-content").innerText],
      { type: "text/plain" },
    );
    element.href = URL.createObjectURL(file);
    element.download = "CliniCIQ_Terms_of_Service.txt";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-green-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-green-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="text-sm" />
                <span>Back to Home</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faStethoscope}
                    className="text-white text-sm"
                  />
                </div>
                <span className="font-bold text-gray-800">CliniCIQ</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrint}
                className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Print"
              >
                <FontAwesomeIcon icon={faPrint} />
              </button>
              <button
                onClick={handleDownload}
                className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Download"
              >
                <FontAwesomeIcon icon={faDownload} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        id="terms-content"
      >
        {/* Title Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-green-100 rounded-full mb-4">
            <FontAwesomeIcon
              icon={faFileContract}
              className="text-green-600 text-xl"
            />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Terms of Service
          </h1>
          <p className="text-gray-500">Last Updated: {lastUpdated}</p>
          <div className="mt-4 flex items-center justify-center space-x-2 text-sm">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
              Version 2.0
            </span>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
              Effective Immediately
            </span>
          </div>
        </div>

        {/* Quick Summary Card */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 mb-8 text-white">
          <h2 className="text-lg font-semibold mb-3 flex items-center">
            <FontAwesomeIcon icon={faCheckCircle} className="mr-2" />
            Quick Summary
          </h2>
          <p className="text-white/90 text-sm mb-4">
            By using CliniCIQ, you agree to provide accurate information,
            respect patient confidentiality, and use AI features as assistance
            only, not as replacement for professional medical judgment.
          </p>
          <div className="flex items-center text-xs text-white/80">
            <FontAwesomeIcon icon={faClock} className="mr-1" />
            <span>Estimated read time: 5 minutes</span>
          </div>
        </div>

        {/* Terms Content */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 space-y-8">
          {/* Section 1 */}
          <section className="border-b border-gray-100 pb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
              <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">
                1
              </span>
              Acceptance of Terms
            </h2>
            <p className="text-gray-600 leading-relaxed">
              By accessing and using this platform, you agree to these Terms of
              Service. If you do not agree, you may not use the service. These
              terms constitute a legally binding agreement between you and
              CliniCIQ regarding your use of the clinic management platform.
            </p>
          </section>

          {/* Section 2 */}
          <section className="border-b border-gray-100 pb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
              <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">
                2
              </span>
              Service Description
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              This platform provides clinic management services, including
              patient records, appointments, prescriptions, and AI-assisted
              features. The service is provided "as is" for educational and
              demonstration purposes.
            </p>
            <div className="bg-green-50 rounded-xl p-4 mt-3">
              <h3 className="font-semibold text-gray-700 mb-2">
                Key Features:
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {[
                  "Patient Management",
                  "Appointment Scheduling",
                  "Digital Prescriptions",
                  "AI Diagnosis Assistant",
                  "Analytics Dashboard",
                  "Role-Based Access",
                ].map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center text-sm text-gray-600"
                  >
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className="text-green-500 mr-2 text-xs"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Section 3 */}
          <section className="border-b border-gray-100 pb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
              <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">
                3
              </span>
              User Responsibilities
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Users agree to:
            </p>
            <ul className="space-y-2">
              {[
                "Provide accurate and up-to-date information",
                "Use the platform legally and ethically",
                "Not attempt to exploit, hack, or misuse the system",
                "Respect patient data and confidentiality",
                "Maintain the security of your login credentials",
                "Report any security breaches immediately",
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <FontAwesomeIcon
                    icon={faCheckCircle}
                    className="text-green-500 mr-2 mt-1 text-xs"
                  />
                  <span className="text-gray-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Section 4 */}
          <section className="border-b border-gray-100 pb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
              <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">
                4
              </span>
              Role-Based Access
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Access to features is controlled by user roles. Unauthorized
              access or attempting to access features beyond your role is
              strictly prohibited.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              {[
                {
                  role: "Admin",
                  desc: "Full clinic management",
                  icon: faUserShield,
                },
                {
                  role: "Doctor",
                  desc: "Patient care & prescriptions",
                  icon: faUserShield,
                },
                {
                  role: "Receptionist",
                  desc: "Scheduling & registration",
                  icon: faUserShield,
                },
                {
                  role: "Patient",
                  desc: "View personal records",
                  icon: faUserShield,
                },
              ].map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center mb-1">
                    <FontAwesomeIcon
                      icon={item.icon}
                      className="text-green-500 mr-2 text-sm"
                    />
                    <span className="font-semibold text-gray-700 text-sm">
                      {item.role}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5 */}
          <section className="border-b border-gray-100 pb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
              <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">
                5
              </span>
              Data and Privacy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              The platform stores user data to provide functionality. Data is
              handled securely but users acknowledge that no system is 100%
              secure. We implement industry-standard security measures to
              protect your information.
            </p>
          </section>

          {/* Section 6 */}
          <section className="border-b border-gray-100 pb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
              <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">
                6
              </span>
              AI Features
            </h2>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-3">
              <div className="flex items-start">
                <FontAwesomeIcon
                  icon={faExclamationTriangle}
                  className="text-yellow-500 mr-2 mt-1"
                />
                <div>
                  <p className="text-sm text-yellow-700 font-medium">
                    Important Disclaimer
                  </p>
                  <p className="text-xs text-yellow-600">
                    AI features are provided as assistance only and should not
                    replace professional medical judgment. Always verify AI
                    suggestions with qualified medical professionals.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 7 */}
          <section className="border-b border-gray-100 pb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
              <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">
                7
              </span>
              Limitation of Liability
            </h2>
            <p className="text-gray-600 leading-relaxed">
              The platform is provided without warranties. The developers are
              not liable for medical decisions or data misuse by authorized
              users. Users assume full responsibility for their use of the
              platform.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
              <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">
                8
              </span>
              Modifications
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Terms may be updated. Continued use implies acceptance of updated
              terms. We will notify users of significant changes via email or
              platform notification.
            </p>
          </section>
        </div>

        {/* Acceptance Section */}
        <div className="mt-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="acceptTerms"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="w-4 h-4 text-green-500 border-gray-300 rounded focus:ring-green-200"
              />
              <label
                htmlFor="acceptTerms"
                className="ml-2 text-sm text-gray-600"
              >
                I have read and agree to the Terms of Service
              </label>
            </div>
            <button
              onClick={() => setShowAcceptModal(true)}
              disabled={!acceptedTerms}
              className="px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Accept Terms
            </button>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Have questions about our Terms of Service?{" "}
            <a
              href="mailto:legal@cliniciq.com"
              className="text-green-600 hover:text-green-700 font-medium"
            >
              Contact our Legal Team
            </a>
          </p>
          <div className="flex items-center justify-center space-x-2 mt-2 text-xs text-gray-400">
            <FontAwesomeIcon icon={faEnvelope} />
            <span>legal@cliniciq.com</span>
          </div>
        </div>
      </main>

      {/* Acceptance Modal */}
      {showAcceptModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Terms Accepted
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Thank you for accepting our Terms of Service. You can now continue
              using CliniCIQ.
            </p>
            <button
              onClick={() => setShowAcceptModal(false)}
              className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TermsOfService;
