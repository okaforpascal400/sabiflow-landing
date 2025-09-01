
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const packages = [
    {
      name: 'Basic Automation Setup',
      description: 'Connect Paystack to Google Sheets for daily transaction reports',
      price: '₦250,000 – ₦450,000',
      popular: false,
      features: [
        'Paystack integration',
        'Google Sheets automation',
        'Daily transaction reports',
        'Basic data formatting',
        'Email support',
        '30-day setup period',
        'Basic training session'
      ]
    },
    {
      name: 'Advanced Reporting & Alerts',
      description: 'Includes custom report formatting, email/Slack alerts, and data validation',
      price: '₦450,000 – ₦800,000',
      popular: true,
      features: [
        'Multiple payment gateway integration',
        'Custom report formatting',
        'Automated email & Slack alerts',
        'Data validation & cleansing',
        'Weekly performance reports',
        'Priority email support',
        '45-day setup period',
        'Advanced analytics dashboard',
        '3 months of adjustments'
      ]
    },
    {
      name: 'Full Integration & Support',
      description: 'End-to-end automation with dashboard setup, multi-channel data sources, and ongoing support',
      price: '₦800,000 – ₦1,200,000',
      popular: false,
      features: [
        'Complete multi-platform integration',
        'Custom analytics dashboard',
        'Multi-channel data sources',
        'Real-time monitoring & alerts',
        'Custom KPI tracking',
        'Dedicated support manager',
        '60-day setup period',
        'Ongoing maintenance & updates',
        '6 months of free adjustments',
        'Monthly strategy calls'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="pricing" className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Choose Your <span className="gradient-text">Automation Package</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional payment automation services tailored to your business needs. 
            All packages include setup, training, and support.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className={`relative card ${pkg.popular ? 'ring-2 ring-primary-500 transform scale-105' : ''}`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="gradient-bg-orange text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {pkg.name}
                </h3>
                <p className="text-gray-600 mb-6">
                  {pkg.description}
                </p>
                <div className="text-3xl font-bold gradient-text mb-2">
                  {pkg.price}
                </div>
                <p className="text-sm text-gray-500">One-time setup fee</p>
              </div>

              <div className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start space-x-3">
                    <Check size={20} className="text-primary-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={scrollToContact}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center ${
                  pkg.popular
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                Get Started
                <ArrowRight size={16} className="ml-2" />
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="card bg-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Not sure which package is right for you?
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Every business is unique. We'll analyze your current payment processes and 
              recommend the best automation solution for your specific needs. Get a free 
              consultation to understand how much time and money you can save.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">15 min</div>
                <div className="text-gray-600">Free consultation call</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">24-48h</div>
                <div className="text-gray-600">Custom proposal delivery</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">100%</div>
                <div className="text-gray-600">Money-back guarantee</div>
              </div>
            </div>

            <button
              onClick={scrollToContact}
              className="btn-primary"
            >
              Schedule Free Consultation
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
