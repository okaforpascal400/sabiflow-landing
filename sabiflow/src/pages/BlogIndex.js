
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Clock } from 'lucide-react';

const BlogIndex = () => {
  const blogPosts = [
    {
      slug: 'paystack-automation-guide',
      title: 'Complete Guide to Paystack Transaction Automation',
      excerpt: 'Learn how to automate your Paystack transactions with Google Sheets integration for real-time reporting and analytics.',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'Automation',
      image: '/api/placeholder/600/300'
    },
    {
      slug: 'flutterwave-reporting-best-practices',
      title: 'Flutterwave Reporting: Best Practices for Nigerian Businesses',
      excerpt: 'Discover the best practices for setting up comprehensive Flutterwave reporting systems that scale with your business.',
      date: '2024-01-10',
      readTime: '6 min read',
      category: 'Reporting',
      image: '/api/placeholder/600/300'
    },
    {
      slug: 'moniepoint-integration-tutorial',
      title: 'Moniepoint Integration: Step-by-Step Tutorial',
      excerpt: 'Complete tutorial on integrating Moniepoint with your existing systems for seamless payment tracking.',
      date: '2024-01-05',
      readTime: '10 min read',
      category: 'Integration',
      image: '/api/placeholder/600/300'
    },
    {
      slug: 'payment-automation-roi',
      title: 'ROI of Payment Automation: Nigerian Business Case Studies',
      excerpt: 'Real case studies showing how Nigerian businesses achieved 300%+ ROI with payment automation.',
      date: '2024-01-01',
      readTime: '7 min read',
      category: 'Case Study',
      image: '/api/placeholder/600/300'
    },
    {
      slug: 'multi-gateway-reporting-dashboard',
      title: 'Building Multi-Gateway Reporting Dashboards',
      excerpt: 'How to create unified dashboards that combine data from Paystack, Flutterwave, and Moniepoint.',
      date: '2023-12-28',
      readTime: '9 min read',
      category: 'Dashboard',
      image: '/api/placeholder/600/300'
    },
    {
      slug: 'ai-powered-transaction-insights',
      title: 'AI-Powered Transaction Insights for Nigerian E-commerce',
      excerpt: 'Leverage AI to gain deeper insights into your transaction patterns and customer behavior.',
      date: '2023-12-25',
      readTime: '5 min read',
      category: 'AI',
      image: '/api/placeholder/600/300'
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container-custom section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Payment Automation <span className="gradient-text">Insights</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expert insights on payment automation, integration guides, and best practices 
            for Nigerian businesses using Paystack, Flutterwave, and Moniepoint.
          </p>
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <Link to={`/blog/${blogPosts[0].slug}`} className="group block">
            <div className="card hover:scale-105 transition-transform duration-300 p-0 overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 relative">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-700 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar size={16} />
                    <span>{new Date(blogPosts[0].date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={16} />
                    <span>{blogPosts[0].readTime}</span>
                  </div>
                  <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-xs font-medium">
                    {blogPosts[0].category}
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-primary-700 transition-colors">
                  {blogPosts[0].title}
                </h2>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center text-primary-700 font-semibold group-hover:text-primary-800">
                  Read Full Article
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogPosts.slice(1).map((post, index) => (
            <motion.article
              key={post.slug}
              variants={cardVariants}
              className="group"
            >
              <Link to={`/blog/${post.slug}`} className="block">
                <div className="card hover:scale-105 transition-transform duration-300 p-0 overflow-hidden h-full">
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative">
                    <div className="absolute inset-0 bg-black/5"></div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 flex-grow leading-relaxed">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center text-primary-700 font-medium group-hover:text-primary-800 pt-2">
                      Read More
                      <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {/* Load More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <button className="btn-secondary">
            Load More Articles
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogIndex;
