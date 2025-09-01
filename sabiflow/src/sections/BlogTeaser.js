
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

const BlogTeaser = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const blogPosts = [
    {
      slug: 'paystack-automation-guide',
      title: 'Complete Guide to Paystack Transaction Automation',
      excerpt: 'Learn how to automate your Paystack transactions with Google Sheets integration.',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'Automation'
    },
    {
      slug: 'flutterwave-reporting-best-practices',
      title: 'Flutterwave Reporting: Best Practices for Nigerian Businesses',
      excerpt: 'Discover the best practices for setting up comprehensive Flutterwave reporting systems.',
      date: '2024-01-10',
      readTime: '6 min read',
      category: 'Reporting'
    },
    {
      slug: 'moniepoint-integration-tutorial',
      title: 'Moniepoint Integration: Step-by-Step Tutorial',
      excerpt: 'Complete tutorial on integrating Moniepoint with your existing systems.',
      date: '2024-01-05',
      readTime: '10 min read',
      category: 'Integration'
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="section-padding bg-white">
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
            Latest <span className="gradient-text">Insights</span> & Tutorials
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest payment automation strategies, integration guides, 
            and best practices for Nigerian businesses.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="card group cursor-pointer"
            >
              <Link to={`/blog/${post.slug}`}>
                {/* Post Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/5"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Post Meta */}
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Post Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center text-primary-700 font-medium group-hover:text-primary-800">
                  Read More
                  <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {/* CTA to Blog */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <Link to="/blog" className="btn-primary inline-flex items-center">
            View All Articles
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogTeaser;
