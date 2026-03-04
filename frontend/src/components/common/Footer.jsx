import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Footer Component
 * Displays company information, quick links, and social media
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-primary-600 text-white px-2 py-1 rounded-md font-bold text-sm">JP</div>
              <span className="font-bold text-xl text-white">Job Portal</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Connecting talented professionals with great opportunities. Find your dream job or the perfect candidate today.
            </p>
            <div className="pt-2">
              <p className="text-sm font-medium text-white">Contact Us</p>
              <p className="text-sm text-slate-400 mt-1">info@jobportal.com</p>
              <p className="text-sm text-slate-400">+1 (555) 123-4567</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors duration-200 block transform hover:translate-x-1">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-slate-400 hover:text-white transition-colors duration-200 block transform hover:translate-x-1">
                  Create Account
                </Link>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 block transform hover:translate-x-1">
                  Post a Job
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 block transform hover:translate-x-1">
                  Career Advice
                </a>
              </li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h4 className="text-white font-semibold mb-6">For Employers</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 block transform hover:translate-x-1">
                  Employer Signup
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 block transform hover:translate-x-1">
                  Pricing Plans
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 block transform hover:translate-x-1">
                  Contact Sales
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200 block transform hover:translate-x-1">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-white font-semibold mb-6">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-slate-800 text-slate-400 hover:bg-primary-600 hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="Facebook"
              >
                <span className="font-bold">F</span>
              </a>
              <a
                href="#"
                className="bg-slate-800 text-slate-400 hover:bg-sky-500 hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="Twitter"
              >
                <span className="font-bold">T</span>
              </a>
              <a
                href="#"
                className="bg-slate-800 text-slate-400 hover:bg-blue-700 hover:text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn"
              >
                <span className="font-bold">in</span>
              </a>
            </div>
            <div className="mt-8">
              <p className="text-xs text-slate-500 mb-2">Subscribe to our newsletter</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Email address"
                  className="bg-slate-800 text-white text-sm px-4 py-2 rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary-500 w-full border border-slate-700"
                />
                <button className="bg-primary-600 hover:bg-primary-700 px-3 py-2 rounded-r-md transition-colors">
                  <span className="sr-only">Subscribe</span>
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="text-center md:text-left text-slate-500">
              <p>&copy; {currentYear} Job Portal. All rights reserved.</p>
            </div>
            <div className="text-center md:text-right space-x-6">
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
