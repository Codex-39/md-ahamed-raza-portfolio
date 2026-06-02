import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaLock, FaEnvelope, FaExclamationTriangle, FaArrowLeft } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { login, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  // If already authenticated, redirect to dashboard
  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please fill in all credentials');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');
    
    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setErrorMsg(result.message || 'Invalid email or password');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primaryBg text-textPrimary">
        <div className="animate-spin w-8 h-8 border-4 border-primaryAccent border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-primaryBg dark:bg-primaryBg light:bg-lightPrimaryBg transition-colors duration-300 relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primaryAccent/10 filter blur-[90px]"></div>

      <div className="max-w-md w-full z-10">
        {/* Return Button */}
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center space-x-2 text-xs font-semibold text-textSecondary hover:text-primaryAccent transition-colors duration-300 mb-6 uppercase tracking-wider"
        >
          <FaArrowLeft />
          <span>Back to Portfolio</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass p-8 rounded-3xl border border-white/5 light:border-black/5"
        >
          {/* Logo / Header */}
          <div className="text-center mb-8">
            <h2 className="font-poppins text-2xl font-bold text-textPrimary dark:text-textPrimary light:text-lightTextPrimary">
              Admin <span className="text-primaryAccent">Portal</span>
            </h2>
            <p className="text-xs text-textSecondary dark:text-textSecondary light:text-lightTextSecondary mt-2">
              Sign in to manage projects and read inbox messages.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/30 text-red-500 rounded-xl text-xs flex items-center space-x-2.5">
              <FaExclamationTriangle className="flex-shrink-0" />
              <span className="font-semibold">{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-textSecondary">
                  <FaEnvelope size={14} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white/5 dark:bg-white/5 light:bg-black/5 border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl text-textPrimary dark:text-textPrimary light:text-lightTextPrimary text-sm focus:outline-none focus:border-primaryAccent transition-colors duration-300"
                  placeholder="admin@example.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-textSecondary">
                  <FaLock size={14} />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white/5 dark:bg-white/5 light:bg-black/5 border border-white/10 dark:border-white/10 light:border-black/10 rounded-xl text-textPrimary dark:text-textPrimary light:text-lightTextPrimary text-sm focus:outline-none focus:border-primaryAccent transition-colors duration-300"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Login button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-gradient-to-r from-primaryAccent to-secondaryAccent text-white font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-lg hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:scale-100 transition-all duration-300"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span>Access Dashboard</span>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminLogin;
