import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Clock, MapPin, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className={`w-full z-50 transition-all duration-300 ${isScrolled ? 'fixed top-0 left-0 shadow-lg' : 'relative'}`}>
      {/* Top Bar */}
      <div className={`bg-white py-3 border-b border-gray-100 transition-all duration-300 ${isScrolled ? 'hidden' : 'hidden lg:block'}`}>
        <div className="container-custom flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl font-serif text-meddical-navy font-bold tracking-wider">
              ORTHO<span className="text-meddical-accentBlue">PLUS</span>
            </span>
          </Link>
          
          <div className="flex gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-meddical-offWhite flex items-center justify-center">
                <Phone className="text-meddical-accentBlue" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Emergency</p>
                <p className="text-meddical-navy font-semibold text-sm">(237) 681-812-255</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-meddical-offWhite flex items-center justify-center">
                <Clock className="text-meddical-accentBlue" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Work Hour</p>
                <p className="text-meddical-navy font-semibold text-sm">09:00 - 20:00 Everyday</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-meddical-offWhite flex items-center justify-center">
                <MapPin className="text-meddical-accentBlue" size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Location</p>
                <p className="text-meddical-navy font-semibold text-sm">0123 Some Place</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-meddical-navy text-white">
        <div className="container-custom flex justify-between items-center h-16">
          {/* Mobile Logo */}
          <div className={`${isScrolled ? 'block' : 'lg:hidden'}`}>
            <Link to="/" className="text-2xl font-serif font-bold tracking-wider text-white">
              ORTHO<span className="text-meddical-accentBlue">PLUS</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <ul className="hidden lg:flex space-x-8 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`relative py-2 transition-colors duration-300 ${
                    isActive(link.path) 
                      ? 'text-meddical-accentBlue' 
                      : 'text-white hover:text-meddical-accentBlue'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-meddical-accentBlue rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <Link 
              to="/appointment" 
              className="hidden sm:inline-block bg-meddical-lightBlue text-meddical-navy font-semibold px-6 py-2 rounded-full hover:bg-meddical-accentBlue hover:text-white transition-all duration-300 text-sm"
            >
              Book Appointment
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden text-white p-1"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? 'max-h-96 border-t border-white/10' : 'max-h-0'
        }`}>
          <div className="container-custom py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-3 px-4 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-meddical-accentBlue/20 text-meddical-accentBlue'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/appointment" 
              className="block sm:hidden text-center bg-meddical-lightBlue text-meddical-navy font-semibold px-6 py-3 rounded-lg mt-2 text-sm"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
