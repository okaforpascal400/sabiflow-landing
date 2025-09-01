
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Zap, 
  BarChart3, 
  Clock, 
  Shield, 
  RefreshCw, 
  Bell,
  Database,
  TrendingUp,
  FileText
} from 'lucide-react';

const Features = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const features = [
    {
      icon: Zap,
      title: 'Real-time Transaction Tracking',
      description: 'Monitor all your Paystack, Flutterwave, and Moniepoint transactions in real-time with automated data syncing.',
      color: 'bg-primary-100 text-primary-700'
    },
    {
      icon: BarChart3,
      title: 'Custom Analytics Dashboard',
      description: 'Get detailed insights with customizable dashboards showing revenue trends, customer behavior, and payment patterns.',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      icon: FileText,
      title: 'Automated Reporting',
      description: 'Generate comprehensive daily, weekly, and monthly reports automatically sent to your team and stakeholders.',
      color: 'bg-green-100 text-green-700'
    },
    {
      icon: Database,
      title: 'Google Sheets Integration',
      description: 'Seamlessly sync all transaction data to Google Sheets with custom formatting and real-time updates.',
      color: 'bg-purple-100 text-purple-700'
    },
    {
      icon: Bell,
      title: 'Smart Alerts & Notifications',
      description: 'Receive instant notifications for failed payments, unusual patterns, and important transaction milestones.',
      color: 'bg-orange-100 text-orange-700'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-grade security with encrypted data transmission and compliance with Nigerian data protection laws.',
      color: 'bg-red-100 text-red-700'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="features" className="section-padding bg-white">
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
            Powerful Features for <span className="gradient-text">Payment Automation</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to automate, track, and analyze your payment operations 
            across multiple Nigerian payment platforms.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="card group cursor-pointer"
            >
              <div className={`w-14 h-14 ${feature.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={28} />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 gradient-bg-orange rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Proven Results for Nigerian Businesses
            </h3>
            <p className="text-gray-200">
              Join hundreds of businesses already saving time and money with SabiFlow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Businesses Served' },
              { number: '95%', label: 'Time Saved' },
              { number: '₦2.5B+', label: 'Transactions Processed' },
              { number: '99.9%', label: 'Uptime Guarantee' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1 + (index * 0.1) }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-200">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Integration Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-20 text-center"
        >
          <h4 className="text-lg font-semibold text-gray-700 mb-8">
            Seamlessly integrates with your favorite tools
          </h4>
          
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-gray-600">Paystack</div>
            <div className="text-2xl font-bold text-gray-600">Flutterwave</div>
            <div className="text-2xl font-bold text-gray-600">Moniepoint</div>
            <div className="text-2xl font-bold text-gray-600">Google Sheets</div>
            <div className="text-2xl font-bold text-gray-600">Slack</div>
            <div className="text-2xl font-bold text-gray-600">WhatsApp</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
