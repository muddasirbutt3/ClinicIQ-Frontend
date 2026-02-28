// About.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStethoscope,
  faHeartbeat,
  faUsers,
  faUserMd,
  faUserNurse,
  faHospital,
  faChartLine,
  faShieldAlt,
  faMicrochip,
  faCalendarCheck,
  faFilePrescription,
  faRocket,
  faEye,
  faBullseye,
  faCheckCircle,
  faArrowRight,
  faQuoteRight,
  faLaptopCode,
  faLock,
  faCloud,
  faMobile,
  faDatabase,
  faBrain,
  faStar,
  faAward,
  faCertificate
} from '@fortawesome/free-solid-svg-icons';

const About = () => {
  // Team members data
  const teamMembers = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Medical Director',
      bio: '15+ years in healthcare management, passionate about digital transformation.',
      icon: faUserMd,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'James Wilson',
      role: 'Lead Developer',
      bio: 'Full-stack engineer specialized in healthcare SaaS platforms.',
      icon: faLaptopCode,
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Emily Chen',
      role: 'Product Manager',
      bio: 'Former clinic administrator, bridging technology and healthcare needs.',
      icon: faUsers,
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Michael Brown',
      role: 'AI Specialist',
      bio: 'Machine learning expert focused on medical diagnosis assistance.',
      icon: faBrain,
      color: 'from-orange-500 to-red-500'
    }
  ];

  // Core values
  const values = [
    {
      icon: faHeartbeat,
      title: 'Patient First',
      description: 'Every feature is designed with patient care as the top priority.'
    },
    {
      icon: faShieldAlt,
      title: 'Security & Privacy',
      description: 'HIPAA-compliant with enterprise-grade encryption.'
    },
    {
      icon: faRocket,
      title: 'Innovation',
      description: 'Constantly evolving with cutting-edge AI technology.'
    },
    {
      icon: faUsers,
      title: 'Accessibility',
      description: 'Making healthcare management simple for everyone.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50 pt-20 lg:pt-32">
      {/* Hero Section - Section 1 */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6">
              <FontAwesomeIcon icon={faStethoscope} className="mr-2 text-sm" />
              <span className="text-sm font-medium">Modern Healthcare Technology</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 mb-6">
              Clinic<span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">IQ</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-600 mb-6 leading-relaxed max-w-3xl mx-auto">
              A modern clinic management SaaS that digitizes healthcare operations.
            </p>
            
            <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
              Our mission is to reduce paperwork, improve efficiency, and help clinics focus on what matters most — patient care.
            </p>

            <div className="flex flex-wrap justify-center gap-8 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">500+</div>
                <div className="text-sm text-gray-500">Clinics</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">10K+</div>
                <div className="text-sm text-gray-500">Healthcare Pros</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">50K+</div>
                <div className="text-sm text-gray-500">Patients</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 bg-white/80 backdrop-blur-sm border-y border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-4">
                <FontAwesomeIcon icon={faEye} className="mr-2 text-sm" />
                <span className="text-sm font-medium">Our Vision</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                Digital Healthcare <span className="text-green-600">Transformation</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Healthcare is still heavily paper-based. We aim to bring clinics into the digital era 
                with intelligent tools that streamline workflows and enhance patient experience.
              </p>
              
              {/* Vision points */}
              <div className="mt-6 space-y-3">
                {[
                  'Paperless clinic management',
                  'AI-assisted medical workflow',
                  'Better patient experience',
                  'Operational efficiency'
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-3" />
                    <span className="text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Vision Image/Graphic */}
            <div className="relative">
              <div className="bg-gradient-to-br from-green-400 to-green-500 rounded-3xl p-8 text-white">
                <FontAwesomeIcon icon={faBullseye} className="text-4xl mb-4" />
                <h3 className="text-2xl font-bold mb-2">Our Mission</h3>
                <p className="text-green-50">
                  To empower every clinic with intelligent, accessible, and secure technology 
                  that transforms healthcare delivery.
                </p>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-200 rounded-full opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-green-300 rounded-full opacity-20 animate-pulse delay-700"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do - Section 3 */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              What <span className="text-green-600">We Do</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive clinic management features designed for modern healthcare
            </p>
          </div>

          {/* Features grid - clean bullet points */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: faUsers, title: 'Patient Management', desc: 'Complete digital records' },
              { icon: faCalendarCheck, title: 'Appointment System', desc: 'Smart scheduling' },
              { icon: faFilePrescription, title: 'Prescription Generation', desc: 'Digital prescriptions' },
              { icon: faBrain, title: 'AI Diagnosis Assistance', desc: 'Intelligent support' },
              { icon: faChartLine, title: 'Analytics & Reporting', desc: 'Data-driven insights' },
              { icon: faShieldAlt, title: 'Secure Data Handling', desc: 'HIPAA compliant' }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-green-100 group">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center text-white text-xl mr-4 group-hover:scale-110 transition-transform">
                    <FontAwesomeIcon icon={item.icon} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick summary */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 text-lg">
              <span className="font-semibold text-green-600">✓ Patient management</span> • 
              <span className="font-semibold text-green-600"> ✓ Appointment system</span> • 
              <span className="font-semibold text-green-600"> ✓ Prescription generation</span> • 
              <span className="font-semibold text-green-600"> ✓ AI diagnosis assistance</span> • 
              <span className="font-semibold text-green-600"> ✓ Analytics and reporting</span> • 
              <span className="font-semibold text-green-600"> ✓ Secure data handling</span>
            </p>
          </div>
        </div>
      </section>

      {/* Who It Is For - Section 4 */}
      <section className="relative py-16 bg-green-50/50 border-y border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Built <span className="text-green-600">For</span>
            </h2>
            <p className="text-lg text-gray-600">
              Small and medium clinics that want to go digital
            </p>
          </div>

          {/* Target audience cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: faHospital, title: 'Clinics', desc: 'Small to medium' },
              { icon: faUserMd, title: 'Doctors', desc: 'Medical professionals' },
              { icon: faUserNurse, title: 'Receptionists', desc: 'Front desk' },
              { icon: faUsers, title: 'Patients', desc: 'Healthcare consumers' },
              { icon: faChartLine, title: 'Administrators', desc: 'Practice managers' }
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all border border-green-100">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-3">
                  <FontAwesomeIcon icon={item.icon} />
                </div>
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Target statement */}
          <div className="mt-10 text-center">
            <p className="text-gray-600 bg-white inline-block px-6 py-3 rounded-full shadow-sm">
              🎯 Built for small and medium clinics that want to go digital
            </p>
          </div>
        </div>
      </section>

      {/* Technology Stack - Section 5 */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Built With <span className="text-green-600">Modern Tech</span>
            </h2>
            <p className="text-lg text-gray-600">
              Enterprise-grade technology stack
            </p>
          </div>

          {/* Tech stack grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: faDatabase, name: 'MongoDB', desc: 'Database' },
              { icon: faLaptopCode, name: 'Express.js', desc: 'Backend' },
              { icon: faMobile, name: 'React', desc: 'Frontend' },
              { icon: faCloud, name: 'Node.js', desc: 'Runtime' },
              { icon: faBrain, name: 'AI Integration', desc: 'Gemini/OpenAI' },
              { icon: faLock, name: 'JWT Auth', desc: 'Security' },
              { icon: faShieldAlt, name: 'HIPAA Ready', desc: 'Compliance' },
              { icon: faChartLine, name: 'Analytics', desc: 'Recharts' }
            ].map((tech, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center border border-green-100 hover:shadow-md transition-all">
                <FontAwesomeIcon icon={tech.icon} className="text-2xl text-green-500 mb-2" />
                <h3 className="font-semibold text-gray-800 text-sm">{tech.name}</h3>
                <p className="text-xs text-gray-500">{tech.desc}</p>
              </div>
            ))}
          </div>

          {/* Technical clarity note */}
          <p className="text-center text-sm text-gray-500 mt-6">
            MERN Stack • AI Integration • Secure Authentication • Scalable SaaS Architecture
          </p>
        </div>
      </section>

      {/* Team Section - Section 6 */}
      <section className="relative py-16 bg-white/80 backdrop-blur-sm border-y border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Meet Our <span className="text-green-600">Team</span>
            </h2>
            <p className="text-lg text-gray-600">
              Passionate about healthcare technology
            </p>
          </div>

          {/* Team grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all border border-green-100 group">
                <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${member.color} rounded-full flex items-center justify-center text-white text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                  <FontAwesomeIcon icon={member.icon} />
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-green-600 text-sm font-medium mb-2">{member.role}</p>
                <p className="text-xs text-gray-500">{member.bio}</p>
              </div>
            ))}
          </div>

          {/* Team statement */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 italic">
              "Developed by a team passionate about healthcare technology"
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl mx-auto mb-3">
                  <FontAwesomeIcon icon={value.icon} />
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">{value.title}</h3>
                <p className="text-xs text-gray-500">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action - Section 7 */}
      <section className="relative py-16 bg-gradient-to-r from-green-500 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Digitize Your Clinic?
          </h2>
          <p className="text-lg text-green-50 mb-8 max-w-2xl mx-auto">
            Join hundreds of clinics already using CliniCIQ to streamline their operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-8 py-4 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-200 shadow-xl flex items-center justify-center"
            >
              Sign Up Free
              <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
            </Link>
            <Link
              to="/features"
              className="px-8 py-4 bg-transparent text-white rounded-xl font-semibold hover:bg-white/10 border-2 border-white transition-all duration-200"
            >
              Explore Features
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-transparent text-white rounded-xl font-semibold hover:bg-white/10 border-2 border-white transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>
          <p className="text-sm text-green-100 mt-4">
            No credit card required • Free trial included
          </p>
        </div>
      </section>

      {/* Minimal Summary */}
      <section className="relative py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4">
            <FontAwesomeIcon icon={faStethoscope} />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">CliniCIQ</h3>
          <p className="text-gray-600 leading-relaxed">
            A clinic management SaaS platform designed to modernize healthcare operations. 
            Our goal is to digitize clinic workflows, reduce manual paperwork, and provide 
            intelligent tools for medical professionals.
          </p>
          <p className="text-gray-500 mt-4 text-sm">
            We believe technology can improve healthcare efficiency and patient experience. 
            Built using modern web technologies with security and scalability in mind.
          </p>
          <div className="flex items-center justify-center space-x-2 mt-6">
            <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
            <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
            <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
            <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
            <FontAwesomeIcon icon={faStar} className="text-yellow-400" />
            <span className="text-sm text-gray-500 ml-2">Trusted by 500+ clinics</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
