import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { Logo } from '../ui/Logo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="mb-6 lg:mb-0">
            <Logo className="text-white" />
            <p className="mt-4 mb-6 text-sm leading-relaxed">
              Timerame-Fx is a premier trading platform offering professional tools, education, and resources to help you succeed in the financial markets.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-white transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/courses" className="text-sm hover:text-white transition-colors">Courses</Link>
              </li>
              <li>
                <Link to="/brokers" className="text-sm hover:text-white transition-colors">Brokers</Link>
              </li>
              <li>
                <Link to="/lot-size-calculator" className="text-sm hover:text-white transition-colors">Lot Size Calculator</Link>
              </li>
              <li>
                <Link to="/trading-journal" className="text-sm hover:text-white transition-colors">Trading Journal</Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm hover:text-white transition-colors">Blog</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/economic-calendar" className="text-sm hover:text-white transition-colors">Economic Calendar</Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm hover:text-white transition-colors">FAQ</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-sm hover:text-white transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-white transition-colors">Terms of Service</a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-white transition-colors">Risk Disclosure</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Mail size={16} className="mr-2 mt-1 flex-shrink-0" />
                <span className="text-sm">support@timeframe-fx.com</span>
              </li>
              <li className="flex items-start">
                <Phone size={16} className="mr-2 mt-1 flex-shrink-0" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="mb-3 text-sm font-medium text-white">Subscribe to our newsletter</h4>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full rounded-l-md bg-gray-800 px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  type="submit"
                  className="rounded-r-md bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-6">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <p className="text-xs">&copy; {currentYear} Timeframe-Fx. All rights reserved.</p>
            <div className="mt-4 flex space-x-6 md:mt-0">
              <img src="https://assets.tradeelite.com/secure-badge.svg" alt="Secure SSL" className="h-10" />
              <img src="https://assets.tradeelite.com/trusted-badge.svg" alt="Trusted Partner" className="h-10" />
            </div>
          </div>
          <div className="mt-6 text-center text-xs text-gray-500">
            <p>
              Trading involves significant risk. Market data provided for educational purposes only. Not financial advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}