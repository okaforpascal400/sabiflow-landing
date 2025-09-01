
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Users, TrendingUp, Clock } from 'lucide-react';

const About = () => {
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

  const achievements = [
    {
      icon: Users,
      number: '500+',
      label: 'Businesses Automated',
      description: 'From startups to enterprises across Nigeria'
    },
    {
      icon: TrendingUp,
      number: '₦2.5B+',
      label: 'Transactions Processed',
      description: 'Seamlessly tracked and reported'
    },
    {
      icon: Clock,
      number: '7,500+',
      label: 'Hours Saved',
      description: 'Weekly across all our clients'
    },
    {
      icon: Award,
      number: '99.9%',
      label: 'Uptime Guarantee',
      description: 'Reliable automation you can trust'
    }
  ];

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            ref={ref}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Meet <span className="gradient-text">Pascal Okafor</span>
            </h2>
            <h3 className="text-xl text-gray-700 font-semibold mb-6">
              Founder & Lead Automation Specialist
            </h3>
            
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                With over 8 years of experience in fintech and payment systems, Pascal has helped 
                hundreds of Nigerian businesses streamline their payment operations. His expertise 
                spans across all major Nigerian payment gateways and automation technologies.
              </p>
              
              <p>
                "I started SabiFlow after seeing how much time businesses were wasting on manual 
                transaction tracking. Our mission is to give entrepreneurs back their most valuable 
                resource - time - so they can focus on growing their business."
              </p>
              
              <p>
                Pascal holds certifications in payment system integration and has worked with 
                leading fintech companies across West Africa. He's passionate about making 
                advanced automation accessible to businesses of all sizes.
              </p>
            </div>

            <div className="mt-8">
              <button
                onClick={scrollToContact}
                className="btn-primary"
              >
                Schedule a Consultation
              </button>
            </div>
          </motion.div>

          {/* Image and Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Founder Image */}
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/pascal-okafor.jpg"
                  alt="Pascal Okafor - Founder of SabiFlow"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold gradient-text">8+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Achievements Grid */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + (index * 0.1) }}
                  className="card text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-700 rounded-lg mb-3">
                    <achievement.icon size={24} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {achievement.number}
                  </div>
                  <div className="text-sm font-semibold text-gray-700 mb-1">
                    {achievement.label}
                  </div>
                  <div className="text-xs text-gray-500">
                    {achievement.description}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20"
        >
          <div className="card gradient-bg-navy text-white text-center max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Our Mission
            </h3>
            <p className="text-xl text-gray-200 leading-relaxed">
              To empower Nigerian businesses with world-class payment automation solutions, 
              helping them save time, reduce errors, and make data-driven decisions that 
              drive growth and success.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
