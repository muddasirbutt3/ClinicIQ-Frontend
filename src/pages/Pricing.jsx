// Pricing.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStethoscope,
  faTag,
  faCheckCircle,
  faTimesCircle,
  faArrowRight,
  faStar,
  faCrown,
  faRocket,
  faUsers,
  faMicrochip,
  faFilePrescription,
  faCalendarCheck,
  faChartLine,
  faShieldAlt,
  faHeadset,
  faCloud,
  faMobile,
  faInfinity,
  faQuestionCircle,
  faCreditCard,
  faCalendarAlt,
  faGift,
} from "@fortawesome/free-solid-svg-icons";

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [showYearlySavings, setShowYearlySavings] = useState(true);

  // Pricing plans data
  const plans = [
    {
      name: "Free",
      icon: faStar,
      price: {
        monthly: 0,
        yearly: 0,
      },
      description: "Perfect for small clinics just getting started",
      features: [
        { name: "Up to 50 patients", included: true },
        { name: "Basic patient management", included: true },
        { name: "Appointment scheduling", included: true },
        { name: "Digital prescriptions", included: true },
        { name: "Medical history timeline", included: true },
        { name: "Email support", included: true },
        { name: "AI diagnosis assistance", included: false },
        { name: "Advanced analytics", included: false },
        { name: "Predictive analytics", included: false },
        { name: "Priority support", included: false },
      ],
      buttonText: "Get Started",
      buttonLink: "/signup",
      color: "from-gray-500 to-gray-600",
      highlight: false,
    },
    {
      name: "Pro",
      icon: faCrown,
      price: {
        monthly: 49,
        yearly: 39,
      },
      description: "Everything you need for a growing clinic",
      features: [
        { name: "Unlimited patients", included: true },
        { name: "Advanced patient management", included: true },
        { name: "Smart appointment scheduling", included: true },
        { name: "Digital prescriptions with AI", included: true },
        { name: "Complete medical history", included: true },
        { name: "AI diagnosis assistance", included: true },
        { name: "Risk flagging system", included: true },
        { name: "Prescription explanation", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Predictive analytics", included: true },
        { name: "Priority support 24/7", included: true },
        { name: "API access", included: true },
      ],
      buttonText: "Start Free Trial",
      buttonLink: "/signup?plan=pro",
      color: "from-green-500 to-green-600",
      highlight: true,
      popular: true,
    },
    {
      name: "Enterprise",
      icon: faRocket,
      price: {
        monthly: 99,
        yearly: 79,
      },
      description: "For large clinics with advanced needs",
      features: [
        { name: "Unlimited patients", included: true },
        { name: "Advanced patient management", included: true },
        { name: "Custom appointment workflows", included: true },
        { name: "Advanced AI features", included: true },
        { name: "Custom analytics", included: true },
        { name: "Multi-location support", included: true },
        { name: "White-label options", included: true },
        { name: "Custom integrations", included: true },
        { name: "Dedicated account manager", included: true },
        { name: "SLA guarantee", included: true },
        { name: "On-premise deployment", included: false },
        { name: "Priority support 24/7", included: true },
      ],
      buttonText: "Contact Sales",
      buttonLink: "/contact",
      color: "from-purple-500 to-pink-500",
      highlight: false,
    },
  ];

  // Feature comparison data
  const allFeatures = [
    {
      category: "Patient Management",
      features: [
        { name: "Patient records", free: true, pro: true, enterprise: true },
        {
          name: "Medical history timeline",
          free: true,
          pro: true,
          enterprise: true,
        },
        { name: "Document upload", free: true, pro: true, enterprise: true },
        {
          name: "Patient limit",
          free: "50",
          pro: "Unlimited",
          enterprise: "Unlimited",
        },
      ],
    },
    {
      category: "Appointments",
      features: [
        {
          name: "Calendar integration",
          free: true,
          pro: true,
          enterprise: true,
        },
        {
          name: "Automated reminders",
          free: false,
          pro: true,
          enterprise: true,
        },
        {
          name: "Multi-provider scheduling",
          free: false,
          pro: true,
          enterprise: true,
        },
        {
          name: "Custom booking rules",
          free: false,
          pro: false,
          enterprise: true,
        },
      ],
    },
    {
      category: "Prescriptions",
      features: [
        {
          name: "Digital prescriptions",
          free: true,
          pro: true,
          enterprise: true,
        },
        {
          name: "Prescription history",
          free: true,
          pro: true,
          enterprise: true,
        },
        { name: "PDF download", free: true, pro: true, enterprise: true },
        {
          name: "Drug interaction checks",
          free: false,
          pro: true,
          enterprise: true,
        },
      ],
    },
    {
      category: "AI Features",
      features: [
        {
          name: "AI diagnosis assistance",
          free: false,
          pro: true,
          enterprise: true,
        },
        {
          name: "Smart symptom checker",
          free: false,
          pro: true,
          enterprise: true,
        },
        {
          name: "Risk flagging system",
          free: false,
          pro: true,
          enterprise: true,
        },
        {
          name: "Prescription explanations",
          free: false,
          pro: true,
          enterprise: true,
        },
        {
          name: "Predictive analytics",
          free: false,
          pro: true,
          enterprise: true,
        },
      ],
    },
    {
      category: "Analytics",
      features: [
        { name: "Basic reporting", free: true, pro: true, enterprise: true },
        {
          name: "Advanced analytics",
          free: false,
          pro: true,
          enterprise: true,
        },
        { name: "Custom reports", free: false, pro: false, enterprise: true },
        { name: "Revenue tracking", free: false, pro: true, enterprise: true },
      ],
    },
    {
      category: "Support",
      features: [
        { name: "Email support", free: true, pro: true, enterprise: true },
        { name: "Knowledge base", free: true, pro: true, enterprise: true },
        { name: "Priority support", free: false, pro: true, enterprise: true },
        {
          name: "Dedicated account manager",
          free: false,
          pro: false,
          enterprise: true,
        },
        {
          name: "24/7 phone support",
          free: false,
          pro: true,
          enterprise: true,
        },
      ],
    },
  ];

  // FAQ data
  const pricingFAQs = [
    {
      question: "Can I switch plans later?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
    },
    {
      question: "Is there a long-term contract?",
      answer:
        "No, all plans are month-to-month. You can cancel anytime with no hidden fees.",
    },
    {
      question: "Do you offer discounts for non-profits?",
      answer:
        "Yes, we offer special pricing for non-profit organizations. Please contact our sales team for more information.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, including Visa, MasterCard, American Express, and Discover.",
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
              <FontAwesomeIcon icon={faTag} className="mr-2 text-sm" />
              <span className="text-sm font-medium">
                Simple & Transparent Pricing
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-3">
              Choose the Perfect{" "}
              <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                Plan
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              No hidden fees. No surprises. Pick the plan that works best for
              your clinic.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 bg-white p-1 rounded-full shadow-md max-w-xs mx-auto border border-green-100">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  billingCycle === "monthly"
                    ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center ${
                  billingCycle === "yearly"
                    ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Yearly
                <span className="ml-2 text-[10px] bg-yellow-400 text-gray-800 px-1.5 py-0.5 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-xl overflow-hidden border ${
                  plan.highlight
                    ? "border-green-500 scale-105 shadow-2xl"
                    : "border-green-100"
                } transition-all duration-300 hover:shadow-2xl`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 text-xs font-medium rounded-bl-lg">
                    Most Popular
                  </div>
                )}

                {/* Header */}
                <div
                  className={`p-6 bg-gradient-to-br ${plan.color} text-white`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <FontAwesomeIcon icon={plan.icon} className="text-2xl" />
                    <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                      {plan.name}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-white/80 mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-end">
                    <span className="text-3xl font-bold">
                      ${plan.price[billingCycle]}
                    </span>
                    <span className="text-sm text-white/80 ml-1">/month</span>
                  </div>
                  {billingCycle === "yearly" && plan.price.yearly > 0 && (
                    <p className="text-xs text-white/60 mt-1">
                      Billed annually (${plan.price.yearly * 12}/year)
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="p-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm">
                        {feature.included ? (
                          <FontAwesomeIcon
                            icon={faCheckCircle}
                            className="text-green-500 mr-2 mt-0.5 flex-shrink-0"
                          />
                        ) : (
                          <FontAwesomeIcon
                            icon={faTimesCircle}
                            className="text-gray-300 mr-2 mt-0.5 flex-shrink-0"
                          />
                        )}
                        <span
                          className={
                            feature.included ? "text-gray-600" : "text-gray-400"
                          }
                        >
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link
                    to={plan.buttonLink}
                    className={`mt-6 w-full py-3 px-4 rounded-lg font-medium text-center block transition-all ${
                      plan.highlight
                        ? "bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-md hover:shadow-lg transform hover:scale-105"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {plan.buttonText}
                    {plan.highlight && (
                      <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                    )}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Money Back Guarantee */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <div className="flex items-center justify-center mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faGift}
                  className="text-xl text-green-600"
                />
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              30-Day Money Back Guarantee
            </h3>
            <p className="text-sm text-gray-500 max-w-lg mx-auto">
              Try CliniCIQ risk-free. If you're not completely satisfied within
              the first 30 days, we'll refund your payment in full. No questions
              asked.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-12 lg:py-16 bg-white/80 backdrop-blur-sm border-y border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
              Compare <span className="text-green-600">Features</span>
            </h2>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">
              See exactly what's included in each plan
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-green-100">
                  <th className="py-4 px-4 text-left text-gray-600 font-medium">
                    Feature
                  </th>
                  <th className="py-4 px-4 text-center text-gray-600 font-medium">
                    Free
                  </th>
                  <th className="py-4 px-4 text-center text-gray-600 font-medium bg-green-50">
                    Pro
                  </th>
                  <th className="py-4 px-4 text-center text-gray-600 font-medium">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {allFeatures.map((category, idx) => (
                  <React.Fragment key={idx}>
                    <tr className="bg-green-50/50">
                      <td
                        colSpan="4"
                        className="py-3 px-4 font-semibold text-gray-700"
                      >
                        {category.category}
                      </td>
                    </tr>
                    {category.features.map((feature, fidx) => (
                      <tr
                        key={fidx}
                        className="border-b border-green-100 hover:bg-green-50/30"
                      >
                        <td className="py-3 px-4 text-gray-600">
                          {feature.name}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {typeof feature.free === "boolean" ? (
                            feature.free ? (
                              <FontAwesomeIcon
                                icon={faCheckCircle}
                                className="text-green-500"
                              />
                            ) : (
                              <FontAwesomeIcon
                                icon={faTimesCircle}
                                className="text-gray-300"
                              />
                            )
                          ) : (
                            <span className="text-sm text-gray-500">
                              {feature.free}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-center bg-green-50/50">
                          {typeof feature.pro === "boolean" ? (
                            feature.pro ? (
                              <FontAwesomeIcon
                                icon={faCheckCircle}
                                className="text-green-500"
                              />
                            ) : (
                              <FontAwesomeIcon
                                icon={faTimesCircle}
                                className="text-gray-300"
                              />
                            )
                          ) : (
                            <span className="text-sm text-gray-500">
                              {feature.pro}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-center">
                          {typeof feature.enterprise === "boolean" ? (
                            feature.enterprise ? (
                              <FontAwesomeIcon
                                icon={faCheckCircle}
                                className="text-green-500"
                              />
                            ) : (
                              <FontAwesomeIcon
                                icon={faTimesCircle}
                                className="text-gray-300"
                              />
                            )
                          ) : (
                            <span className="text-sm text-gray-500">
                              {feature.enterprise}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 lg:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2">
              Pricing <span className="text-green-600">FAQs</span>
            </h2>
            <p className="text-sm text-gray-500">
              Got questions about pricing? We've got answers.
            </p>
          </div>

          <div className="space-y-4">
            {pricingFAQs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-5 shadow-md border border-green-100"
              >
                <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                  <FontAwesomeIcon
                    icon={faQuestionCircle}
                    className="text-green-500 mr-2 text-sm"
                  />
                  {faq.question}
                </h3>
                <p className="text-sm text-gray-500 ml-6">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="py-12 bg-gradient-to-r from-green-500 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">
            Need a Custom Solution?
          </h2>
          <p className="text-base text-green-50 mb-6 max-w-2xl mx-auto">
            Our Enterprise plan can be customized to meet your clinic's specific
            needs. Get in touch with our sales team for a personalized quote.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/contact"
              className="px-6 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-all shadow-md flex items-center"
            >
              Contact Sales
              <FontAwesomeIcon icon={faArrowRight} className="ml-2 text-sm" />
            </Link>
            <Link
              to="/features"
              className="px-6 py-3 bg-transparent text-white rounded-lg font-semibold hover:bg-white/10 border border-white transition-all"
            >
              View All Features
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-gray-400">
            <span className="flex items-center">
              <FontAwesomeIcon
                icon={faShieldAlt}
                className="mr-1 text-green-500"
              />
              256-bit Encryption
            </span>
            <span>•</span>
            <span className="flex items-center">
              <FontAwesomeIcon icon={faCloud} className="mr-1 text-green-500" />
              99.9% Uptime
            </span>
            <span>•</span>
            <span className="flex items-center">
              <FontAwesomeIcon
                icon={faHeadset}
                className="mr-1 text-green-500"
              />
              24/7 Support
            </span>
            <span>•</span>
            <span className="flex items-center">
              <FontAwesomeIcon
                icon={faMobile}
                className="mr-1 text-green-500"
              />
              Mobile Access
            </span>
            <span>•</span>
            <span className="flex items-center">
              <FontAwesomeIcon
                icon={faInfinity}
                className="mr-1 text-green-500"
              />
              Scalable
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
