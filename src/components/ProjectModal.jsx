import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  // Prefix path if it's uploaded via backend (starts with /uploads/)
  const getImageUrl = (img) => {
    if (!img) return '/uploads/default-project.jpg';
    if (img.startsWith('/uploads/')) {
      const baseUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000';
      return `${baseUrl}${img}`;
    }
    return img;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 15 }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
          className="relative w-full max-w-4xl glass rounded-3xl border border-white/10 overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row bg-[#050505] max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 bg-black/60 border border-white/10 text-white rounded-full hover:bg-white/10 transition-colors z-20"
          >
            <FaTimes size={12} />
          </button>

          {/* Project Image Section */}
          <div className="md:w-1/2 relative h-52 md:h-auto min-h-[250px] bg-black/20 border-b md:border-b-0 md:border-r border-white/5">
            <img
              src={getImageUrl(project.image)}
              alt={project.title}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = '/uploads/default-project.jpg'; }}
            />
            {/* Gradient mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#050505]"></div>
          </div>

          {/* Project Details Section */}
          <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-between">
            <div>
              {/* Category */}
              <span className="font-mono text-[9px] font-bold text-primaryAccent uppercase tracking-widest bg-primaryAccent/5 border border-primaryAccent/20 px-2 py-0.5 rounded mb-4 inline-block">
                {project.category}
              </span>
              
              <h3 className="font-inter text-2xl md:text-3xl font-extrabold text-white mb-4 tracking-tight">
                {project.title}
              </h3>
              
              <p className="text-textSecondary text-xs md:text-sm leading-relaxed mb-6 font-inter">
                {project.description}
              </p>

              {/* Tech Stack Badges */}
              <div className="mb-6">
                <h4 className="font-inter text-xs font-bold text-white uppercase tracking-wider mb-3">
                  System Architecture:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-mono font-semibold bg-white/[0.03] text-textSecondary px-2.5 py-1 rounded border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links / Action Buttons */}
            <div className="flex items-center space-x-3 mt-8 pt-6 border-t border-white/5">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center space-x-2 py-3 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300"
                >
                  <FaGithub size={14} />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-primaryAccent to-secondaryAccent text-black text-xs font-extrabold uppercase tracking-wider rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg shadow-primaryAccent/10"
                >
                  <FaExternalLinkAlt size={11} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
