import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme, isDark } = useTheme();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Section observer
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    };

    const callback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(callback, observerOptions);

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-40 transition-all duration-500 ${
        scrolled ? 'scale-[0.98]' : 'scale-100'
      }`}
    >
      <div className="glass px-6 py-2.5 md:py-3 rounded-full flex justify-between items-center bg-black/40 dark:bg-black/40 light:bg-white/60 backdrop-blur-2xl shadow-[0_15px_35px_-10px_rgba(0,0,0,0.5)] border border-white/5 light:border-black/5 transition-all duration-300">
        
        {/* Logo with Purple -> Blue Gradient */}
        <motion.button
          onClick={() => handleScrollTo('home')}
          className="font-poppins text-base md:text-lg font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent to-secondaryAccent pl-2"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          M.A. RAZA
        </motion.button>

        {/* Desktop Navigation Items */}
        <div className="hidden md:flex items-center space-x-6">
          <ul className="flex space-x-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleScrollTo(item.id)}
                  className={`relative font-poppins text-xs font-semibold tracking-wider uppercase transition-colors duration-300 px-4 py-2 rounded-full ${
                    activeSection === item.id
                      ? 'text-white'
                      : 'text-textSecondary hover:text-white dark:text-textSecondary dark:hover:text-white light:text-lightTextSecondary light:hover:text-lightTextPrimary'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 bg-white/[0.08] dark:bg-white/[0.08] light:bg-black/[0.04] rounded-full border border-white/10 dark:border-white/10 light:border-black/5"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="h-4 w-[1px] bg-white/10 dark:bg-white/10 light:bg-black/10"></div>

          {/* Theme Toggle */}
          <motion.button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-black/5 text-textSecondary hover:text-white dark:text-textSecondary dark:hover:text-white light:text-lightTextSecondary light:hover:text-lightTextPrimary transition-colors duration-300"
            whileTap={{ scale: 0.9 }}
          >
            {isDark ? <FaSun size={14} className="text-primaryAccent" /> : <FaMoon size={14} className="text-secondaryAccent" />}
          </motion.button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center space-x-2 pr-1">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full hover:bg-white/5 text-textSecondary dark:text-textSecondary light:text-lightTextSecondary"
          >
            {isDark ? <FaSun size={13} className="text-primaryAccent" /> : <FaMoon size={13} className="text-secondaryAccent" />}
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2.5 text-textSecondary dark:text-textSecondary light:text-lightTextSecondary hover:text-textPrimary"
          >
            {isOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 mx-2 p-4 glass rounded-3xl bg-black/60 backdrop-blur-2xl border border-white/5 shadow-2xl"
          >
            <ul className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleScrollTo(item.id)}
                    className={`block w-full text-left font-poppins text-xs font-bold tracking-wider uppercase px-4 py-3 rounded-xl transition-all duration-300 ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-primaryAccent/10 to-secondaryAccent/10 text-primaryAccent border border-primaryAccent/20'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
