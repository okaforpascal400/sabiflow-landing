
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Zap, Shield } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const features = [
    { icon: Zap, text: 'Automated Tracking' },
    { icon: BarChart3, text: 'Custom Reports' },
    { icon: Shield, text: 'Secure Integration' }
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden gradient-bg-navy">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500 rounded-full blur-3xl translate-x-48 translate-y-48"></div>
      </div>

      <div className="container-custom section-padding relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <span className="bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                Premium Payment Automation
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold leading-tight mb-6"
            >
              Automate Your <span className="text-primary-400">Payment</span> Operations
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-200 mb-8 leading-relaxed"
            >
              Streamline transaction tracking and generate custom reports for Paystack, 
              Flutterwave, and Moniepoint. Save 15+ hours weekly with automated workflows.
            </motion.p>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                  <feature.icon size={18} className="text-primary-400" />
                  <span className="text-sm font-medium">{feature.text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                Get Started Today
                <ArrowRight size={20} className="ml-2" />
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/30 font-semibold px-8 py-4 rounded-lg transition-all duration-300"
              >
                View Pricing
              </button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-12 pt-8 border-t border-white/20"
            >
              <p className="text-gray-300 text-sm mb-4">Trusted by 500+ Nigerian businesses</p>
              <div className="flex items-center space-x-8 opacity-60">
                <div className="text-lg font-bold">Paystack</div>
                <div className="text-lg font-bold">Flutterwave</div>
                <div className="text-lg font-bold">Moniepoint</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Dashboard Mockup */}
              <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="text-xs text-gray-500">SabiFlow Dashboard</div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-gray-800">Today's Revenue</h3>
                    <span className="text-2xl font-bold text-green-600">₦2,450,000</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-primary-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-600">Paystack</div>
                      <div className="font-bold text-primary-700">₦980,000</div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-600">Flutterwave</div>
                      <div className="font-bold text-blue-700">₦870,000</div>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="text-xs text-gray-600">Moniepoint</div>
                      <div className="font-bold text-green-700">₦600,000</div>
                    </div>
                  </div>
                  
                  <div className="h-20 bg-gradient-to-r from-primary-100 to-primary-200 rounded-lg flex items-end justify-around p-2">
                    <div className="bg-primary-600 rounded w-4" style={{height: '60%'}}></div>
                    <div className="bg-primary-600 rounded w-4" style={{height: '80%'}}></div>
                    <div className="bg-primary-600 rounded w-4" style={{height: '45%'}}></div>
                    <div className="bg-primary-600 rounded w-4" style={{height: '90%'}}></div>
                    <div className="bg-primary-600 rounded w-4" style={{height: '70%'}}></div>
                  </div>
                </div>
              </div>

              {/* Floating Stats Cards */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-4 text-center"
              >
                <div className="text-2xl font-bold text-green-600">95%</div>
                <div className="text-xs text-gray-600">Automation</div>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 text-center"
              >
                <div className="text-2xl font-bold text-primary-600">15h</div>
                <div className="text-xs text-gray-600">Saved/Week</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
