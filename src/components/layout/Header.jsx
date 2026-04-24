import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Clock, MapPin, Menu, X, User, ChevronDown } from 'lucide-react';

const Header = ({ currentUser, isAuthReady }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const location = useLocation();
  const profileMenuRef = useRef(null);
  const scrollTickingRef = useRef(false);

  useEffect(() => {
    const SCROLL_ENTER_THRESHOLD = 90;
    const SCROLL_EXIT_THRESHOLD = 30;

    const handleScroll = () => {
      if (scrollTickingRef.current) return;
      scrollTickingRef.current = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;

        setIsScrolled((prev) => {
          if (!prev && currentScrollY >= SCROLL_ENTER_THRESHOLD) return true;
          if (prev && currentScrollY <= SCROLL_EXIT_THRESHOLD) return false;
          return prev;
        });

        scrollTickingRef.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const displayName = currentUser?.username || currentUser?.first_name || 'Profile';

  const handleLogoutClick = () => {
    setIsProfileMenuOpen(false);
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    window.location.assign('/');
  };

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
    <header className={`w-full z-50 transition-all duration-300 ${isScrolled ? 'sticky top-0 shadow-xl backdrop-blur-sm bg-white/95' : 'relative'}`}>
      {/* Top Bar */}
      <div className={`bg-white py-3 border-b border-gray-100 transition-all duration-300 overflow-hidden ${isScrolled ? 'max-h-0 opacity-0' : 'max-h-[80px] opacity-100'} hidden lg:block`}>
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

          <div className="flex items-center gap-3">
            {!isAuthReady ? null : !currentUser ? (
              <>
                <Link 
                  to="/login" 
                  className="hidden sm:inline-block text-white font-semibold px-6 py-2 rounded-full hover:text-meddical-accentBlue transition-colors duration-300 text-sm border border-white/20 hover:border-meddical-accentBlue"
                >
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  className="hidden sm:inline-block bg-meddical-lightBlue text-meddical-navy font-semibold px-6 py-2 rounded-full hover:bg-meddical-accentBlue hover:text-white transition-all duration-300 text-sm"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <div className="relative hidden sm:block" ref={profileMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 px-2 py-1 rounded-full border border-white/25 hover:border-meddical-accentBlue transition-colors"
                  aria-label="Open user menu"
                >
                  <span className="w-9 h-9 rounded-full bg-meddical-accentBlue text-white flex items-center justify-center">
                    <User size={18} />
                  </span>
                  <ChevronDown size={16} className={`transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-3 w-56 rounded-xl bg-white shadow-xl border border-gray-100 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-xs text-gray-500">Signed in as</p>
                      <p className="text-sm font-semibold text-meddical-navy truncate">{displayName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogoutClick}
                      className="w-full text-left px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
            <Link 
              to="/appointment" 
              className="hidden sm:inline-block bg-meddical-navy text-white font-semibold px-6 py-2 rounded-full hover:bg-meddical-accentBlue transition-all duration-300 text-sm border-2 border-meddical-lightBlue"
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
            {!isAuthReady ? null : !currentUser ? (
              <>
                <Link 
                  to="/login" 
                  className="block text-center text-white font-semibold px-6 py-3 rounded-lg mt-2 text-sm border border-white/20 hover:bg-white/5"
                >
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  className="block text-center bg-meddical-lightBlue text-meddical-navy font-semibold px-6 py-3 rounded-lg mt-1 text-sm"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <div className="mt-2 rounded-lg bg-white/5 border border-white/10 px-4 py-3">
                <p className="text-xs text-gray-300">Signed in as</p>
                <p className="text-sm font-semibold text-meddical-lightBlue truncate">{displayName}</p>
                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="mt-3 w-full text-center text-white font-semibold px-6 py-2 rounded-lg text-sm border border-red-400/60 hover:bg-red-500/20 transition-colors"
                >
                  Logout
                </button>
              </div>
            )}
            <Link 
              to="/appointment" 
              className="block text-center sm:hidden bg-meddical-lightBlue text-meddical-navy font-semibold px-6 py-3 rounded-lg mt-1 text-sm"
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
