import React, { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/ui/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import DoctorsPage from './pages/DoctorsPage';
import AppointmentPage from './pages/AppointmentPage';
import ContactPage from './pages/ContactPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import { getCurrentUser } from './api';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const syncAuthFromStorage = async () => {
      const token = localStorage.getItem('access_token');
      const storedUser = localStorage.getItem('user');

      if (!token) {
        setCurrentUser(null);
        setIsAuthReady(true);
        return;
      }

      if (storedUser) {
        try {
          setCurrentUser(JSON.parse(storedUser));
        } catch {
          localStorage.removeItem('user');
        }
      }

      try {
        const user = await getCurrentUser(token);
        setCurrentUser(user);
        localStorage.setItem('user', JSON.stringify(user));
      } catch {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        setCurrentUser(null);
      } finally {
        setIsAuthReady(true);
      }
    };

    const handleStorageChange = (event) => {
      if (event.key !== 'access_token' && event.key !== 'user') return;
      syncAuthFromStorage();
    };

    syncAuthFromStorage();
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const handleAuthSuccess = (user, token) => {
    localStorage.setItem('access_token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setCurrentUser(user);
    setIsAuthReady(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    setCurrentUser(null);
    setIsAuthReady(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header currentUser={currentUser} onLogout={handleLogout} isAuthReady={isAuthReady} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/article/:index" element={<ArticleDetailPage />} />
          <Route path="/login" element={<LoginPage onAuthSuccess={handleAuthSuccess} />} />
          <Route path="/signup" element={<SignupPage onAuthSuccess={handleAuthSuccess} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
