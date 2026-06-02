import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const handleScrollTo = (id) => {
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
    }
  };

  return (
    <footer className="bg-black border-t border-white/5 py-16 px-6 md:px-12 text-textSecondary transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
        
        {/* Brand Copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <button
            onClick={() => handleScrollTo('home')}
            className="font-poppins text-base font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent to-secondaryAccent mb-2"
          >
            M.A. RAZA
          </button>
          <p className="text-[10px] font-mono tracking-wider text-white/30 uppercase">
            &copy; {new Date().getFullYear()} Md Ahamed Raza. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <ul className="flex flex-wrap items-center justify-center gap-6">
          {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((id) => (
            <li key={id}>
              <button
                onClick={() => handleScrollTo(id)}
                className="text-[10px] font-mono font-bold uppercase tracking-widest hover:text-white transition-colors duration-300"
              >
                {id}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Badges / Tech */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-3">
          <div className="flex items-center space-x-3">
            <a
              href="https://github.com/codex-39"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/[0.02] border border-white/5 text-textSecondary hover:text-white rounded-full hover:scale-105 transition-all duration-300"
            >
              <FaGithub size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/md-ahamed-raza-a3597b25b/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/[0.02] border border-white/5 text-textSecondary hover:text-white rounded-full hover:scale-105 transition-all duration-300"
            >
              <FaLinkedin size={14} />
            </a>
            <a
              href="mailto:ahamedraza0039@gmail.com"
              className="p-2 bg-white/[0.02] border border-white/5 text-textSecondary hover:text-white rounded-full hover:scale-105 transition-all duration-300"
            >
              <FaEnvelope size={14} />
            </a>
          </div>
          <p className="text-[9px] flex items-center space-x-1.5 font-mono text-white/30">
            <span>Engineered with</span>
            <FaHeart size={8} className="text-primaryAccent animate-pulse" />
            <span>using React + Tailwind</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
