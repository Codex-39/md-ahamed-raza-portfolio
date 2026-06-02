import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaArrowRight, FaCode, FaServer, FaDatabase, FaMicrochip } from 'react-icons/fa';
import API from '../services/api';

const ROLES = [
  'Problem Solver',
  'Full Stack Developer',
  'AI Developer',
  'MERN Stack Engineer',
  'Backend Developer',
  'React Developer',
  'Java Programmer',
  'Tech Enthusiast'
];

const Hero = ({ onContactClick }) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);
  const [visitorCount, setVisitorCount] = useState({ totalViews: 0, uniqueVisitors: 0 });
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });

  // Mouse reactive coordinates
  useEffect(() => {
    const handleMouseMove = (e) => {
      const section = document.getElementById('home');
      if (section) {
        const rect = section.getBoundingClientRect();
        setMouseCoords({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Typewriter effect logic
  useEffect(() => {
    let timer;
    const fullText = ROLES[currentRoleIndex];

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(80);

        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(40);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  // Record visit on mount and fetch total count
  useEffect(() => {
    const recordAndFetchViews = async () => {
      try {
        const response = await API.post('/stats/visit');
        if (response.data.success) {
          setVisitorCount({
            totalViews: response.data.totalViews,
            uniqueVisitors: response.data.uniqueVisitors,
          });
        }
      } catch (err) {
        console.error('Failed to log visitor view count', err);
      }
    };
    recordAndFetchViews();
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 px-6 md:px-12 bg-primaryBg text-textPrimary transition-colors duration-300">
      
      {/* Background Dotted Grid */}
      <div className="absolute inset-0 dots-grid z-0"></div>

      {/* Floating Blurred Ambient Purple-Blue Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[35rem] h-[35rem] rounded-full bg-primaryAccent/5 filter blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[35rem] h-[35rem] rounded-full bg-secondaryAccent/5 filter blur-[150px] pointer-events-none"></div>

      {/* Mouse Reactive Lighting Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-50 z-0 transition-opacity duration-500 hidden md:block"
        style={{
          background: `radial-gradient(550px circle at ${mouseCoords.x}px ${mouseCoords.y}px, rgba(139, 92, 246, 0.06), transparent 85%)`
        }}
      />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10">
        
        {/* Left Column: Heading and details */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primaryAccent/10 to-secondaryAccent/10 border border-primaryAccent/20 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase self-center lg:self-start mb-6 text-primaryAccent"
          >
            <FaCode className="animate-pulse" />
            <span>Full Stack Developer + AI Engineer</span>
          </motion.div>

          {/* Large Title with Gradient */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-inter text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-white leading-[1.05] mb-6"
          >
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent via-white to-secondaryAccent">
              Md Ahamed Raza
            </span>
          </motion.h1>

          {/* Typewriter Rotating text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-mono text-base md:text-lg font-semibold tracking-tight text-textSecondary mb-8 h-8 flex items-center justify-center lg:justify-start"
          >
            <span className="mr-2 text-textSecondary/50 font-medium">I am a</span>
            <span className="text-primaryAccent bg-primaryAccent/5 border border-primaryAccent/10 px-3 py-1 rounded-md">
              {currentText}
            </span>
            <span className="animate-pulse text-primaryAccent ml-0.5 font-extrabold">|</span>
          </motion.div>

          {/* SaaS Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base md:text-lg max-w-xl text-textSecondary leading-relaxed mb-10 self-center lg:self-start font-inter"
          >
            Building modern web applications, AI-powered products, and scalable digital experiences focused on performance, usability, and real-world impact.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10"
          >
            <button
              onClick={onContactClick}
              className="px-8 py-3.5 bg-gradient-to-r from-primaryAccent to-secondaryAccent text-white font-bold rounded-full hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-primaryAccent/20 hover:shadow-primaryAccent/30"
            >
              <span>Get In Touch</span>
              <FaArrowRight size={12} />
            </button>
            <a
              href="/resume.pdf"
              download
              className="px-8 py-3.5 glass hover:bg-white/[0.08] text-white font-semibold rounded-full transition-all duration-300 flex items-center space-x-2 border border-white/10"
            >
              <FaDownload size={12} className="text-secondaryAccent" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start space-x-3"
          >
            <a
              href="https://github.com/codex-39"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/[0.02] hover:bg-white/[0.08] rounded-full border border-white/5 text-textSecondary hover:text-white hover:scale-105 transition-all duration-300"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/md-ahamed-raza-a3597b25b/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/[0.02] hover:bg-white/[0.08] rounded-full border border-white/5 text-textSecondary hover:text-white hover:scale-105 transition-all duration-300"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="mailto:ahamedraza0039@gmail.com"
              className="p-3 bg-white/[0.02] hover:bg-white/[0.08] rounded-full border border-white/5 text-textSecondary hover:text-white hover:scale-105 transition-all duration-300"
            >
              <FaEnvelope size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Option B Modern Glass Dashboard Visual */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, y: [0, -10, 0] }}
            transition={{ duration: 0.8, ease: 'easeOut', y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
            className="w-full max-w-md glass p-6 md:p-8 rounded-3xl border border-white/10 bg-black/40 shadow-2xl relative space-y-6"
            style={{
              boxShadow: '0 25px 50px -12px rgba(139, 92, 246, 0.1)',
            }}
          >
            {/* Ambient glows behind dashboard */}
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-primaryAccent/10 filter blur-xl pointer-events-none"></div>
            
            {/* Dashboard Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs font-bold text-white tracking-wider">TELEMETRY SYSTEM</span>
              <span className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-secondaryAccent animate-ping"></span>
                <span className="font-mono text-[9px] font-bold text-secondaryAccent uppercase">ONLINE</span>
              </span>
            </div>

            {/* Grid of Core Integrations */}
            <div className="grid grid-cols-2 gap-4">
              {/* React */}
              <div className="glass p-4 rounded-2xl border border-white/5 bg-white/[0.01] flex items-center space-x-3">
                <FaCode className="text-secondaryAccent" size={20} />
                <div>
                  <h4 className="font-mono text-[9px] font-bold text-white/40 uppercase">Frontend</h4>
                  <p className="font-inter text-xs font-bold text-white">React.js</p>
                </div>
              </div>
              
              {/* Node.js */}
              <div className="glass p-4 rounded-2xl border border-white/5 bg-white/[0.01] flex items-center space-x-3">
                <FaServer className="text-primaryAccent" size={20} />
                <div>
                  <h4 className="font-mono text-[9px] font-bold text-white/40 uppercase">Backend</h4>
                  <p className="font-inter text-xs font-bold text-white">Node.js</p>
                </div>
              </div>

              {/* Express */}
              <div className="glass p-4 rounded-2xl border border-white/5 bg-white/[0.01] flex items-center space-x-3">
                <FaCode className="text-indigo-400" size={20} />
                <div>
                  <h4 className="font-mono text-[9px] font-bold text-white/40 uppercase">Server</h4>
                  <p className="font-inter text-xs font-bold text-white">Express</p>
                </div>
              </div>

              {/* MongoDB */}
              <div className="glass p-4 rounded-2xl border border-white/5 bg-white/[0.01] flex items-center space-x-3">
                <FaDatabase className="text-green-400" size={20} />
                <div>
                  <h4 className="font-mono text-[9px] font-bold text-white/40 uppercase">Database</h4>
                  <p className="font-inter text-xs font-bold text-white">MongoDB</p>
                </div>
              </div>
            </div>

            {/* Dashboard AI telemetry details */}
            <div className="glass p-5 rounded-2xl border border-white/5 bg-white/[0.01] space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-white/80">
                <FaMicrochip className="text-primaryAccent" />
                <span>INTELLIGENT AGENTS STATUS</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono text-white/60">
                  <span>AI Projects compiled</span>
                  <span className="font-bold text-white">3 Deployed</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-white/60">
                  <span>GitHub Checkins (Commits)</span>
                  <span className="font-bold text-white">500+</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-white/60">
                  <span>Interactive Visualizers</span>
                  <span className="font-bold text-white">1 Live</span>
                </div>
              </div>
            </div>

            {/* Metrics Footer */}
            <div className="flex justify-between items-center text-[9px] font-mono text-white/30 pt-2 border-t border-white/5">
              <span>REFRESH ROUTINE: OK</span>
              <span>ENGINE v1.4.0</span>
            </div>

          </motion.div>
        </div>
      </div>

      {/* Telemetry Stats Dock */}
      <div className="absolute bottom-8 left-0 right-0 z-10 px-6 max-w-7xl mx-auto hidden md:block">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-4 gap-6 bg-white/[0.01] backdrop-blur-2xl border border-white/5 p-6 rounded-2xl"
        >
          {/* Projects */}
          <div className="flex flex-col items-center justify-center text-center">
            <h3 className="font-poppins text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent to-secondaryAccent">7+</h3>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Completed Products</p>
          </div>
          {/* Stack */}
          <div className="flex flex-col items-center justify-center text-center border-l border-white/5">
            <h3 className="font-poppins text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent to-secondaryAccent">15+</h3>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">Core Tech Integration</p>
          </div>
          {/* Commits */}
          <div className="flex flex-col items-center justify-center text-center border-l border-white/5">
            <h3 className="font-poppins text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent to-secondaryAccent">500+</h3>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">GitHub Checkins</p>
          </div>
          {/* Views */}
          <div className="flex flex-col items-center justify-center text-center border-l border-white/5">
            <h3 className="font-poppins text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent to-secondaryAccent">
              {visitorCount.totalViews || 24}
            </h3>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">
              Engine Views ({visitorCount.uniqueVisitors || 3} Unique)
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
