import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaPaperPlane, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import API from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success'|'error', text: '' }

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const triggerConfetti = () => {
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Confetti using orange and green portfolio accents
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#FF6B00', '#10B981'] });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#FF6B00', '#10B981'] });
    }, 250);
  };

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const response = await API.post('/contacts', formData);
      if (response.data.success) {
        showToast('success', 'Your message has been received! Thank you.');
        setFormData({ name: '', email: '', message: '' });
        triggerConfetti();
      }
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || 'Something went wrong. Please check your network connection.';
      showToast('error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-28 px-6 md:px-12 bg-secondaryBg text-textPrimary transition-colors duration-300 relative overflow-hidden">
      
      {/* Glow Backdrops */}
      <div className="absolute left-0 top-1/3 w-80 h-80 rounded-full bg-primaryAccent/5 filter blur-[100px] pointer-events-none"></div>
      <div className="absolute right-0 bottom-1/3 w-80 h-80 rounded-full bg-secondaryAccent/5 filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-inter text-3xl md:text-5xl font-extrabold tracking-tighter text-white"
          >
            Get In <span className="text-secondaryAccent">Touch</span>
          </motion.h2>
          <div className="w-8 h-[2px] bg-secondaryAccent mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-8 md:p-10 rounded-3xl border border-white/5 bg-white/[0.01] flex-grow"
            >
              <h3 className="font-inter text-lg font-bold text-white mb-3">
                Let's discuss a project!
              </h3>
              <p className="text-textSecondary text-sm leading-relaxed mb-10 font-inter">
                I am interested in internships, software collaborations, or full-stack software development projects. Drop a message!
              </p>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-primaryAccent/5 border border-primaryAccent/20 text-primaryAccent rounded-2xl flex-shrink-0">
                    <FaEnvelope size={16} />
                  </div>
                  <div>
                    <h4 className="font-mono text-[9px] font-bold text-white/40 uppercase tracking-widest">Email Address</h4>
                    <a
                      href="mailto:ahamedraza0039@gmail.com"
                      className="text-sm font-bold text-white hover:text-primaryAccent transition-colors duration-300 font-inter"
                    >
                      ahamedraza0039@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center space-x-4">
                  <div className="p-4 bg-secondaryAccent/5 border border-secondaryAccent/20 text-secondaryAccent rounded-2xl flex-shrink-0">
                    <FaPhone size={16} />
                  </div>
                  <div>
                    <h4 className="font-mono text-[9px] font-bold text-white/40 uppercase tracking-widest">Phone Number</h4>
                    <a
                      href="tel:+919490962789"
                      className="text-sm font-bold text-white hover:text-secondaryAccent transition-colors duration-300 font-inter"
                    >
                      +91 9490962789
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Social Connect panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass p-6 rounded-2xl border border-white/5 bg-white/[0.01] flex items-center justify-around"
            >
              <a
                href="https://github.com/codex-39"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-textSecondary hover:text-primaryAccent transition-colors duration-300"
              >
                <FaGithub size={18} />
                <span className="font-inter text-xs font-semibold">codex-39</span>
              </a>
              <div className="w-[1px] h-6 bg-white/10"></div>
              <a
                href="https://www.linkedin.com/in/md-ahamed-raza-a3597b25b/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-textSecondary hover:text-secondaryAccent transition-colors duration-300"
              >
                <FaLinkedin size={18} />
                <span className="font-inter text-xs font-semibold text-center">Md Ahamed Raza</span>
              </a>
            </motion.div>
          </div>

          {/* Contact Form Panel */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass p-8 md:p-10 rounded-3xl border border-white/5 bg-white/[0.01] h-full flex flex-col justify-center"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 font-mono">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white/[0.02] border ${
                      errors.name ? 'border-red-500' : 'border-white/10 focus:border-secondaryAccent'
                    } rounded-xl text-white text-sm focus:outline-none transition-colors duration-300`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1.5 font-mono">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 font-mono">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white/[0.02] border ${
                      errors.email ? 'border-red-500' : 'border-white/10 focus:border-secondaryAccent'
                    } rounded-xl text-white text-sm focus:outline-none transition-colors duration-300`}
                    placeholder="johndoe@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1.5 font-mono">{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2 font-mono">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white/[0.02] border ${
                      errors.message ? 'border-red-500' : 'border-white/10 focus:border-secondaryAccent'
                    } rounded-xl text-white text-sm focus:outline-none transition-colors duration-300 resize-none`}
                    placeholder="Tell me about your project or opportunity..."
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1.5 font-mono">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-primaryAccent to-secondaryAccent text-black font-extrabold uppercase tracking-wider text-xs rounded-xl flex items-center justify-center space-x-2 shadow-lg hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:scale-100 transition-all duration-300"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <FaPaperPlane size={11} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Floating Alert Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className={`fixed bottom-6 right-6 z-50 flex items-center space-x-3 px-6 py-4 rounded-2xl shadow-xl backdrop-blur-md border ${
              toast.type === 'success'
                ? 'bg-secondaryAccent/10 border-secondaryAccent text-white'
                : 'bg-red-500/10 border-red-500 text-white'
            }`}
          >
            {toast.type === 'success' ? (
              <FaCheckCircle className="text-secondaryAccent flex-shrink-0" size={16} />
            ) : (
              <FaExclamationCircle className="text-red-500 flex-shrink-0" size={16} />
            )}
            <span className="font-inter text-xs font-semibold tracking-wide">
              {toast.text}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
