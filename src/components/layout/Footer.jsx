import React from 'react';
import { Link } from 'react-router-dom';
import { Send, Phone, MapPin, Mail, Globe, MessageCircle, Share2, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-meddical-navy text-white pt-20 pb-8 relative">
      {/* Scroll to top button */}
      <button 
        onClick={scrollToTop}
        className="absolute -top-6 right-8 w-12 h-12 bg-meddical-accentBlue rounded-full flex items-center justify-center shadow-lg hover:bg-meddical-lightBlue hover:text-meddical-navy transition-all duration-300 text-white"
        aria-label="Scroll to top"
        id="scroll-to-top"
      >
        <ArrowUp size={20} />
      </button>

      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Brand */}
          <div>
            <Link to="/">
              <h2 className="text-3xl font-serif font-bold tracking-wider mb-6 text-white">
                ORTHO<span className="text-meddical-accentBlue">PLUS</span>
              </h2>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Leading the way in orthopedic excellence. Specialized bone & joint care with compassion and cutting-edge technology.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-meddical-accentBlue transition-colors" aria-label="Share">
                <Share2 size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-meddical-accentBlue transition-colors" aria-label="Message">
                <MessageCircle size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-meddical-accentBlue transition-colors" aria-label="Website">
                <Globe size={16} />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-lg font-serif mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Our Doctors', path: '/doctors' },
                { name: 'Book Appointment', path: '/appointment' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-gray-300 hover:text-meddical-accentBlue transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-meddical-accentBlue group-hover:scale-125 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Us */}
          <div>
            <h3 className="text-lg font-serif mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mt-0.5 shrink-0">
                  <Phone className="text-meddical-accentBlue" size={14} />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Call: (237) 681-812-255</p>
                  <p className="text-sm text-gray-300">Emergency: (237) 666-331-894</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mt-0.5 shrink-0">
                  <Mail className="text-meddical-accentBlue" size={14} />
                </div>
                <p className="text-sm text-gray-300">contact@orthoplus.com</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mt-0.5 shrink-0">
                  <MapPin className="text-meddical-accentBlue" size={14} />
                </div>
                <p className="text-sm text-gray-300">0123 Some Place, Some Country</p>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h3 className="text-lg font-serif mb-6 text-white">Newsletter</h3>
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              Subscribe to stay updated with the latest in orthopedic care and health tips.
            </p>
            <div className="bg-white rounded-lg flex overflow-hidden p-1">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-3 py-2.5 text-meddical-navy outline-none text-sm bg-transparent"
                id="newsletter-email"
              />
              <button 
                className="bg-meddical-accentBlue w-12 shrink-0 flex items-center justify-center rounded-md text-white hover:bg-meddical-navy transition-colors"
                aria-label="Subscribe"
                id="newsletter-submit"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} OrthoPlus. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
