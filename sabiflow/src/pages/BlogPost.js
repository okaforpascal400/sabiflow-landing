
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Share2, Copy, User } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams();

  // Blog post data - in a real app, this would come from an API or CMS
  const blogPosts = {
    'paystack-automation-guide': {
      title: 'Complete Guide to Paystack Transaction Automation',
      content: `
        <p class="lead">Payment automation has become essential for Nigerian businesses looking to streamline their operations and gain better insights into their transactions. This comprehensive guide will walk you through setting up automated Paystack transaction tracking with Google Sheets integration.</p>

        <h2>Why Automate Your Paystack Transactions?</h2>
        <p>Manual transaction tracking is time-consuming and error-prone. With automation, you can:</p>
        <ul>
          <li>Reduce manual data entry by 95%</li>
          <li>Get real-time transaction updates</li>
          <li>Generate automatic reports for stakeholders</li>
          <li>Identify payment patterns and trends</li>
          <li>Improve cash flow management</li>
        </ul>

        <h2>Setting Up Your Automation Pipeline</h2>
        <p>The process involves three main components:</p>

        <h3>1. Paystack Webhook Configuration</h3>
        <p>First, you'll need to set up webhooks in your Paystack dashboard to capture transaction events in real-time. Navigate to Settings > Webhooks and add your endpoint URL.</p>
        
        <div class="bg-gray-100 p-4 rounded-lg my-6">
          <h4 class="font-semibold mb-2">Key Webhook Events:</h4>
          <ul class="text-sm">
            <li>• charge.success - Successful payments</li>
            <li>• transfer.success - Successful transfers</li>
            <li>• transfer.failed - Failed transfers</li>
            <li>• subscription.create - New subscriptions</li>
          </ul>
        </div>

        <h3>2. Google Sheets Integration</h3>
        <p>Using Google Apps Script, we'll create a function that receives webhook data and populates your Google Sheet with transaction details.</p>

        <h3>3. Data Processing and Formatting</h3>
        <p>Your automated system will clean and format the data, ensuring consistency across all entries and making it easy to analyze.</p>

        <h2>Advanced Features</h2>
        <p>Once your basic automation is in place, you can add advanced features:</p>
        <ul>
          <li><strong>Customer Segmentation:</strong> Automatically categorize customers based on transaction patterns</li>
          <li><strong>Revenue Forecasting:</strong> Use historical data to predict future revenue</li>
          <li><strong>Alert Systems:</strong> Get notified of unusual transaction patterns</li>
          <li><strong>Multi-currency Support:</strong> Handle transactions in different currencies</li>
        </ul>

        <h2>Common Challenges and Solutions</h2>
        <p>During implementation, you might encounter several challenges:</p>

        <h3>Rate Limiting</h3>
        <p>Paystack has rate limits on API calls. Implement proper queuing and retry mechanisms to handle high-volume periods.</p>

        <h3>Data Consistency</h3>
        <p>Ensure your automation handles duplicate webhooks and maintains data integrity across all systems.</p>

        <h3>Error Handling</h3>
        <p>Build robust error handling to manage network failures, API timeouts, and data validation issues.</p>

        <h2>Best Practices</h2>
        <ul>
          <li>Always validate webhook signatures for security</li>
          <li>Implement proper logging for debugging</li>
          <li>Regular backup of your automation scripts</li>
          <li>Monitor system performance and optimize as needed</li>
          <li>Keep your integration updated with Paystack API changes</li>
        </ul>

        <h2>ROI Analysis</h2>
        <p>Most businesses see significant returns from payment automation:</p>
        <ul>
          <li><strong>Time Savings:</strong> 10-15 hours per week in manual data entry</li>
          <li><strong>Accuracy:</strong> 99.5% reduction in data entry errors</li>
          <li><strong>Decision Speed:</strong> Real-time insights enable faster business decisions</li>
          <li><strong>Scalability:</strong> Automation grows with your business without additional overhead</li>
        </ul>

        <p>Ready to get started with Paystack automation? <a href="#contact" class="text-primary-700 hover:text-primary-800 font-semibold">Contact our team</a> for a custom implementation that fits your business needs.</p>
      `,
      excerpt: 'Learn how to automate your Paystack transactions with Google Sheets integration for real-time reporting and analytics.',
      date: '2024-01-15',
      readTime: '8 min read',
      category: 'Automation',
      author: 'Pascal Okafor'
    },
    'flutterwave-reporting-best-practices': {
      title: 'Flutterwave Reporting: Best Practices for Nigerian Businesses',
      content: `
        <p class="lead">Effective reporting is crucial for making data-driven decisions in your payment operations. This guide covers best practices for setting up comprehensive Flutterwave reporting systems that provide actionable insights.</p>

        <h2>Understanding Flutterwave Data Structure</h2>
        <p>Before diving into reporting, it's essential to understand the data structure Flutterwave provides:</p>
        <ul>
          <li><strong>Transaction Data:</strong> Core payment information including amounts, currencies, and status</li>
          <li><strong>Customer Data:</strong> User information and payment preferences</li>
          <li><strong>Merchant Data:</strong> Business-specific metrics and performance indicators</li>
          <li><strong>Settlement Data:</strong> Information about fund transfers and payouts</li>
        </ul>

        <h2>Essential Reports Every Business Needs</h2>
        
        <h3>1. Daily Transaction Summary</h3>
        <p>Track daily performance with key metrics:</p>
        <ul>
          <li>Total transaction volume</li>
          <li>Number of successful transactions</li>
          <li>Average transaction value</li>
          <li>Failed transaction rate</li>
          <li>Top payment methods</li>
        </ul>

        <h3>2. Revenue Analytics</h3>
        <p>Monitor your revenue trends and patterns:</p>
        <ul>
          <li>Monthly recurring revenue (MRR)</li>
          <li>Revenue by customer segment</li>
          <li>Geographic revenue distribution</li>
          <li>Revenue by product/service category</li>
        </ul>

        <h3>3. Customer Behavior Analysis</h3>
        <p>Understand your customers better:</p>
        <ul>
          <li>First-time vs. repeat customers</li>
          <li>Customer lifetime value (CLV)</li>
          <li>Payment method preferences</li>
          <li>Transaction frequency patterns</li>
        </ul>

        <h2>Advanced Reporting Techniques</h2>
        
        <h3>Cohort Analysis</h3>
        <p>Track customer behavior over time to identify trends and improve retention strategies.</p>

        <h3>Churn Prediction</h3>
        <p>Use transaction patterns to identify customers at risk of churning and take proactive measures.</p>

        <h3>Fraud Detection Reports</h3>
        <p>Monitor suspicious transaction patterns and implement automated fraud prevention measures.</p>

        <h2>Automation and Alerts</h2>
        <p>Set up automated reporting and alerts for:</p>
        <ul>
          <li>Daily performance summaries</li>
          <li>Unusual transaction patterns</li>
          <li>Failed payment spikes</li>
          <li>Revenue milestones</li>
          <li>Settlement delays</li>
        </ul>

        <h2>Data Visualization Best Practices</h2>
        <p>Make your reports more actionable with effective visualization:</p>
        <ul>
          <li>Use consistent color schemes and formatting</li>
          <li>Choose appropriate chart types for different data</li>
          <li>Include trend lines for time-series data</li>
          <li>Add interactive filters for detailed analysis</li>
          <li>Provide executive summary dashboards</li>
        </ul>

        <h2>Integration with Business Intelligence Tools</h2>
        <p>Connect Flutterwave data with popular BI tools:</p>
        <ul>
          <li><strong>Google Data Studio:</strong> Free and powerful visualization</li>
          <li><strong>Power BI:</strong> Advanced analytics and reporting</li>
          <li><strong>Tableau:</strong> Professional data visualization</li>
          <li><strong>Custom Dashboards:</strong> Tailored to your specific needs</li>
        </ul>

        <h2>Compliance and Security</h2>
        <p>Ensure your reporting system meets compliance requirements:</p>
        <ul>
          <li>Data encryption at rest and in transit</li>
          <li>Access controls and audit trails</li>
          <li>Regular security assessments</li>
          <li>GDPR and local data protection compliance</li>
        </ul>

        <p>Need help implementing these reporting best practices? <a href="#contact" class="text-primary-700 hover:text-primary-800 font-semibold">Get in touch</a> for a customized reporting solution.</p>
      `,
      excerpt: 'Discover the best practices for setting up comprehensive Flutterwave reporting systems that scale with your business.',
      date: '2024-01-10',
      readTime: '6 min read',
      category: 'Reporting',
      author: 'Pascal Okafor'
    },
    'moniepoint-integration-tutorial': {
      title: 'Moniepoint Integration: Step-by-Step Tutorial',
      content: `
        <p class="lead">Moniepoint has become increasingly popular among Nigerian businesses for its reliable payment processing and competitive rates. This comprehensive tutorial will guide you through integrating Moniepoint with your existing systems for seamless payment tracking.</p>

        <h2>Getting Started with Moniepoint API</h2>
        <p>Before you begin the integration process, ensure you have:</p>
        <ul>
          <li>Active Moniepoint merchant account</li>
          <li>API credentials (API key and secret)</li>
          <li>Development environment set up</li>
          <li>SSL certificate for secure connections</li>
        </ul>

        <h2>Step 1: Authentication Setup</h2>
        <p>Moniepoint uses OAuth 2.0 for authentication. Here's how to set it up:</p>
        
        <div class="bg-gray-100 p-4 rounded-lg my-6">
          <h4 class="font-semibold mb-2">Authentication Endpoint:</h4>
          <code class="text-sm">POST https://api.moniepoint.com/v1/auth/login</code>
        </div>

        <p>Send your credentials to receive an access token that will be used for all subsequent API calls.</p>

        <h2>Step 2: Payment Initiation</h2>
        <p>To initiate a payment, you'll need to:</p>
        <ol>
          <li>Collect customer payment details</li>
          <li>Validate the information</li>
          <li>Send payment request to Moniepoint API</li>
          <li>Handle the response appropriately</li>
        </ol>

        <h3>Payment Request Structure</h3>
        <p>A typical payment request includes:</p>
        <ul>
          <li><strong>Amount:</strong> Transaction amount in kobo</li>
          <li><strong>Currency:</strong> NGN for Nigerian Naira</li>
          <li><strong>Reference:</strong> Unique transaction reference</li>
          <li><strong>Customer Details:</strong> Name, email, and phone number</li>
          <li><strong>Callback URL:</strong> Endpoint for payment notifications</li>
        </ul>

        <h2>Step 3: Webhook Implementation</h2>
        <p>Webhooks are crucial for real-time payment updates. Implement webhook handlers for:</p>
        <ul>
          <li>Payment successful</li>
          <li>Payment failed</li>
          <li>Payment pending</li>
          <li>Refund processed</li>
        </ul>

        <h3>Webhook Security</h3>
        <p>Always verify webhook signatures to ensure the requests are from Moniepoint:</p>
        <ul>
          <li>Validate the signature using your webhook secret</li>
          <li>Check the timestamp to prevent replay attacks</li>
          <li>Log all webhook events for auditing</li>
        </ul>

        <h2>Step 4: Transaction Verification</h2>
        <p>For additional security, always verify transactions server-side:</p>
        <ol>
          <li>Receive payment notification from frontend</li>
          <li>Call Moniepoint verification endpoint</li>
          <li>Compare response with your records</li>
          <li>Update transaction status accordingly</li>
        </ol>

        <h2>Step 5: Data Synchronization</h2>
        <p>Keep your systems synchronized with Moniepoint data:</p>
        <ul>
          <li>Regular transaction reconciliation</li>
          <li>Automated settlement tracking</li>
          <li>Customer payment history updates</li>
          <li>Failed transaction retry mechanisms</li>
        </ul>

        <h2>Advanced Integration Features</h2>
        
        <h3>Bulk Payment Processing</h3>
        <p>For businesses with high transaction volumes, implement bulk payment processing to improve efficiency.</p>

        <h3>Subscription Management</h3>
        <p>Handle recurring payments with Moniepoint's subscription features for SaaS and membership businesses.</p>

        <h3>Multi-currency Support</h3>
        <p>If your business operates internationally, configure multi-currency payment processing.</p>

        <h2>Error Handling and Retry Logic</h2>
        <p>Implement robust error handling:</p>
        <ul>
          <li>Network timeouts and connection issues</li>
          <li>API rate limiting</li>
          <li>Invalid request parameters</li>
          <li>Insufficient funds scenarios</li>
          <li>Duplicate transaction attempts</li>
        </ul>

        <h2>Testing and Quality Assurance</h2>
        <p>Thoroughly test your integration:</p>
        <ul>
          <li>Use Moniepoint's sandbox environment</li>
          <li>Test all payment scenarios (success, failure, pending)</li>
          <li>Verify webhook handling</li>
          <li>Test error conditions and edge cases</li>
          <li>Performance testing under load</li>
        </ul>

        <h2>Going Live Checklist</h2>
        <p>Before switching to production:</p>
        <ul>
          <li>✓ All tests passed in sandbox</li>
          <li>✓ Webhook endpoints secured with HTTPS</li>
          <li>✓ Error handling implemented</li>
          <li>✓ Logging and monitoring in place</li>
          <li>✓ Customer support procedures defined</li>
          <li>✓ Backup and recovery plans ready</li>
        </ul>

        <h2>Ongoing Maintenance</h2>
        <p>Keep your integration running smoothly:</p>
        <ul>
          <li>Monitor API performance and uptime</li>
          <li>Regular security audits</li>
          <li>API version updates</li>
          <li>Performance optimization</li>
          <li>Customer feedback incorporation</li>
        </ul>

        <p>Ready to implement Moniepoint integration for your business? <a href="#contact" class="text-primary-700 hover:text-primary-800 font-semibold">Contact us</a> for professional integration services and ongoing support.</p>
      `,
      excerpt: 'Complete tutorial on integrating Moniepoint with your existing systems for seamless payment tracking.',
      date: '2024-01-05',
      readTime: '10 min read',
      category: 'Integration',
      author: 'Pascal Okafor'
    }
  };

  const post = blogPosts[slug];

  if (!post) {
    return (
      <div className="pt-24 pb-16">
        <div className="container-custom section-padding text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog" className="btn-primary">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback - copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast notification here
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="pt-24 pb-16"
    >
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Link
              to="/blog"
              className="inline-flex items-center text-primary-700 hover:text-primary-800 transition-colors"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Blog
            </Link>
          </motion.div>

          {/* Article Header */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-12"
          >
            <div className="mb-6">
              <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-between text-gray-600 mb-8">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <div className="flex items-center space-x-2">
                  <User size={16} />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar size={16} />
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={16} />
                  <span>{post.readTime}</span>
                </div>
              </div>
              
              <button
                onClick={handleShare}
                className="flex items-center space-x-2 text-primary-700 hover:text-primary-800 transition-colors"
              >
                <Share2 size={16} />
                <span>Share</span>
              </button>
            </div>
          </motion.header>

          {/* Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 gradient-bg-orange rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">S</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">SabiFlow Blog</h3>
                  <p className="text-gray-600">{post.category} Guide</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Article Content */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="prose prose-lg prose-primary max-w-none mb-12"
          >
            <div
              dangerouslySetInnerHTML={{ __html: post.content }}
              className="article-content"
            />
          </motion.article>

          {/* Author Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card bg-gradient-to-br from-gray-50 to-primary-50 mb-12"
          >
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                <img
                  src="/images/pascal-okafor.jpg"
                  alt="Pascal Okafor"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Pascal Okafor</h3>
                <p className="text-gray-600 mb-4">
                  Founder of SabiFlow Automation. Expert in payment automation and integration solutions 
                  for Nigerian businesses. Helping companies streamline their payment operations since 2020.
                </p>
                <div className="flex items-center space-x-4">
                  <a
                    href="mailto:hello@sabiflow.com.ng"
                    className="text-primary-700 hover:text-primary-800 transition-colors text-sm"
                  >
                    hello@sabiflow.com.ng
                  </a>
                  <a
                    href="https://wa.me/2348033878681"
                    className="text-primary-700 hover:text-primary-800 transition-colors text-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center card gradient-bg-navy text-white"
          >
            <h3 className="text-2xl font-bold mb-4">
              Ready to Automate Your Payment Processes?
            </h3>
            <p className="text-gray-200 mb-6">
              Get a custom automation solution tailored to your business needs.
            </p>
            <Link to="/#contact" className="btn-primary bg-white text-primary-700 hover:bg-gray-100">
              Get Started Today
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Custom styles for article content */}
      <style jsx>{`
        .article-content h2 {
          font-size: 1.875rem;
          font-weight: 700;
          color: #1f2937;
          margin: 2rem 0 1rem 0;
          line-height: 1.2;
        }
        
        .article-content h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: #374151;
          margin: 1.5rem 0 0.75rem 0;
        }
        
        .article-content h4 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #4b5563;
          margin: 1rem 0 0.5rem 0;
        }
        
        .article-content p {
          margin: 1rem 0;
          line-height: 1.7;
          color: #4b5563;
        }
        
        .article-content .lead {
          font-size: 1.125rem;
          font-weight: 400;
          color: #6b7280;
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        
        .article-content ul, .article-content ol {
          margin: 1rem 0;
          padding-left: 1.5rem;
        }
        
        .article-content li {
          margin: 0.5rem 0;
          color: #4b5563;
          line-height: 1.6;
        }
        
        .article-content code {
          background-color: #f3f4f6;
          padding: 0.25rem 0.5rem;
          border-radius: 0.25rem;
          font-size: 0.875rem;
          color: #1f2937;
        }
        
        .article-content a {
          color: #ff5722;
          text-decoration: underline;
        }
        
        .article-content a:hover {
          color: #e64a19;
        }
      `}</style>
    </motion.div>
  );
};

export default BlogPost;
