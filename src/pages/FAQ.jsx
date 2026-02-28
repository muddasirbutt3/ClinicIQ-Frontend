// FAQ.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faStethoscope,
  faQuestionCircle,
  faChevronDown,
  faChevronUp,
  faSearch,
  faFileContract,
  faShieldAlt,
  faUserMd,
  faUsers,
  faCalendarCheck,
  faFilePrescription,
  faMicrochip,
  faCreditCard,
  faEnvelope,
  faPhone,
  faComment,
  faBookOpen,
  faVideo,
  faHeadset,
  faArrowRight,
  faCheckCircle,
  faExclamationTriangle
} from '@fortawesome/free-solid-svg-icons';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openCategories, setOpenCategories] = useState({
    general: true,
    technical: false,
    billing: false,
    support: false
  });
  const [openItems, setOpenItems] = useState({});

  // Toggle category
  const toggleCategory = (category) => {
    setOpenCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  // Toggle FAQ item
  const toggleItem = (id) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // FAQ Categories and Questions based on PDF content
  const faqCategories = [
    {
      id: 'general',
      title: 'General Questions',
      icon: faQuestionCircle,
      color: 'from-blue-500 to-cyan-500',
      questions: [
        {
          id: 'g1',
          question: 'What is CliniCIQ?',
          answer: 'CliniCIQ is a modern AI-powered Clinic Management SaaS that digitizes healthcare operations. It helps clinics reduce paperwork, improve efficiency, and provide better patient care through intelligent automation and AI-assisted diagnosis.'
        },
        {
          id: 'g2',
          question: 'Who is CliniCIQ for?',
          answer: 'CliniCIQ is built for small and medium clinics, doctors, receptionists, patients, and healthcare administrators. It is designed for anyone looking to digitize their clinic workflows and improve operational efficiency.'
        },
        {
          id: 'g3',
          question: 'What makes CliniCIQ different from other clinic management systems?',
          answer: 'CliniCIQ stands out with its AI-powered features including smart symptom checking, prescription explanation, risk flagging, and predictive analytics. It combines traditional clinic management with cutting-edge AI assistance.'
        },
        {
          id: 'g4',
          question: 'Is CliniCIQ HIPAA compliant?',
          answer: 'Yes, CliniCIQ is designed with HIPAA compliance in mind. We implement enterprise-grade security measures including 256-bit encryption, secure authentication, and role-based access control to protect patient data.'
        }
      ]
    },
    {
      id: 'features',
      title: 'Features & Functionality',
      icon: faMicrochip,
      color: 'from-green-500 to-emerald-500',
      questions: [
        {
          id: 'f1',
          question: 'What are the main features of CliniCIQ?',
          answer: 'CliniCIQ offers comprehensive features including patient management, appointment scheduling, digital prescriptions, AI diagnosis assistance, medical history timeline, analytics dashboard, and role-based access control for admins, doctors, receptionists, and patients.'
        },
        {
          id: 'f2',
          question: 'How does the AI diagnosis assistance work?',
          answer: 'Our AI analyzes symptoms, age, gender, and medical history to provide possible conditions, risk levels, and suggested tests. It achieves 98% diagnostic accuracy and includes real-time drug interaction checks. The AI features include Smart Symptom Checker, Prescription Explanation, Risk Flagging, and Predictive Analytics.'
        },
        {
          id: 'f3',
          question: 'Can patients access their records?',
          answer: 'Yes, patients have secure login access to view their profile, appointment history, prescriptions, and download prescription PDFs. They can also see AI-generated explanations of their diagnoses when enabled by their doctor.'
        },
        {
          id: 'f4',
          question: 'What happens if the AI feature fails?',
          answer: 'The system is designed with graceful fallback. If AI features fail, the core clinic management functionality continues to work normally. AI is meant to enhance, not block, the user experience.'
        },
        {
          id: 'f5',
          question: 'Can I generate prescriptions digitally?',
          answer: 'Yes, CliniCIQ includes a complete digital prescription system. Doctors can add medicines, dosage instructions, and notes. Patients can view and download their prescriptions as PDF files.'
        },
        {
          id: 'f6',
          question: 'What analytics are available?',
          answer: 'Admins have access to total patients, doctors, monthly appointments, simulated revenue, and most common diagnoses. Doctors can view their daily appointments, monthly stats, and prescription count through personalized dashboards.'
        }
      ]
    },
    {
      id: 'technical',
      title: 'Technical & Security',
      icon: faShieldAlt,
      color: 'from-purple-500 to-pink-500',
      questions: [
        {
          id: 't1',
          question: 'What technology stack does CliniCIQ use?',
          answer: 'CliniCIQ is built on the MERN stack (MongoDB, Express.js, React, Node.js) with JWT authentication, role-based access control, Chart.js/Recharts for analytics, and Cloudinary/Supabase for file uploads. AI features are powered by Gemini/OpenAI APIs.'
        },
        {
          id: 't2',
          question: 'How secure is my data?',
          answer: 'We implement multiple security layers including JWT authentication, role-based access control, input validation, and encrypted data storage. The platform is designed to be HIPAA compliant with enterprise-grade security measures.'
        },
        {
          id: 't3',
          question: 'Is my patient data backed up?',
          answer: 'Yes, all data is securely stored in MongoDB with regular backups. The system includes complete medical history timelines with timestamp tracking for all patient interactions.'
        },
        {
          id: 't4',
          question: 'Can I export my data?',
          answer: 'Yes, you can export patient records, appointments, and prescriptions. Patients can download their prescriptions as PDF files, and admins can access comprehensive analytics and reports.'
        }
      ]
    },
    {
      id: 'billing',
      title: 'Plans & Pricing',
      icon: faCreditCard,
      color: 'from-orange-500 to-red-500',
      questions: [
        {
          id: 'b1',
          question: 'What are the available subscription plans?',
          answer: 'CliniCIQ offers two plans: Free Plan with limited patients and no AI features, and Pro Plan with unlimited patients, all AI features enabled, and advanced analytics. Subscription plans are simulated for demonstration purposes.'
        },
        {
          id: 'b2',
          question: 'Is there a free trial?',
          answer: 'Yes, we offer a 14-day free trial with full access to all Pro features. No credit card is required to start your trial.'
        },
        {
          id: 'b3',
          question: 'What payment methods do you accept?',
          answer: 'For demonstration purposes, payment is simulated. In a production environment, we would support major credit cards, bank transfers, and other standard payment methods.'
        },
        {
          id: 'b4',
          question: 'Can I upgrade or downgrade my plan?',
          answer: 'Yes, you can change your subscription plan at any time. Feature-based access control ensures you only get access to features included in your selected plan.'
        }
      ]
    },
    {
      id: 'support',
      title: 'Support & Help',
      icon: faHeadset,
      color: 'from-indigo-500 to-purple-500',
      questions: [
        {
          id: 's1',
          question: 'How can I get help if I have issues?',
          answer: 'You can reach our support team through email at support@cliniciq.com, phone at +1 (555) 123-4567, or through the contact form on our website. We also have comprehensive documentation and video tutorials.'
        },
        {
          id: 's2',
          question: 'Is there documentation available?',
          answer: 'Yes, we provide detailed documentation covering all features, setup guides, and best practices. Our knowledge base includes articles, video tutorials, and FAQs to help you get the most out of CliniCIQ.'
        },
        {
          id: 's3',
          question: 'Do you offer training for clinic staff?',
          answer: 'Yes, we provide onboarding assistance and training materials for all user roles including admins, doctors, and receptionists. Custom training sessions can be arranged for larger clinics.'
        },
        {
          id: 's4',
          question: 'What are your support hours?',
          answer: 'Our support team is available Monday through Friday, 9AM to 6PM EST. For critical issues, we offer 24/7 emergency support for Pro plan subscribers.'
        }
      ]
    }
  ];

  // Filter FAQs based on search query
  const filteredCategories = searchQuery
    ? faqCategories.map(category => ({
        ...category,
        questions: category.questions.filter(
          q => 
            q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.answer.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(category => category.questions.length > 0)
    : faqCategories;

  // Popular topics
  const popularTopics = [
    { icon: faUserMd, label: 'For Doctors', link: '/features#doctors' },
    { icon: faUsers, label: 'For Patients', link: '/features#patients' },
    { icon: faCalendarCheck, label: 'Appointments', link: '/features#appointments' },
    { icon: faFilePrescription, label: 'Prescriptions', link: '/features#prescriptions' },
    { icon: faMicrochip, label: 'AI Features', link: '/features#ai' },
    { icon: faShieldAlt, label: 'Security', link: '/privacy' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50 pt-20 lg:pt-32">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full mb-4">
              <FontAwesomeIcon icon={faQuestionCircle} className="mr-2 text-sm" />
              <span className="text-sm font-medium">Frequently Asked Questions</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-3">
              How Can We <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">Help You?</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            </p>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-8 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">Popular Topics</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {popularTopics.map((topic, index) => (
              <Link
                key={index}
                to={topic.link}
                className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm border border-green-100 hover:shadow-md hover:border-green-300 transition-all group"
              >
                <FontAwesomeIcon icon={topic.icon} className="text-green-500 mr-2 text-sm" />
                <span className="text-sm text-gray-600 group-hover:text-green-600">{topic.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* FAQ Items */}
          <div className="space-y-4">
            {filteredCategories.map((category) => (
              <div key={category.id} className="bg-white rounded-xl shadow-md border border-green-100 overflow-hidden">
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-green-50 to-white hover:from-green-100 transition-colors"
                >
                  <div className="flex items-center">
                    <div className={`w-8 h-8 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center text-white mr-3`}>
                      <FontAwesomeIcon icon={category.icon} className="text-sm" />
                    </div>
                    <h3 className="font-semibold text-gray-800">{category.title}</h3>
                    <span className="ml-3 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      {category.questions.length}
                    </span>
                  </div>
                  <FontAwesomeIcon 
                    icon={openCategories[category.id] ? faChevronUp : faChevronDown} 
                    className="text-gray-400"
                  />
                </button>

                {/* Category Questions */}
                {openCategories[category.id] && (
                  <div className="divide-y divide-green-100">
                    {category.questions.map((item) => (
                      <div key={item.id} className="px-6">
                        <button
                          onClick={() => toggleItem(item.id)}
                          className="w-full py-4 flex items-center justify-between text-left hover:bg-green-50/50 transition-colors"
                        >
                          <span className="text-sm font-medium text-gray-700 pr-4">{item.question}</span>
                          <FontAwesomeIcon 
                            icon={openItems[item.id] ? faChevronUp : faChevronDown} 
                            className="text-xs text-gray-400 flex-shrink-0"
                          />
                        </button>
                        
                        {/* Answer */}
                        {openItems[item.id] && (
                          <div className="pb-4 text-sm text-gray-600 leading-relaxed pl-4 border-l-2 border-green-200">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Still Have Questions */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">Still Have Questions?</h3>
              <p className="text-sm text-green-50 mb-4">
                Can't find the answer you're looking for? Please reach out to our support team.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link
                  to="/contact"
                  className="px-4 py-2 bg-white text-green-600 rounded-lg font-medium hover:bg-green-50 transition-all text-sm flex items-center"
                >
                  <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
                  Contact Support
                </Link>
                <Link
                  to="/contact#chat"
                  className="px-4 py-2 bg-transparent text-white rounded-lg font-medium hover:bg-white/10 border border-white transition-all text-sm flex items-center"
                >
                  <FontAwesomeIcon icon={faComment} className="mr-2" />
                  Live Chat
                </Link>
                <a
                  href="tel:+15551234567"
                  className="px-4 py-2 bg-transparent text-white rounded-lg font-medium hover:bg-white/10 border border-white transition-all text-sm flex items-center"
                >
                  <FontAwesomeIcon icon={faPhone} className="mr-2" />
                  Call Us
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/terms" className="text-gray-500 hover:text-green-600 flex items-center">
              <FontAwesomeIcon icon={faFileContract} className="mr-1 text-xs" />
              Terms of Service
            </Link>
            <Link to="/privacy" className="text-gray-500 hover:text-green-600 flex items-center">
              <FontAwesomeIcon icon={faShieldAlt} className="mr-1 text-xs" />
              Privacy Policy
            </Link>
            <Link to="/about" className="text-gray-500 hover:text-green-600 flex items-center">
              <FontAwesomeIcon icon={faBookOpen} className="mr-1 text-xs" />
              About Us
            </Link>
            <Link to="/features" className="text-gray-500 hover:text-green-600 flex items-center">
              <FontAwesomeIcon icon={faVideo} className="mr-1 text-xs" />
              Video Tutorials
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;