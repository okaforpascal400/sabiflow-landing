
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    // If not on homepage, navigate to homepage first
    if (window.location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 gradient-bg-orange rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-bold">SabiFlow</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Premium payment automation service for Nigerian businesses. 
              Automated transaction tracking and custom reports for Paystack, Flutterwave, and Moniepoint.
            </p>
            <div className="flex items-center space-x-2 text-sm">
              <ExternalLink size={16} className="text-primary-500" />
              <a 
                href="https://sabiflow.com.ng" 
                className="text-gray-300 hover:text-primary-500 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                sabiflow.com.ng
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/" 
                  className="text-gray-300 hover:text-primary-500 transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('features')}
                  className="text-gray-300 hover:text-primary-500 transition-colors text-sm text-left"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('pricing')}
                  className="text-gray-300 hover:text-primary-500 transition-colors text-sm text-left"
                >
                  Pricing
                </button>
              </li>
              <li>
                <Link 
                  to="/blog" 
                  className="text-gray-300 hover:text-primary-500 transition-colors text-sm"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-300">Paystack Automation</li>
              <li className="text-gray-300">Flutterwave Reports</li>
              <li className="text-gray-300">Moniepoint Tracking</li>
              <li className="text-gray-300">Custom Dashboards</li>
              <li className="text-gray-300">Google Sheets Integration</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-primary-500 flex-shrink-0" />
                <a 
                  href="mailto:hello@sabiflow.com.ng" 
                  className="text-gray-300 hover:text-primary-500 transition-colors text-sm"
                >
                  hello@sabiflow.com.ng
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-primary-500 flex-shrink-0" />
                <a 
                  href="https://wa.me/2348033878681" 
                  className="text-gray-300 hover:text-primary-500 transition-colors text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +234 803 387 8681
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Lagos, Nigeria
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-gray-400 text-sm">
            © 2024 SabiFlow Automation. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-gray-400 hover:text-primary-500 transition-colors text-sm"
            >
              About Us
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-400 hover:text-primary-500 transition-colors text-sm"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
