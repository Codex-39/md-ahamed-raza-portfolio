import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaEye, FaExternalLinkAlt } from 'react-icons/fa';
import API from '../services/api';
import ProjectModal from './ProjectModal';

// Static fallback list of projects
const STATIC_PROJECTS = [
  {
    _id: 'static-1',
    title: 'Nicolas',
    description: 'An AI-powered adaptive learning and exam integrity platform designed for students. It utilizes machine learning to monitor student focus, identify knowledge gaps, and dynamically adjust course content to help students relearn key topics in real-time.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Flask', 'OpenCV'],
    githubLink: 'https://github.com/codex-39/Nicolas',
    liveLink: 'https://nicolas-relearn.vercel.app',
    image: '/uploads/nicolas.jpg',
    category: 'AI & Machine Learning',
  },
  {
    _id: 'static-2',
    title: 'Dry Run AI',
    description: 'An interactive coding dry run visualizer. It helps beginners understand how complex blocks of code execute step-by-step, mapping out variable assignments, memory changes, and stack execution paths using generative AI parsing.',
    techStack: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express.js', 'Gemini API'],
    githubLink: 'https://github.com/codex-39/dry-run-ai',
    liveLink: 'https://dryrunai.vercel.app',
    image: '/uploads/dry_run_ai.jpg',
    category: 'AI & Machine Learning',
  },
  {
    _id: 'static-3',
    title: 'Vanmithra',
    description: 'An environmental sustainability and awareness platform built to mobilize communities. Includes carbon footprint calculators, interactive recycling quests, and localized ecological blogs to foster real-world sustainability action.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Framer Motion'],
    githubLink: 'https://github.com/codex-39/vanmithra',
    liveLink: 'https://vanmithra.vercel.app',
    image: '/uploads/vanmithra.jpg',
    category: 'Full Stack',
  },
  {
    _id: 'static-4',
    title: 'AgriConnect',
    description: 'A digitized agriculture support system connecting local farmers directly with crop advisors, regional markets, and weather forecasting toolkits to reduce supply chain leakage and improve yield security.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS', 'Postman'],
    githubLink: 'https://github.com/codex-39/agriconnect',
    liveLink: 'https://agriconnect-farmers.vercel.app',
    image: '/uploads/agriconnect.jpg',
    category: 'Full Stack',
  },
  {
    _id: 'static-5',
    title: 'Traffic Rules System',
    description: 'An automated violation monitoring and traffic awareness application. Built with image recognition to scan license plates, flag speed/signal violations, and compile analytical dashboard statistics for traffic administrators.',
    techStack: ['Java', 'Swing', 'MySQL', 'OpenCV', 'VS Code'],
    githubLink: 'https://github.com/codex-39/traffic-system',
    liveLink: '',
    image: '/uploads/traffic_rules_system.jpg',
    category: 'Full Stack',
  },
  {
    _id: 'static-6',
    title: 'Todo App',
    description: 'A modern, responsive task management board featuring drag-and-drop workflow status tags, customized priority checklists, JWT-based user session authentication, and seamless MongoDB Atlas storage synchronization.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    githubLink: 'https://github.com/codex-39/todo-app',
    liveLink: 'https://todo-mern-raza.vercel.app',
    image: '/uploads/todo_app.jpg',
    category: 'Full Stack',
  },
  {
    _id: 'static-7',
    title: 'Tic Tac Toe',
    description: 'An interactive, animated Tic-Tac-Toe browser game. Includes challenging AI opponent gameplay models, elegant win-path glowing animations, customizable game sizes, and full local score tracking metrics.',
    techStack: ['React.js', 'Framer Motion', 'Tailwind CSS', 'JavaScript'],
    githubLink: 'https://github.com/codex-39/tic-tac-toe',
    liveLink: 'https://tictactoe-raza.vercel.app',
    image: '/uploads/tic_tac_toe.jpg',
    category: 'Game',
  },
];

