// Services.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStethoscope,
  faBriefcase,
  faUsers,
  faUserMd,
  faUserNurse,
  faCalendarCheck,
  faFilePrescription,
  faMicrochip,
  faChartLine,
  faShieldAlt,
  faHeartbeat,
  faBrain,
  faRocket,
  faCheckCircle,
  faArrowRight,
  faClock,
  faMobile,
  faLaptop,
  faCloud,
  faHeadset,
  faAward,
  faStar,
  faInfinity,
  faFlask,
  faVial,
  faHospital,
  faAmbulance,
  faTooth,
  faEye,
  faBaby,
  faHeart,
  faBone,
  faLungs
} from '@fortawesome/free-solid-svg-icons';

const Services = () => {
  // Main services
  const mainServices = [
    {
      icon: faUsers,
      title: 'Patient Management',
      description: 'Complete digital patient records with medical history, demographics, and secure document storage.',
      features: [
        'Digital patient profiles',
        'Medical history timeline',
        'Document upload & storage',
        'Emergency contacts',
        'Insurance information',
        'Treatment history'
      ],
      color: 'from-blue-500 to-cyan-500',
      link: '/features#patient-management'
    },
    {
      icon: faCalendarCheck,
      title: 'Smart Appointments',
      description: 'Intelligent scheduling system with automated reminders and real-time availability tracking.',
      features: [
        'Online booking',
        'Automated reminders',
        'Calendar integration',
        'Waitlist management',
        'Multi-provider scheduling',
        'Recurring appointments'
      ],
      color: 'from-green-500 to-emerald-500',
      link: '/features#appointments'
    },
    {
      icon: faFilePrescription,
      title: 'Digital Prescriptions',
      description: 'Generate, manage, and send prescriptions digitally with AI-powered drug interaction checks.',
      features: [
        'e-Prescribing',
        'Drug interaction alerts',
        'Dosage calculator',
        'Prescription history',
        'PDF download',
        'Refill requests'
      ],
      color: 'from-purple-500 to-pink-500',
      link: '/features#prescriptions'
    },
    {
      icon: faMicrochip,
      title: 'AI Diagnosis Assistant',
      description: 'Advanced AI algorithms analyze symptoms and medical history to assist in accurate diagnosis.',
      features: [
        'Symptom checker',
        'Risk assessment',
        'Treatment suggestions',
        'Drug recommendations',
        'Medical references',
        'Second opinion AI'
      ],
      color: 'from-orange-500 to-red-500',
      link: '/features#ai-diagnosis'
    },
    {
      icon: faBrain,
      title: 'Predictive Analytics',
      description: 'Forecast patient loads, identify trends, and make data-driven decisions for your clinic.',
      features: [
        'Patient flow forecasting',
        'Disease trend analysis',
        'Revenue projections',
        'Staffing optimization',
        'Resource planning',
        'Performance metrics'
      ],
      color: 'from-indigo-500 to-purple-500',
      link: '/features#analytics'
    },
    {
      icon: faShieldAlt,
      title: 'Security & Compliance',
      description: 'Enterprise-grade security with HIPAA compliance and role-based access control.',
      features: [
        'HIPAA compliant',
        'End-to-end encryption',
        'Role-based access',
        'Audit logs',
        'Data backup',
        'GDPR ready'
      ],
      color: 'from-teal-500 to-green-500',
      link: '/features#security'
    }
  ];

  // Specialty services
  const specialtyServices = [
    {
      icon: faHeart,
      title: 'Cardiology',
      description: 'Specialized tools for heart health monitoring and cardiac patient management.',
    },
    {
      icon: faBrain,
      title: 'Neurology',
      description: 'Neurological assessment tools and patient tracking for brain health.',
    },
    {
      icon: faLungs,
      title: 'Pulmonology',
      description: 'Respiratory care management and lung function tracking.',
    },
    {
      icon: faBone,
      title: 'Orthopedics',
      description: 'Bone and joint health management with treatment planning.',
    },
    {
      icon: faBaby,
      title: 'Pediatrics',
      description: 'Child healthcare management with growth tracking and immunization records.',
    },
    {
      icon: faTooth,
      title: 'Dentistry',
      description: 'Dental practice management with treatment plans and imaging.',
    }
  ];

  // Additional features
  const additionalFeatures = [
    {
      icon: faClock,
      title: '24/7 Availability',
      description: 'Access your clinic data anytime, anywhere from any device.'
    },
    {
      icon: faMobile,
      title: 'Mobile Access',
      description: 'Full functionality on smartphones and tablets for on-the-go access.'
    },
    {
      icon: faCloud,
      title: 'Cloud-Based',
      description: 'Secure cloud storage with automatic backups and updates.'
    },
    {
      icon: faHeadset,
      title: 'Priority Support',
      description: 'Dedicated support team available via phone, email, and chat.'
    }
  ];

  // Process steps
  const processSteps = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We understand your clinic\'s unique needs and workflows.'
    },
    {
      step: '02',
      title: 'Setup',
      description: 'Quick and easy setup with data migration assistance.'
    },
    {
      step: '03',
      title: 'Training',
      description: 'Comprehensive training for all staff members.'
    },
    {
      step: '04',
      title: 'Go Live',
      description: 'Launch with full support and continuous optimization.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50 pt-20 lg:pt-32">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full mb-4">
              <FontAwesomeIcon icon={faBriefcase} className="mr-2 text-sm" />
              <span className="text-sm font-medium">Our Services</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-3">
              Comprehensive Healthcare{' '}
              <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">Solutions</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Everything you need to run a modern, efficient, and patient-centered clinic.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
              Core <span className="text-green-600">Services</span>
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              Powerful tools designed to streamline every aspect of your clinic
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-green-100 overflow-hidden group"
              >
                {/* Header with gradient */}
                <div className={`bg-gradient-to-r ${service.color} p-5 text-white`}>
                  <div className="flex items-center justify-between">
                    <FontAwesomeIcon icon={service.icon} className="text-2xl" />
                    <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                      Featured
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {service.description}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-2 mb-4">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <li key={idx} className="flex items-start text-xs">
                        <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Link */}
                  <Link
                    to={service.link}
                    className="inline-flex items-center text-green-600 font-medium text-sm hover:text-green-700 group/link"
                  >
                    Learn more
                    <FontAwesomeIcon icon={faArrowRight} className="ml-1 text-xs group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 lg:py-16 bg-white/80 backdrop-blur-sm border-y border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
              How It <span className="text-green-600">Works</span>
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              Simple, straightforward process to get your clinic up and running
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                {/* Step number */}
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4 relative z-10">
                  {step.step}
                </div>
                
                {/* Connector line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-green-200 -z-0"></div>
                )}
                
                <h3 className="font-semibold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-xs text-gray-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Services */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
              Specialty <span className="text-green-600">Practices</span>
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              Tailored solutions for various medical specialties
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {specialtyServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-4 text-center shadow-md hover:shadow-lg transition-all border border-green-100 group"
              >
                <div className="w-12 h-12 mx-auto bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xl mb-3 group-hover:bg-green-500 group-hover:text-white transition-all">
                  <FontAwesomeIcon icon={service.icon} />
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">{service.title}</h3>
                <p className="text-[10px] text-gray-500">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-12 bg-green-50/50 border-y border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-6">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 mx-auto bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center text-white text-lg mb-3">
                  <FontAwesomeIcon icon={feature.icon} />
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">{feature.title}</h3>
                <p className="text-xs text-gray-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration & Compatibility */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-green-100">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-3">
                  Seamless <span className="text-green-600">Integration</span>
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  CliniCIQ integrates with your existing tools and systems for a smooth workflow.
                </p>
                <div className="space-y-3">
                  {[
                    'EHR/EMR systems',
                    'Lab information systems',
                    'Pharmacy networks',
                    'Insurance portals',
                    'Billing software',
                    'Telehealth platforms'
                  ].map((item, index) => (
                    <div key={index} className="flex items-center text-sm">
                      <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-2 text-xs" />
                      <span className="text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[faLaptop, faMobile, faCloud, faFlask, faVial, faHospital].map((icon, index) => (
                  <div key={index} className="bg-green-50 rounded-lg p-4 text-center">
                    <FontAwesomeIcon icon={icon} className="text-2xl text-green-600 mb-2" />
                    <p className="text-xs text-gray-500">Compatible</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-gradient-to-r from-green-500 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">Ready to Transform Your Clinic?</h2>
          <p className="text-base text-green-50 mb-6 max-w-2xl mx-auto">
            Get started with CliniCIQ today and experience the future of clinic management.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/signup"
              className="px-6 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-all shadow-md flex items-center"
            >
              Start Free Trial
              <FontAwesomeIcon icon={faArrowRight} className="ml-2 text-sm" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 bg-transparent text-white rounded-lg font-semibold hover:bg-white/10 border border-white transition-all"
            >
              Contact Sales
            </Link>
          </div>
          <p className="text-xs text-green-100 mt-4">No credit card required • 14-day free trial</p>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-gray-400">
            <span className="flex items-center">
              <FontAwesomeIcon icon={faAward} className="mr-1 text-green-500" />
              HIPAA Compliant
            </span>
            <span>•</span>
            <span className="flex items-center">
              <FontAwesomeIcon icon={faStar} className="mr-1 text-green-500" />
              98% Satisfaction
            </span>
            <span>•</span>
            <span className="flex items-center">
              <FontAwesomeIcon icon={faInfinity} className="mr-1 text-green-500" />
              Unlimited Scalability
            </span>
            <span>•</span>
            <span className="flex items-center">
              <FontAwesomeIcon icon={faShieldAlt} className="mr-1 text-green-500" />
              Bank-Level Security
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;