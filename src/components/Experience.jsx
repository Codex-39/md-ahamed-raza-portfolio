import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaCheckCircle, FaLaptopCode } from 'react-icons/fa';

const INTERNSHIPS = [
  {
    company: 'Thiranex (Virtual)',
    role: 'Full Stack + AI Development Intern',
    duration: 'Jan 2025 - April 2025',
    responsibilities: [
      'Developed and maintained interactive client frontend screens using React.js and Tailwind CSS, improving core web vitals.',
      'Implemented robust Node.js and Express REST API systems integrated with MongoDB Atlas and MySQL databases.',
      'Engineered backend middleware components to handle user authentication, payload validation, and system audit logs.',
      'Collaborated on creating LLM API integration wrappers (Gemini API) to power intelligent search and text summarization widgets.',
      'Conducted manual and automated API route testing protocols using Postman collections to ensure robust integration layers.'
    ],
    skillsLearned: [
      'Full Stack Architecture',
      'REST API Design',
      'LLM API Integrations',
      'Database Modeling',
      'State Management (React)',
      'Git Workflow Control'
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Tailwind CSS', 'Framer Motion', 'Postman', 'Git']
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-28 px-6 md:px-12 bg-primaryBg text-textPrimary transition-colors duration-300 relative overflow-hidden">
      
      {/* Background light gradient */}
      <div className="absolute left-0 bottom-0 w-96 h-96 rounded-full bg-secondaryAccent/5 filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-inter text-3xl md:text-5xl font-extrabold tracking-tighter text-white"
          >
            Work <span className="text-primaryAccent">Experience</span>
          </motion.h2>
          <div className="w-8 h-[2px] bg-primaryAccent mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline block */}
        <div className="space-y-12">
          {INTERNSHIPS.map((intern, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glowing-card glass p-8 md:p-12 rounded-3xl border border-white/5 bg-white/[0.01] relative group"
            >
              {/* Decorative top-right brand badge */}
              <div className="absolute top-8 right-8 p-3.5 bg-primaryAccent/5 border border-primaryAccent/20 text-primaryAccent rounded-2xl hidden sm:flex items-center justify-center">
                <FaBriefcase size={18} />
              </div>

              {/* Title & Dates */}
              <div className="mb-8">
                <span className="inline-flex items-center space-x-1.5 text-[9px] font-mono font-bold text-primaryAccent bg-primaryAccent/5 border border-primaryAccent/20 px-3 py-1 rounded-md mb-4 uppercase tracking-wider">
                  <FaCalendarAlt size={9} />
                  <span>{intern.duration}</span>
                </span>
                
                <h3 className="font-inter text-xl md:text-2xl font-bold text-white tracking-tight">
                  {intern.role}
                </h3>
                <p className="text-xs font-semibold text-secondaryAccent uppercase tracking-widest mt-1">
                  {intern.company}
                </p>
              </div>

              {/* Responsibilities list */}
              <div className="mb-10 space-y-4">
                <h4 className="font-inter text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center space-x-2">
                  <FaLaptopCode className="text-secondaryAccent" />
                  <span>Key Responsibilities & Deliverables:</span>
                </h4>
                
                <ul className="space-y-3">
                  {intern.responsibilities.map((resp, rid) => (
                    <li key={rid} className="flex items-start space-x-3 text-xs md:text-sm text-textSecondary leading-relaxed font-inter">
                      <FaCheckCircle size={12} className="text-secondaryAccent mt-1 flex-shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Grid of details for Skills & Tech */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/5">
                {/* Skills Learned */}
                <div>
                  <h4 className="font-inter text-[10px] font-bold text-white uppercase tracking-wider mb-4">
                    Core Skills Mastered
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {intern.skillsLearned.map((skill) => (
                      <span
                        key={skill}
                        className="text-[9px] font-mono bg-white/[0.02] text-textSecondary px-2.5 py-1 rounded border border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech Badges */}
                <div>
                  <h4 className="font-inter text-[10px] font-bold text-white uppercase tracking-wider mb-4">
                    Tools & Technologies
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {intern.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-mono bg-white/[0.02] text-textSecondary px-2.5 py-1 rounded border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
