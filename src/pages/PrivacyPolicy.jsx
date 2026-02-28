// PrivacyPolicy.jsx
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStethoscope,
  faShieldAlt,
  faLock,
  faUserSecret,
  faCookieBite,
  faDatabase,
  faEnvelope,
  faPrint,
  faDownload,
  faArrowLeft,
  faCheckCircle,
  faEye,
  faTrashAlt,
  faEdit,
  faShareAlt,
  faChartLine
} from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState(null);
  const lastUpdated = "March 1, 2026";

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([document.getElementById('privacy-content').innerText], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "CliniCIQ_Privacy_Policy.txt";
    document.body.appendChild(element);
    element.click();
  };

  const sections = [
    { id: 1, title: "Data Collection", icon: faDatabase },
    { id: 2, title: "Purpose of Data", icon: faChartLine },
    { id: 3, title: "Data Sharing", icon: faShareAlt },
    { id: 4, title: "Security", icon: faLock },
    { id: 5, title: "User Rights", icon: faEye },
    { id: 6, title: "Patient Confidentiality", icon: faUserSecret },
    { id: 7, title: "Cookies and Tracking", icon: faCookieBite },
    { id: 8, title: "Changes to Policy", icon: faEdit }
  ];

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
              <Link to="/" className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors">
                <FontAwesomeIcon icon={faArrowLeft} className="text-sm" />
                <span>Back to Home</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon icon={faStethoscope} className="text-white text-sm" />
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
      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-4 sticky top-24">
              <h3 className="font-semibold text-gray-800 mb-3 px-2">Quick Navigation</h3>
              <nav className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center transition-colors ${
                      activeSection === section.id 
                        ? 'bg-green-50 text-green-700' 
                        : 'text-gray-600 hover:bg-green-50 hover:text-green-600'
                    }`}
                  >
                    <FontAwesomeIcon icon={section.icon} className="mr-2 text-xs" />
                    {section.title}
                  </button>
                ))}
              </nav>
              
              {/* Data Protection Badge */}
              <div className="mt-6 p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl text-white">
                <FontAwesomeIcon icon={faShieldAlt} className="text-xl mb-2" />
                <h4 className="font-semibold text-sm mb-1">GDPR Compliant</h4>
                <p className="text-xs text-white/80">Your data is protected under international privacy laws</p>
              </div>
            </div>
          </div>

          {/* Privacy Content */}
          <div className="flex-1" id="privacy-content">
            {/* Title Section */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center p-2 bg-green-100 rounded-full mb-4">
                <FontAwesomeIcon icon={faShieldAlt} className="text-green-600 text-xl" />
              </div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">Privacy Policy</h1>
              <p className="text-gray-500">Last Updated: {lastUpdated}</p>
              <div className="mt-4 flex items-center justify-center space-x-2 text-sm">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">HIPAA Compliant</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">GDPR Ready</span>
              </div>
            </div>

            {/* Privacy Content Cards */}
            <div className="space-y-6">
              {/* Section 1 */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">1</span>
                  Data Collection
                </h2>
                <p className="text-gray-600 mb-3">We collect the following information:</p>
                <ul className="space-y-2">
                  {[
                    'User information (name, email, role)',
                    'Clinic data and practice information',
                    'Patient records (as entered by authorized users)',
                    'Appointment history and medical data',
                    'Usage analytics and system logs'
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-2 mt-1 text-xs" />
                      <span className="text-gray-600 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 2 */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">2</span>
                  Purpose of Data
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: 'Platform Functionality', desc: 'Provide core clinic management features' },
                    { title: 'Patient Care', desc: 'Manage appointments and medical records' },
                    { title: 'Analytics', desc: 'Improve service and reporting' },
                    { title: 'AI Features', desc: 'Enable smart diagnosis assistance' }
                  ].map((item, index) => (
                    <div key={index} className="bg-green-50 rounded-xl p-3">
                      <h3 className="font-semibold text-gray-700 text-sm mb-1">{item.title}</h3>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 3 */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">3</span>
                  Data Sharing
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  Data is not shared with third parties except:
                </p>
                <ul className="mt-3 space-y-2">
                  {[
                    'When required by law or legal process',
                    'With explicit user consent',
                    'With storage providers for hosting (encrypted)',
                    'For audit and compliance purposes'
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 mt-2"></span>
                      <span className="text-gray-600 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 4 */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">4</span>
                  Security Measures
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    '256-bit Encryption',
                    '2FA Available',
                    'Regular Audits',
                    'Access Logs'
                  ].map((item, index) => (
                    <div key={index} className="text-center p-2">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-1">
                        <FontAwesomeIcon icon={faLock} className="text-green-600 text-xs" />
                      </div>
                      <p className="text-xs text-gray-600">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 5 */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">5</span>
                  User Rights
                </h2>
                <div className="space-y-3">
                  {[
                    { icon: faEye, title: 'Access Data', desc: 'View all your personal information' },
                    { icon: faEdit, title: 'Request Corrections', desc: 'Update inaccurate information' },
                    { icon: faTrashAlt, title: 'Account Deletion', desc: 'Request data removal' },
                    { icon: faDownload, title: 'Data Portability', desc: 'Export your data' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center p-2 hover:bg-green-50 rounded-lg transition-colors">
                      <FontAwesomeIcon icon={item.icon} className="text-green-500 mr-3" />
                      <div>
                        <h3 className="font-semibold text-gray-700 text-sm">{item.title}</h3>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 6 */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">6</span>
                  Patient Confidentiality
                </h2>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <p className="text-sm text-blue-700">
                    Medical data is sensitive. Only authorized users within the clinic may access patient records. 
                    All access is logged and monitored for security.
                  </p>
                </div>
              </div>

              {/* Section 7 */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">7</span>
                  Cookies and Tracking
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  We use essential cookies for session management and authentication. Optional analytics cookies 
                  help us improve your experience. You can control cookie preferences in your browser settings.
                </p>
              </div>

              {/* Section 8 */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <span className="w-6 h-6 bg-green-100 rounded-full text-green-600 inline-flex items-center justify-center text-sm mr-2">8</span>
                  Changes to Privacy Policy
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  We may update this policy periodically. Changes will be posted on this page with an updated 
                  "Last Updated" date. Continued use constitutes acceptance of the revised policy.
                </p>
              </div>
            </div>

            {/* Contact Section */}
            <div className="mt-8 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">Privacy Questions?</h3>
              <p className="text-white/90 text-sm mb-4">
                Our Data Protection Officer is available to address any privacy concerns.
              </p>
              <div className="flex items-center space-x-4">
                <a href="mailto:privacy@cliniciq.com" className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30 transition-colors">
                  <FontAwesomeIcon icon={faEnvelope} />
                  <span>privacy@cliniciq.com</span>
                </a>
              </div>
            </div>

            {/* Consent Footer */}
            <div className="mt-6 text-center text-xs text-gray-400">
              By using CliniCIQ, you consent to our Privacy Policy and data practices.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;