import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaServer, FaDatabase, FaTools } from 'react-icons/fa';

const SKILLS_CATEGORIES = [
  {
    id: 'languages',
    title: 'Languages',
    icon: <FaCode className="text-primaryAccent" size={16} />,
    skills: ['Java', 'Python', 'JavaScript', 'C']
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: <FaLaptopCode className="text-secondaryAccent" size={16} />,
    skills: ['HTML', 'CSS', 'React.js', 'Tailwind CSS']
  },
  {
    id: 'backend',
    title: 'Backend Systems',
    icon: <FaServer className="text-indigo-400" size={16} />,
    skills: ['Node.js', 'Express.js']
  },
  {
    id: 'database',
    title: 'Databases',
    icon: <FaDatabase className="text-green-400" size={16} />,
    skills: ['MongoDB', 'MySQL']
  },
  {
    id: 'tools',
    title: 'Tools & Utilities',
    icon: <FaTools className="text-purple-400" size={16} />,
    skills: ['GitHub', 'VS Code', 'Postman']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-28 px-6 md:px-12 bg-primaryBg text-textPrimary transition-colors duration-300 relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute left-1/4 top-1/4 w-[35rem] h-[35rem] rounded-full bg-secondaryAccent/5 filter blur-[150px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-inter text-3xl md:text-5xl font-extrabold tracking-tighter text-white"
          >
            Technical <span className="text-secondaryAccent">Skills</span>
          </motion.h2>
          <div className="w-8 h-[2px] bg-secondaryAccent mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Bento Grid layout of modern skill cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="glass p-6 md:p-8 rounded-3xl border border-white/5 bg-white/[0.01] hover:border-primaryAccent/30 hover:bg-white/[0.02] transition-all duration-300 relative group flex flex-col justify-between"
            >
              {/* Card Aura Glow on Hover */}
              <div className="absolute inset-0 bg-primaryAccent/5 opacity-0 group-hover:opacity-100 rounded-3xl filter blur-xl transition-opacity duration-500 pointer-events-none"></div>

              <div>
                {/* Header Icon + Category Title */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 bg-white/[0.03] border border-white/10 rounded-xl flex items-center justify-center">
                    {category.icon}
                  </div>
                  <h3 className="font-inter font-bold text-white text-sm md:text-base">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Pill list */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono font-medium bg-white/[0.03] hover:bg-primaryAccent/10 hover:text-primaryAccent text-textSecondary px-3 py-1.5 rounded-full border border-white/5 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative telemetric indicators */}
              <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-white/20 font-mono text-[8px] tracking-widest uppercase">
                <span>STAGE: COMPILED</span>
                <span>CAT-{index + 1}</span>
              </div>

            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center font-mono text-[9px] text-white/30 uppercase tracking-[0.25em] max-w-md mx-auto">
          System frameworks initialized. Accents matching compile indices.
        </div>
      </div>
    </section>
  );
};

export default Skills;