const CATEGORIES = ['All', 'AI & Machine Learning', 'Full Stack', 'Game'];

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await API.get('/projects');
        if (response.data.success && response.data.data.length > 0) {
          setProjects(response.data.data);
        } else {
          setProjects(STATIC_PROJECTS);
        }
      } catch (err) {
        console.warn('API error, falling back to static project array.', err);
        setProjects(STATIC_PROJECTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    if (activeFilter === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter((p) => p.category === activeFilter));
    }
  }, [activeFilter, projects]);

  const getImageUrl = (img) => {
    if (!img) return '/uploads/default-project.jpg';
    if (img.startsWith('/uploads/')) {
      const baseUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000';
      return `${baseUrl}${img}`;
    }
    return img;
  };

  return (
    <section id="projects" className="py-28 px-6 md:px-12 bg-secondaryBg text-textPrimary transition-colors duration-300 relative overflow-hidden">
      
      {/* Background glow orb */}
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-primaryAccent/5 filter blur-[120px] pointer-events-none"></div>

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
            Featured <span className="text-primaryAccent">Projects</span>
          </motion.h2>
          <div className="w-8 h-[2px] bg-primaryAccent mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Tab bar (Sleek floating island style) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16 max-w-xl mx-auto p-1 glass rounded-full bg-white/[0.01] border border-white/5">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-white/[0.08] text-white border border-white/10'
                  : 'text-textSecondary hover:text-white border border-transparent'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="text-center py-24">
            <div className="animate-spin w-6 h-6 border-2 border-primaryAccent border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-textSecondary text-xs font-mono uppercase tracking-widest">Compiling repositories...</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="glowing-card glass rounded-3xl border border-white/5 overflow-hidden flex flex-col justify-between group h-full bg-white/[0.01]"
                >
                  {/* Card Image and Hover controls */}
                  <div className="relative h-52 overflow-hidden bg-black/40 border-b border-white/5">
                    <img
                      src={getImageUrl(project.image)}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                      onError={(e) => { e.target.src = '/uploads/default-project.jpg'; }}
                    />
                    
                    {/* Hover controls overlay */}
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3 backdrop-blur-xs">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="p-3 bg-white/10 border border-white/10 text-white rounded-full hover:bg-primaryAccent hover:border-primaryAccent hover:scale-105 active:scale-95 transition-all duration-300"
                        title="View Details"
                      >
                        <FaEye size={16} />
                      </button>
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white/10 border border-white/10 text-white rounded-full hover:bg-secondaryAccent hover:border-secondaryAccent hover:scale-105 active:scale-95 transition-all duration-300"
                          title="View Repository"
                        >
                          <FaGithub size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Card Content Details */}
                  <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
                    <div>
                      {/* Meta Header */}
                      <span className="font-mono text-[9px] font-bold text-primaryAccent uppercase tracking-widest bg-primaryAccent/5 border border-primaryAccent/20 px-2 py-0.5 rounded mb-3 inline-block">
                        {project.category}
                      </span>
                      
                      <h3 className="font-inter text-lg font-bold text-white mb-2 leading-tight group-hover:text-primaryAccent transition-colors duration-300">
                        {project.title}
                      </h3>
                      
                      <p className="text-textSecondary text-xs leading-relaxed line-clamp-3 mb-6 font-inter">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Badges Row */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="text-[9px] font-mono font-medium bg-white/[0.03] text-textSecondary px-2.5 py-0.5 rounded border border-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 3 && (
                          <span className="text-[9px] font-mono font-medium bg-white/[0.03] text-textSecondary px-2.5 py-0.5 rounded border border-white/5">
                            +{project.techStack.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Modal Trigger Action */}
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="w-full py-3 bg-white/[0.03] hover:bg-primaryAccent hover:text-white border border-white/10 hover:border-primaryAccent text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md"
                      >
                        Inspect Product & Code
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Modal Overlay */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};

export default Projects;
