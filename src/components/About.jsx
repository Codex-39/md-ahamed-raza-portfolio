import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaBriefcase, FaCode } from 'react-icons/fa';

const TIMELINE_EVENTS = [
  {
    year: '2023 - Present',
    title: 'CSE Undergrad',
    subtitle: "Vignan's Institute of Information Technology",
    desc: '3rd Year Computer Science student. Focused on algorithms, DB architectures, and modern web systems.',
    icon: <FaGraduationCap />,
  },
  {
    year: '2025',
    title: 'Full Stack + AI Intern',
    subtitle: 'Thiranex (Virtual)',
    desc: 'Engineered REST endpoints, configured state hooks, and deployed LLM API connections.',
    icon: <FaCalendarAlt />,
  }
];

const About = () => {
  return (
    <section id="about" className="py-28 px-6 md:px-12 bg-secondaryBg text-textPrimary transition-colors duration-300 relative overflow-hidden">
      
      {/* Background glow orb */}
      <div className="absolute right-0 top-1/4 w-[30rem] h-[30rem] rounded-full bg-primaryAccent/5 filter blur-[150px] pointer-events-none"></div>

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
            About <span className="text-primaryAccent">Me</span>
          </motion.h2>
          <div className="w-8 h-[2px] bg-primaryAccent mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Card 1: Biography / Mission (Col Span 7) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 glass p-8 md:p-10 rounded-3xl border border-white/5 bg-white/[0.01] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-2 text-primaryAccent mb-6">
                <FaCode size={14} className="animate-pulse" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider">Mission Statement</span>
              </div>
              <h3 className="font-inter text-xl md:text-2xl font-bold text-white mb-4 tracking-tight">
                Engineering Digital Logic
              </h3>
              <p className="text-textSecondary leading-relaxed text-sm md:text-base font-inter">
                I am passionate about full-stack development, artificial intelligence, problem solving, and building impactful digital products that solve real-world problems. I focus on deploying highly optimized React frontends alongside structured Node.js backends.
              </p>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-white/30 font-mono text-[9px]">
              <span>CORE SPECIALIZATION: SYSTEMS & INTERFACES</span>
              <span>INDEX: 01</span>
            </div>
          </motion.div>

          {/* Card 2: Education Telemetry (Col Span 5) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-5 glass p-8 rounded-3xl border border-white/5 bg-white/[0.01] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-2 text-secondaryAccent mb-6">
                <FaGraduationCap size={16} />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider">Academics</span>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-[9px] font-bold text-white/40 uppercase">Institution</h4>
                  <p className="font-inter text-sm font-bold text-white mt-0.5">
                    Vignan's Institute of Information Technology
                  </p>
                </div>
                
                <div>
                  <h4 className="font-mono text-[9px] font-bold text-white/40 uppercase">Degree program</h4>
                  <p className="font-inter text-sm font-bold text-white mt-0.5">
                    Computer Science Engineering
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[9px] font-bold text-white/40 uppercase">Current year</h4>
                  <p className="font-inter text-sm font-bold text-white mt-0.5">
                    3rd Year CSE Undergrad
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-white/30 font-mono text-[9px]">
              <span>STATUS: IN PROGRESS</span>
              <span>INDEX: 02</span>
            </div>
          </motion.div>

          {/* Card 3: Milestone Timeline (Col Span 12) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-12 glass p-8 md:p-10 rounded-3xl border border-white/5 bg-white/[0.01]"
          >
            <div className="flex items-center space-x-2 text-primaryAccent mb-8">
              <FaBriefcase size={14} />
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider">Timeline Milestones</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative pl-4 border-l border-white/10 md:border-l-0 md:pl-0 md:grid-flow-col md:auto-cols-fr">
              {TIMELINE_EVENTS.map((event, idx) => (
                <div key={idx} className="relative md:pl-8 md:border-l md:border-white/10">
                  {/* Glowing Node marker */}
                  <div className="absolute -left-[25px] md:-left-[9px] top-1 p-1 bg-primaryBg border border-white/20 text-primaryAccent rounded-full text-[10px] z-10 flex items-center justify-center shadow-lg shadow-primaryAccent/10">
                    {event.icon}
                  </div>
                  
                  <div>
                    <span className="font-mono text-[8px] font-bold text-primaryAccent uppercase tracking-widest bg-primaryAccent/5 border border-primaryAccent/20 px-2 py-0.5 rounded">
                      {event.year}
                    </span>
                    <h4 className="font-inter font-bold text-white text-sm mt-3">
                      {event.title}
                    </h4>
                    <p className="text-xs font-semibold text-secondaryAccent tracking-wide mt-0.5">
                      {event.subtitle}
                    </p>
                    <p className="text-xs text-textSecondary leading-relaxed mt-2 font-inter">
                      {event.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
