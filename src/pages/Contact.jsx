// Contact.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
  faClock,
  faUser,
  faComment,
  faPaperPlane,
  faCheckCircle,
  faHeadset,
  faMessage,
  faQuestionCircle,
  faArrowRight,
  faBuilding,
} from "@fortawesome/free-solid-svg-icons";
import {
  faTwitter as faTwitterBrand,
  faLinkedin as faLinkedinBrand,
  faFacebook as faFacebookBrand,
  faInstagram as faInstagramBrand,
} from "@fortawesome/free-brands-svg-icons";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    clinic: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          clinic: "",
        });
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  // Contact information
  const contactInfo = [
    {
      icon: faPhone,
      title: "Phone",
      details: "+1 (555) 123-4567",
      sub: "Mon-Fri, 9AM-6PM EST",
      action: "tel:+15551234567",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: faEnvelope,
      title: "Email",
      details: "info@cliniciq.com",
      sub: "support@cliniciq.com",
      action: "mailto:info@cliniciq.com",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: faMapMarkerAlt,
      title: "Office",
      details: "123 Medical Center Dr",
      sub: "Suite 100, New York, NY 10001",
      action: "https://maps.google.com",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: faClock,
      title: "Hours",
      details: "Monday - Friday",
      sub: "9:00 AM - 6:00 PM EST",
      action: "#",
      color: "from-orange-500 to-red-500",
    },
  ];

  // Support options
  const supportOptions = [
    {
      icon: faQuestionCircle,
      title: "FAQ",
      desc: "Find answers to common questions",
      link: "/faq",
      button: "Visit FAQ",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: faHeadset,
      title: "Live Chat",
      desc: "Chat with our support team",
      link: "#chat",
      button: "Start Chat",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: faMessage,
      title: "Documentation",
      desc: "Browse our guides and tutorials",
      link: "/features",
      button: "View Docs",
      color: "from-purple-500 to-pink-500",
    },
  ];

  // Office locations
  const offices = [
    {
      city: "New York",
      address: "123 Medical Center Dr, Suite 100",
      phone: "+1 (555) 123-4567",
      email: "ny@cliniciq.com",
    },
    {
      city: "Los Angeles",
      address: "456 Healthcare Blvd, Suite 200",
      phone: "+1 (555) 987-6543",
      email: "la@cliniciq.com",
    },
    {
      city: "Chicago",
      address: "789 Wellness Ave, Suite 300",
      phone: "+1 (555) 456-7890",
      email: "chicago@cliniciq.com",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50 pt-20 lg:pt-32">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full mb-4">
              <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-sm" />
              <span className="text-sm font-medium">Get In Touch</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-3">
              Contact{" "}
              <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                CliniCIQ
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-4 max-w-2xl mx-auto">
              Have questions about our platform? Need support? We're here to
              help you transform your clinic.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.action}
                className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all border border-green-100 group"
                target={info.action.startsWith("http") ? "_blank" : undefined}
                rel={
                  info.action.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                <div
                  className={`w-10 h-10 bg-gradient-to-br ${info.color} rounded-lg flex items-center justify-center text-white text-lg mb-3 group-hover:scale-110 transition-transform`}
                >
                  <FontAwesomeIcon icon={info.icon} />
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">
                  {info.title}
                </h3>
                <p className="text-sm text-gray-600 font-medium">
                  {info.details}
                </p>
                <p className="text-xs text-gray-500 mt-1">{info.sub}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8 border border-green-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                We'll get back to you within 24 hours
              </p>

              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FontAwesomeIcon
                      icon={faCheckCircle}
                      className="text-3xl text-green-600"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Thank you for contacting us. We'll respond shortly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Name Field */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FontAwesomeIcon
                            icon={faUser}
                            className="text-gray-400 text-xs"
                          />
                        </div>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`block w-full pl-8 pr-3 py-2 border ${
                            errors.name
                              ? "border-red-300 bg-red-50"
                              : "border-gray-200"
                          } rounded-lg focus:outline-none focus:border-green-300 focus:ring-2 focus:ring-green-100 transition-all text-sm`}
                          placeholder="John Doe"
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FontAwesomeIcon
                            icon={faEnvelope}
                            className="text-gray-400 text-xs"
                          />
                        </div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`block w-full pl-8 pr-3 py-2 border ${
                            errors.email
                              ? "border-red-300 bg-red-50"
                              : "border-gray-200"
                          } rounded-lg focus:outline-none focus:border-green-300 focus:ring-2 focus:ring-green-100 transition-all text-sm`}
                          placeholder="john@clinic.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Phone Field */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FontAwesomeIcon
                            icon={faPhone}
                            className="text-gray-400 text-xs"
                          />
                        </div>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="block w-full pl-8 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-green-300 focus:ring-2 focus:ring-green-100 transition-all text-sm"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    {/* Clinic Field */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Clinic/Organization
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FontAwesomeIcon
                            icon={faBuilding}
                            className="text-gray-400 text-xs"
                          />
                        </div>
                        <input
                          type="text"
                          name="clinic"
                          value={formData.clinic}
                          onChange={handleChange}
                          className="block w-full pl-8 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-green-300 focus:ring-2 focus:ring-green-100 transition-all text-sm"
                          placeholder="City Medical Center"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Subject *
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <FontAwesomeIcon
                          icon={faComment}
                          className="text-gray-400 text-xs"
                        />
                      </div>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`block w-full pl-8 pr-3 py-2 border ${
                          errors.subject
                            ? "border-red-300 bg-red-50"
                            : "border-gray-200"
                        } rounded-lg focus:outline-none focus:border-green-300 focus:ring-2 focus:ring-green-100 transition-all text-sm`}
                        placeholder="How can we help you?"
                      />
                    </div>
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className={`block w-full px-3 py-2 border ${
                        errors.message
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200"
                      } rounded-lg focus:outline-none focus:border-green-300 focus:ring-2 focus:ring-green-100 transition-all text-sm resize-none`}
                      placeholder="Tell us more about your inquiry..."
                    ></textarea>
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-green-700 transform hover:scale-[1.02] transition-all duration-200 shadow-md disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center text-sm"
                  >
                    {isLoading ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <FontAwesomeIcon
                          icon={faPaperPlane}
                          className="ml-2 text-xs"
                        />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Map & Info */}
            <div className="space-y-6">
              {/* Map Placeholder */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border border-green-100 h-64 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 opacity-10"></div>
                <div className="relative h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className="text-2xl text-green-600"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">
                    Visit Our Headquarters
                  </h3>
                  <p className="text-sm text-gray-500">
                    123 Medical Center Dr, Suite 100
                  </p>
                  <p className="text-sm text-gray-500 mb-3">
                    New York, NY 10001
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-green-600 hover:text-green-700 font-medium flex items-center"
                  >
                    Get Directions
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      className="ml-1 text-xs"
                    />
                  </a>
                </div>
              </div>

              {/* Quick Support Options */}
              <div className="grid grid-cols-3 gap-3">
                {supportOptions.map((option, index) => (
                  <Link
                    key={index}
                    to={option.link}
                    className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all border border-green-100 group"
                  >
                    <div
                      className={`w-8 h-8 mx-auto bg-gradient-to-br ${option.color} rounded-lg flex items-center justify-center text-white text-sm mb-2 group-hover:scale-110 transition-transform`}
                    >
                      <FontAwesomeIcon icon={option.icon} />
                    </div>
                    <h3 className="font-semibold text-gray-800 text-xs mb-1">
                      {option.title}
                    </h3>
                    <p className="text-[10px] text-gray-500 mb-2">
                      {option.desc}
                    </p>
                    <span className="text-xs text-green-600 group-hover:text-green-700 font-medium">
                      {option.button} →
                    </span>
                  </Link>
                ))}
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-xl p-5 shadow-md border border-green-100">
                <h3 className="font-semibold text-gray-800 text-sm mb-3">
                  Connect With Us
                </h3>
                <div className="flex space-x-3">
                  <a
                    href="#"
                    className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faFacebookBrand}
                      className="text-sm"
                    />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white hover:bg-sky-600 transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faTwitterBrand}
                      className="text-sm"
                    />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center text-white hover:bg-blue-800 transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faLinkedinBrand}
                      className="text-sm"
                    />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center text-white hover:bg-pink-700 transition-colors"
                  >
                    <FontAwesomeIcon
                      icon={faInstagramBrand}
                      className="text-sm"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-12 bg-white/80 backdrop-blur-sm border-y border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
              Our <span className="text-green-600">Locations</span>
            </h2>
            <p className="text-sm text-gray-500">
              Visit us at any of our offices
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {offices.map((office, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 shadow-md border border-green-100"
              >
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-2">
                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className="text-green-600 text-sm"
                    />
                  </div>
                  <h3 className="font-semibold text-gray-800">{office.city}</h3>
                </div>
                <p className="text-xs text-gray-500 mb-2">{office.address}</p>
                <p className="text-xs text-gray-500 mb-1">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="mr-1 text-green-500 text-[10px]"
                  />
                  {office.phone}
                </p>
                <p className="text-xs text-gray-500">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="mr-1 text-green-500 text-[10px]"
                  />
                  {office.email}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Response Time Guarantee */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-5 text-white">
            <div className="flex items-center justify-center mb-2">
              <FontAwesomeIcon icon={faClock} className="mr-2" />
              <span className="font-semibold">24-Hour Response Guarantee</span>
            </div>
            <p className="text-xs text-green-50">
              We value your time. All inquiries are answered within 24 hours
              during business days. For urgent matters, please call our support
              line.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
