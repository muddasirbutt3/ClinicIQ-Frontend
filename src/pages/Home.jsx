// Home.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStethoscope,
  faMicrochip,
  faHeartbeat,
  faCalendarCheck,
  faShieldAlt,
  faUserMd,
  faUsers,
  faFilePrescription,
  faChartLine,
  faClock,
  faArrowRight,
  faCheckCircle,
  faStar,
  faQuoteRight,
  faPlay,
  faRocket,
  faBrain,
  faHospital,
  faGlobe,
  faLock,
  faPhoneAlt,
  faEnvelope,
  faMapMarkerAlt,
  faAward,
  faCertificate,
  faInfinity
} from '@fortawesome/free-solid-svg-icons';

const Home = () => {
  const [isVisible, setIsVisible] = useState({});
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [stats, setStats] = useState({
    clinics: 0,
    doctors: 0,
    patients: 0,
    countries: 0
  });

  const sectionRefs = {
    hero: useRef(null),
    features: useRef(null),
    stats: useRef(null),
    ai: useRef(null),
    testimonials: useRef(null),
    cta: useRef(null)
  };

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.2, rootMargin: '0px' }
    );

    Object.values(sectionRefs).forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  // Animated counter for stats
  useEffect(() => {
    if (isVisible.stats) {
      const targets = { clinics: 500, doctors: 2000, patients: 50, countries: 25 };
      const interval = setInterval(() => {
        setStats(prev => ({
          clinics: prev.clinics < targets.clinics ? prev.clinics + 10 : targets.clinics,
          doctors: prev.doctors < targets.doctors ? prev.doctors + 40 : targets.doctors,
          patients: prev.patients < targets.patients ? prev.patients + 1 : targets.patients,
          countries: prev.countries < targets.countries ? prev.countries + 1 : targets.countries
        }));
      }, 30);

      return () => clearInterval(interval);
    }
  }, [isVisible.stats]);

  // Auto-rotate testimonials
  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setActiveTestimonial(prev => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPaused]);

  // Features data
  const features = [
    {
      icon: faBrain,
      title: 'AI-Powered Diagnosis',
      description: 'Advanced machine learning algorithms assist in accurate diagnosis and treatment planning.',
      color: 'from-purple-500 to-pink-500',
      delay: 100
    },
    {
      icon: faUsers,
      title: 'Patient Management',
      description: 'Comprehensive patient records with medical history, prescriptions, and appointments.',
      color: 'from-blue-500 to-cyan-500',
      delay: 200
    },
    {
      icon: faCalendarCheck,
      title: 'Smart Scheduling',
      description: 'Intelligent appointment system with reminders and automated follow-ups.',
      color: 'from-green-500 to-emerald-500',
      delay: 300
    },
    {
      icon: faFilePrescription,
      title: 'Digital Prescriptions',
      description: 'Generate and manage prescriptions with AI-powered drug interaction checks.',
      color: 'from-orange-500 to-red-500',
      delay: 400
    },
    {
      icon: faChartLine,
      title: 'Analytics Dashboard',
      description: 'Real-time insights into clinic performance, patient trends, and revenue.',
      color: 'from-indigo-500 to-purple-500',
      delay: 500
    },
    {
      icon: faShieldAlt,
      title: 'HIPAA Compliant',
      description: 'Enterprise-grade security with end-to-end encryption and compliance.',
      color: 'from-teal-500 to-green-500',
      delay: 600
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Cardiologist',
      clinic: 'City Medical Center',
      image: '/api/placeholder/100/100',
      quote: 'CliniCIQ has transformed how I practice medicine. The AI diagnosis assistant is incredibly accurate and saves me hours each day.',
      rating: 5
    },
    {
      name: 'Dr. James Wilson',
      role: 'Family Physician',
      clinic: 'Wellness Family Clinic',
      image: '/api/placeholder/100/100',
      quote: 'The patient management system is intuitive and powerful. My staff loves it, and my patients appreciate the seamless experience.',
      rating: 5
    },
    {
      name: 'Dr. Emily Chen',
      role: 'Pediatrician',
      clinic: 'Children\'s Health Center',
      image: '/api/placeholder/100/100',
      quote: 'From appointment scheduling to prescriptions, everything is integrated perfectly. The analytics help me make better business decisions.',
      rating: 5
    },
    {
      name: 'Dr. Michael Brown',
      role: 'Dermatologist',
      clinic: 'Skin Care Institute',
      image: '/api/placeholder/100/100',
      quote: 'The AI features are revolutionary. It helps me catch things I might have missed and provides valuable second opinions.',
      rating: 5
    }
  ];

  // Stats data
  const statItems = [
    { icon: faHospital, label: 'Clinics', value: stats.clinics, suffix: '+' },
    { icon: faUserMd, label: 'Doctors', value: stats.doctors, suffix: '+' },
    { icon: faUsers, label: 'Patients', value: stats.patients, suffix: 'K+' },
    { icon: faGlobe, label: 'Countries', value: stats.countries, suffix: '' }
  ];

  // Partners/Integrations
  const partners = [
    { name: 'Epic', color: 'bg-blue-100' },
    { name: 'Cerner', color: 'bg-green-100' },
    { name: 'Allscripts', color: 'bg-purple-100' },
    { name: 'Athenahealth', color: 'bg-yellow-100' },
    { name: 'NextGen', color: 'bg-red-100' },
    { name: 'eClinicalWorks', color: 'bg-indigo-100' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-green-100/40 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-green-100/30 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      {/* Hero Section - Adjusted padding for navbar */}
      <section 
        id="hero"
        ref={sectionRefs.hero}
        className="relative min-h-screen flex items-center justify-center pt-20 lg:pt-32"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className={`transform transition-all duration-1000 ${
              isVisible.hero ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
            }`}>
              {/* Badge */}
              <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6">
                <FontAwesomeIcon icon={faRocket} className="mr-2 text-sm" />
                <span className="text-sm font-medium">AI-Powered Healthcare Platform</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-800 leading-tight mb-6">
                Revolutionize Your
                <span className="relative">
                  <span className="relative z-10 bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent px-2">
                    Clinic
                  </span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                    <path d="M0 0 L300 12" stroke="url(#gradient)" strokeWidth="4" strokeDasharray="6 6"/>
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4ade80" />
                        <stop offset="100%" stopColor="#22c55e" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
                <br />Management
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-lg">
                Transform your practice with intelligent automation, AI-assisted diagnosis, 
                and seamless patient management. Join the future of healthcare today.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  to="/signup"
                  className="group px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all duration-200 shadow-lg shadow-green-200 flex items-center justify-center"
                >
                  Start Free Trial
                  <FontAwesomeIcon icon={faArrowRight} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/features"
                  className="px-8 py-4 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 border-2 border-green-500 transition-all duration-200 flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faPlay} className="mr-2" />
                  Watch Demo
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                      MD
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center mb-1">
                    {[1,2,3,4,5].map((star) => (
                      <FontAwesomeIcon key={star} icon={faStar} className="text-yellow-400 text-sm" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-500">Trusted by 500+ leading clinics</p>
                </div>
              </div>
            </div>

            {/* Right Content - 3D Cards */}
            <div className={`relative transform transition-all duration-1000 delay-300 ${
              isVisible.hero ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}>
              {/* Main Feature Card */}
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-green-100">
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-green-500 rounded-full opacity-10 animate-ping"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-green-500 rounded-full opacity-10 animate-pulse"></div>

                {/* AI Status */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-gray-600">AI Assistant Active</span>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">LIVE</span>
                </div>

                {/* Mock Diagnosis */}
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-green-50 to-white p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Patient Symptoms</span>
                      <FontAwesomeIcon icon={faMicrochip} className="text-green-500" />
                    </div>
                    <p className="text-gray-600 text-sm">Persistent cough, fever, fatigue</p>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-white p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">AI Analysis</span>
                      <span className="text-xs text-green-600">98% confidence</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-2 text-xs" />
                        Upper Respiratory Infection
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <FontAwesomeIcon icon={faCheckCircle} className="text-green-500 mr-2 text-xs" />
                        Recommend rest & hydration
                      </div>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="bg-white p-3 rounded-lg border border-green-100">
                      <p className="text-xs text-gray-500">Today's Patients</p>
                      <p className="text-xl font-bold text-gray-800">24</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border border-green-100">
                      <p className="text-xs text-gray-500">Appointments</p>
                      <p className="text-xl font-bold text-gray-800">18</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl shadow-xl flex items-center justify-center text-white transform rotate-12 animate-float hidden lg:flex">
                <div className="text-center">
                  <FontAwesomeIcon icon={faHeartbeat} className="text-3xl mb-1" />
                  <p className="text-xs font-bold">99.9%</p>
                  <p className="text-[10px] opacity-90">Accuracy</p>
                </div>
              </div>

              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl shadow-xl flex items-center justify-center text-white transform -rotate-12 animate-float-delayed hidden lg:flex">
                <div className="text-center">
                  <FontAwesomeIcon icon={faInfinity} className="text-3xl mb-1" />
                  <p className="text-xs font-bold">24/7</p>
                  <p className="text-[10px] opacity-90">Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-green-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-green-500 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="relative py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500 mb-8">Trusted by leading healthcare providers</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-center justify-center">
                <div className={`h-12 w-32 ${partner.color} rounded-lg flex items-center justify-center text-gray-600 font-medium text-sm`}>
                  {partner.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        id="features"
        ref={sectionRefs.features}
        className="relative py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className={`text-center max-w-3xl mx-auto mb-16 transform transition-all duration-1000 ${
            isVisible.features ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Everything You Need to
              <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent"> Run Your Clinic</span>
            </h2>
            <p className="text-xl text-gray-600">
              Powerful features that streamline operations, enhance patient care, and boost your practice's efficiency.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-green-100 ${
                  isVisible.features ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
                }`}
                style={{ transitionDelay: `${feature.delay}ms` }}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
                
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <FontAwesomeIcon icon={feature.icon} className="text-white text-2xl" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-green-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {feature.description}
                </p>

                {/* Link */}
                <Link 
                  to={`/features#${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="inline-flex items-center text-green-600 font-medium text-sm group-hover:translate-x-2 transition-transform"
                >
                  Learn more
                  <FontAwesomeIcon icon={faArrowRight} className="ml-2 text-xs" />
                </Link>

                {/* Decorative Number */}
                <span className="absolute top-4 right-4 text-6xl font-bold text-gray-100 group-hover:text-green-100 transition-colors">
                  {index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section 
        id="stats"
        ref={sectionRefs.stats}
        className="relative py-24 bg-gradient-to-r from-green-500 to-green-600 text-white overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {statItems.map((stat, index) => (
              <div 
                key={index}
                className={`text-center transform transition-all duration-1000 ${
                  isVisible.stats ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="inline-block p-4 bg-white/20 rounded-2xl backdrop-blur-sm mb-4">
                  <FontAwesomeIcon icon={stat.icon} className="text-3xl" />
                </div>
                <div className="text-4xl font-bold mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-white/80 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Intelligence Section */}
      <section 
        id="ai"
        ref={sectionRefs.ai}
        className="relative py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className={`transform transition-all duration-1000 ${
              isVisible.ai ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0'
            }`}>
              <div className="inline-flex items-center bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
                <FontAwesomeIcon icon={faBrain} className="mr-2 text-sm" />
                <span className="text-sm font-medium">Powered by Advanced AI</span>
              </div>

              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
                Intelligent Diagnosis
                <span className="block text-green-600">at Your Fingertips</span>
              </h2>

              <p className="text-lg text-gray-600 mb-8">
                Our AI analyzes symptoms, medical history, and latest research to provide 
                accurate diagnosis suggestions, helping you make better-informed decisions.
              </p>

              {/* AI Features List */}
              <div className="space-y-4 mb-8">
                {[
                  '98% diagnostic accuracy rate',
                  'Real-time drug interaction checks',
                  'Patient risk assessment',
                  'Treatment recommendations'
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3">
                      <FontAwesomeIcon icon={faCheckCircle} className="text-green-600 text-xs" />
                    </div>
                    <span className="text-gray-600">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/features"
                className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 group"
              >
                Explore AI Features
                <FontAwesomeIcon icon={faArrowRight} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>

            {/* Right Content - AI Visualization */}
            <div className={`relative transform transition-all duration-1000 delay-300 ${
              isVisible.ai ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`}>
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-green-100">
                {/* Neural Network Animation */}
                <div className="relative h-80 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 400 300">
                    {/* Connections */}
                    {[0,1,2,3,4].map((i) => (
                      [0,1,2,3].map((j) => (
                        <line
                          key={`${i}-${j}`}
                          x1={50 + i * 80}
                          y1={50}
                          x2={50 + j * 80}
                          y2={250}
                          stroke="#4ade80"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                          className="animate-dash"
                        />
                      ))
                    ))}
                    
                    {/* Input Nodes */}
                    {[0,1,2,3,4].map((i) => (
                      <circle
                        key={`input-${i}`}
                        cx={50 + i * 80}
                        cy={50}
                        r="12"
                        fill="#22c55e"
                        className="animate-pulse"
                      />
                    ))}
                    
                    {/* Output Nodes */}
                    {[0,1,2,3].map((i) => (
                      <circle
                        key={`output-${i}`}
                        cx={50 + i * 80}
                        cy={250}
                        r="12"
                        fill="#3b82f6"
                        className="animate-pulse delay-300"
                      />
                    ))}
                  </svg>
                </div>

                {/* Stats Overlay */}
                <div className="absolute top-4 right-4 bg-green-100 rounded-lg p-2">
                  <p className="text-xs text-green-700">Processing</p>
                  <p className="text-lg font-bold text-green-700">1.2M</p>
                  <p className="text-xs text-green-600">cases analyzed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        id="testimonials"
        ref={sectionRefs.testimonials}
        className="relative py-24 bg-green-50/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className={`text-center max-w-3xl mx-auto mb-16 transform transition-all duration-1000 ${
            isVisible.testimonials ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Trusted by
              <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent"> Healthcare Professionals</span>
            </h2>
            <p className="text-xl text-gray-600">
              See what doctors and clinic administrators say about CliniCIQ
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative">
            {/* Main Testimonial */}
            <div 
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-green-100"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="grid md:grid-cols-3 gap-8">
                {/* Left Column - Doctor Info */}
                <div className="md:col-span-1">
                  <div className="text-center md:text-left">
                    <div className="relative inline-block mb-4">
                      <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 rounded-full mx-auto md:mx-0 flex items-center justify-center text-white text-2xl font-bold">
                        {testimonials[activeTestimonial].name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                        <FontAwesomeIcon icon={faQuoteRight} className="text-sm" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {testimonials[activeTestimonial].name}
                    </h3>
                    <p className="text-green-600 font-medium mb-1">
                      {testimonials[activeTestimonial].role}
                    </p>
                    <p className="text-sm text-gray-500 mb-3">
                      {testimonials[activeTestimonial].clinic}
                    </p>
                    <div className="flex justify-center md:justify-start space-x-1">
                      {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                        <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column - Quote */}
                <div className="md:col-span-2 flex items-center">
                  <div>
                    <FontAwesomeIcon icon={faQuoteRight} className="text-4xl text-green-200 mb-4" />
                    <p className="text-xl text-gray-700 italic mb-6">
                      "{testimonials[activeTestimonial].quote}"
                    </p>
                    <div className="flex items-center text-green-600">
                      <span className="text-sm font-medium">Read full story</span>
                      <FontAwesomeIcon icon={faArrowRight} className="ml-2 text-xs" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial 
                      ? 'w-8 bg-green-500' 
                      : 'bg-green-200 hover:bg-green-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        id="cta"
        ref={sectionRefs.cta}
        className="relative py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`bg-gradient-to-r from-green-500 to-green-600 rounded-3xl p-12 text-center text-white transform transition-all duration-1000 ${
            isVisible.cta ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Ready to Transform Your Clinic?
            </h2>
            <p className="text-xl text-green-50 mb-8 max-w-2xl mx-auto">
              Join thousands of healthcare providers who have revolutionized their practice with CliniCIQ.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="group px-8 py-4 bg-white text-green-600 rounded-xl font-semibold hover:bg-green-50 transform hover:scale-105 transition-all duration-200 shadow-xl flex items-center justify-center"
              >
                Start Free 14-Day Trial
                <FontAwesomeIcon icon={faArrowRight} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-transparent text-white rounded-xl font-semibold hover:bg-white/10 border-2 border-white transition-all duration-200"
              >
                Contact Sales
              </Link>
            </div>
            <p className="text-sm text-green-100 mt-4">
              No credit card required. Full access to all features.
            </p>
          </div>
        </div>
      </section>

      <style jsx="true">{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes dash {
          to { stroke-dashoffset: -20; }
        }
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(10px); opacity: 0.5; }
          100% { transform: translateY(20px); opacity: 0; }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 4s ease-in-out infinite;
        }
        .animate-dash {
          stroke-dashoffset: 0;
          animation: dash 20s linear infinite;
        }
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;