import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import { loginUser, parseErrorMessage } from '../api';

const LoginPage = ({ onAuthSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const data = await loginUser({
        username,
        password,
      });
      onAuthSuccess?.(data.user, data.access_token);
      navigate('/');
    } catch (err) {
      setError(parseErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container-custom relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-4">Login</h1>
            <p className="text-gray-300 max-w-xl">Access your ORTHOPLUS account to manage appointments and health records.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gray-50 min-h-screen flex items-center">
        <div className="container-custom max-w-md mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif text-meddical-navy mb-2">Welcome Back</h2>
              <p className="text-gray-600 text-sm">Log in to your ORTHOPLUS account</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Username or Email</label>
                <div className="relative">
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your username or email"
                    className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-meddical-accentBlue focus:border-transparent"
                    required
                  />
                  <Mail className="absolute right-4 top-3.5 text-gray-400" size={20} />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-meddical-accentBlue focus:border-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-meddical-navy text-white font-semibold py-3 rounded-xl hover:bg-meddical-accentBlue transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Logging in...' : 'Log In'}
              </button>
            </form>

            <div className="mt-6 text-center space-y-3">
              <p className="text-gray-600 text-sm">Don't have an account? <Link to="/signup" className="text-meddical-accentBlue font-semibold hover:underline">Create one now</Link></p>
              <Link to="#" className="block text-meddical-accentBlue text-sm font-semibold hover:underline">Forgot password?</Link>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 text-center">
              <p className="text-xs text-gray-500">Online support can be found under <Link to="#" className="text-meddical-accentBlue font-semibold hover:underline">Account help</Link></p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default LoginPage;
