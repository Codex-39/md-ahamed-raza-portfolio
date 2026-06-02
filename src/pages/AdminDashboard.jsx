import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaProjectDiagram,
  FaEnvelope,
  FaEye,
  FaUsers,
  FaPlus,
  FaTrash,
  FaEdit,
  FaSignOutAlt,
  FaHome,
  FaUpload,
  FaTimes
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

const AdminDashboard = () => {
  const { logout, isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('projects');
  const [stats, setStats] = useState({ totalViews: 0, uniqueVisitors: 0, projectCount: 0, contactCount: 0 });
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  
  // Form State
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [techStack, setTechStack] = useState('');
  const [githubLink, setGithubLink] = useState('');
  const [liveLink, setLiveLink] = useState('');
  const [category, setCategory] = useState('Full Stack');
  const [imageFile, setImageFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(''); // Text fallback for image url

  // Action status loading
  const [submitting, setSubmitting] = useState(false);

  // Authenticate user
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, loading, navigate]);

  // Load Dashboard Data
  const loadDashboardData = async () => {
    try {
      const [statsRes, projectsRes, messagesRes] = await Promise.all([
        API.get('/stats'),
        API.get('/projects'),
        API.get('/contacts'),
      ]);

      if (statsRes.data.success) setStats(statsRes.data.data);
      if (projectsRes.data.success) setProjects(projectsRes.data.data);
      if (messagesRes.data.success) setMessages(messagesRes.data.data);
    } catch (error) {
      console.error('Failed to load dashboard data', error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated]);

  const handleOpenAddModal = () => {
    setEditingProject(null);
    setTitle('');
    setDescription('');
    setTechStack('');
    setGithubLink('');
    setLiveLink('');
    setCategory('Full Stack');
    setImageFile(null);
    setImageUrl('');
    setShowModal(true);
  };

  const handleOpenEditModal = (project) => {
    setEditingProject(project);
    setTitle(project.title);
    setDescription(project.description);
    setTechStack(project.techStack.join(', '));
    setGithubLink(project.githubLink);
    setLiveLink(project.liveLink);
    setCategory(project.category);
    setImageFile(null);
    setImageUrl(project.image);
    setShowModal(true);
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;

    try {
      const response = await API.delete(`/projects/${id}`);
      if (response.data.success) {
        alert('Project deleted successfully');
        loadDashboardData();
      }
    } catch (error) {
      alert('Failed to delete project');
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this message?')) return;

    try {
      const response = await API.delete(`/contacts/${id}`);
      if (response.data.success) {
        loadDashboardData();
      }
    } catch (error) {
      alert('Failed to delete message');
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Please fill in title and description');
      return;
    }

    setSubmitting(true);
    try {
      // Use FormData to support file upload
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('techStack', techStack);
      formData.append('githubLink', githubLink);
      formData.append('liveLink', liveLink);
      formData.append('category', category);
      
      if (imageFile) {
        formData.append('image', imageFile);
      } else if (imageUrl) {
        formData.append('image', imageUrl);
      }

      let response;
      if (editingProject) {
        // Edit Mode
        response = await API.put(`/projects/${editingProject._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      } else {
        // Create Mode
        response = await API.post('/projects', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      if (response.data.success) {
        setShowModal(false);
        loadDashboardData();
      }
    } catch (err) {
      console.error(err);
      alert('Operation failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const getFullImageUrl = (img) => {
    if (!img) return '/uploads/default-project.jpg';
    if (img.startsWith('/uploads/')) {
      const baseUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000';
      return `${baseUrl}${img}`;
    }
    return img;
  };

  if (loading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-primaryBg text-textPrimary">
        <div className="animate-spin w-8 h-8 border-4 border-primaryAccent border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primaryBg text-textPrimary font-sans dark:bg-primaryBg light:bg-lightPrimaryBg light:text-lightTextPrimary transition-colors duration-300">
      
      {/* Header Bar */}
      <header className="glass border-b border-white/5 light:border-black/5 py-4 px-6 md:px-12 flex justify-between items-center fixed top-0 left-0 right-0 z-30">
        <div className="flex items-center space-x-4">
          <h1 className="font-poppins text-lg font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-primaryAccent to-secondaryAccent">
            MA RAZA CONTROL PANEL
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold glass hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-black/5 transition-colors duration-300"
          >
            <FaHome />
            <span className="hidden sm:inline">View Site</span>
          </button>
          <button
            onClick={logout}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold bg-red-500 hover:bg-red-600 text-white transition-colors duration-300"
          >
            <FaSignOutAlt />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Dashboard Space */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-16">
        
        {/* Statistics Widgets Grid */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Total Views */}
          <div className="glass p-6 rounded-2xl border border-white/5 light:border-black/5 flex items-center space-x-4">
            <div className="p-4 bg-primaryAccent/10 text-primaryAccent rounded-2xl">
              <FaEye size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-textSecondary dark:text-textSecondary light:text-lightTextSecondary">Total Views</p>
              <h3 className="text-2xl font-bold mt-0.5">{stats.totalViews}</h3>
            </div>
          </div>

          {/* Unique Visitors */}
          <div className="glass p-6 rounded-2xl border border-white/5 light:border-black/5 flex items-center space-x-4">
            <div className="p-4 bg-secondaryAccent/10 text-secondaryAccent rounded-2xl">
              <FaUsers size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-textSecondary dark:text-textSecondary light:text-lightTextSecondary">Unique Visitors</p>
              <h3 className="text-2xl font-bold mt-0.5">{stats.uniqueVisitors}</h3>
            </div>
          </div>

          {/* Total Projects */}
          <div className="glass p-6 rounded-2xl border border-white/5 light:border-black/5 flex items-center space-x-4">
            <div className="p-4 bg-blue-500/10 text-blue-500 rounded-2xl">
              <FaProjectDiagram size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-textSecondary dark:text-textSecondary light:text-lightTextSecondary">Projects</p>
              <h3 className="text-2xl font-bold mt-0.5">{projects.length}</h3>
            </div>
          </div>

          {/* Messages count */}
          <div className="glass p-6 rounded-2xl border border-white/5 light:border-black/5 flex items-center space-x-4">
            <div className="p-4 bg-purple-500/10 text-purple-500 rounded-2xl">
              <FaEnvelope size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-textSecondary dark:text-textSecondary light:text-lightTextSecondary">Inbound Messages</p>
              <h3 className="text-2xl font-bold mt-0.5">{messages.length}</h3>
            </div>
          </div>
        </section>

        {/* Tab Selection */}
        <div className="flex border-b border-white/5 light:border-black/5 mb-8">
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center space-x-2 px-6 py-3 font-poppins text-sm font-semibold border-b-2 transition-colors duration-300 ${
              activeTab === 'projects'
                ? 'border-primaryAccent text-primaryAccent'
                : 'border-transparent text-textSecondary dark:text-textSecondary light:text-lightTextSecondary hover:text-textPrimary'
            }`}
          >
            <FaProjectDiagram size={14} />
            <span>Manage Projects</span>
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`flex items-center space-x-2 px-6 py-3 font-poppins text-sm font-semibold border-b-2 transition-colors duration-300 ${
              activeTab === 'messages'
                ? 'border-primaryAccent text-primaryAccent'
                : 'border-transparent text-textSecondary dark:text-textSecondary light:text-lightTextSecondary hover:text-textPrimary'
            }`}
          >
            <FaEnvelope size={14} />
            <span>Read Messages</span>
          </button>
        </div>

        {/* Tab Contents: Projects List */}
        {activeTab === 'projects' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-poppins text-lg font-bold">Project Repositories</h2>
              <button
                onClick={handleOpenAddModal}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primaryAccent to-secondaryAccent text-white text-xs font-semibold rounded-xl hover:scale-105 active:scale-95 transition-transform duration-300"
              >
                <FaPlus />
                <span>Add Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj) => (
                <div key={proj._id} className="glass p-5 rounded-2xl border border-white/5 flex flex-col justify-between h-full">
                  <div>
                    <div className="relative h-36 rounded-xl overflow-hidden mb-4 bg-gray-950">
                      <img
                        src={getFullImageUrl(proj.image)}
                        alt={proj.title}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = '/uploads/default-project.jpg'; }}
                      />
                      <span className="absolute top-2 left-2 text-[8px] font-mono font-bold bg-primaryAccent text-white px-2 py-0.5 rounded uppercase">
                        {proj.category}
                      </span>
                    </div>
                    <h3 className="font-poppins font-bold text-textPrimary dark:text-textPrimary light:text-lightTextPrimary text-base mb-1">
                      {proj.title}
                    </h3>
                    <p className="text-textSecondary dark:text-textSecondary light:text-lightTextSecondary text-xs leading-relaxed line-clamp-3 mb-4">
                      {proj.description}
                    </p>
                  </div>

                  <div className="flex space-x-3 pt-3 border-t border-white/5">
                    <button
                      onClick={() => handleOpenEditModal(proj)}
                      className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 text-xs font-semibold rounded-lg transition-colors"
                    >
                      <FaEdit />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteProject(proj._id)}
                      className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 text-xs font-semibold rounded-lg transition-colors"
                    >
                      <FaTrash />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Contents: Messages List */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <h2 className="font-poppins text-lg font-bold mb-4">Visitor Inquiries</h2>
            
            {messages.length === 0 ? (
              <div className="text-center py-12 text-textSecondary">
                No messages in the inbox.
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div key={msg._id} className="glass p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-poppins font-bold text-sm text-textPrimary dark:text-textPrimary light:text-lightTextPrimary">{msg.name}</h4>
                        <span className="text-[10px] font-mono text-textSecondary">&lt;{msg.email}&gt;</span>
                      </div>
                      <p className="text-xs text-textSecondary dark:text-textSecondary light:text-lightTextSecondary font-medium">
                        Sent: {new Date(msg.createdAt).toLocaleString()}
                      </p>
                      <p className="text-xs text-textPrimary dark:text-textPrimary light:text-lightTextPrimary leading-relaxed pt-1">
                        {msg.message}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteMessage(msg._id)}
                      className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-colors self-end md:self-auto"
                      title="Clear Message"
                    >
                      <FaTrash size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </main>

      {/* Create / Edit Project Modal Form overlay */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-lg glass bg-primaryBg dark:bg-primaryBg light:bg-lightPrimaryBg border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-2 text-textSecondary hover:text-textPrimary transition-colors"
            >
              <FaTimes size={16} />
            </button>

            <h3 className="font-poppins text-lg font-bold mb-6">
              {editingProject ? 'Edit Project Configs' : 'Create New Project Record'}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-5">
              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">Project Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-textPrimary text-sm focus:outline-none focus:border-primaryAccent"
                  placeholder="e.g. Nicolas learning platform"
                  required
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-textPrimary text-sm focus:outline-none focus:border-primaryAccent dark:bg-primaryBg light:bg-lightPrimaryBg"
                >
                  <option value="AI & Machine Learning">AI & Machine Learning</option>
                  <option value="Full Stack">Full Stack</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Game">Game</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-textPrimary text-sm focus:outline-none focus:border-primaryAccent h-24 resize-none"
                  placeholder="Provide details about features and design intent..."
                  required
                />
              </div>

              {/* Tech Stack */}
              <div>
                <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">Tech Stack (comma separated)</label>
                <input
                  type="text"
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-textPrimary text-sm focus:outline-none focus:border-primaryAccent"
                  placeholder="React.js, Node.js, Express.js, MongoDB"
                  required
                />
              </div>

              {/* Github Link */}
              <div>
                <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">GitHub Repository URL</label>
                <input
                  type="url"
                  value={githubLink}
                  onChange={(e) => setGithubLink(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-textPrimary text-sm focus:outline-none focus:border-primaryAccent"
                  placeholder="https://github.com/..."
                />
              </div>

              {/* Live Link */}
              <div>
                <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">Live Demo URL</label>
                <input
                  type="url"
                  value={liveLink}
                  onChange={(e) => setLiveLink(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-textPrimary text-sm focus:outline-none focus:border-primaryAccent"
                  placeholder="https://..."
                />
              </div>

              {/* Image Upload or URL */}
              <div>
                <label className="block text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">Project Thumbnail</label>
                <div className="flex items-center space-x-4 bg-white/5 p-4 rounded-xl border border-white/10">
                  <div className="flex-1">
                    <label className="flex items-center space-x-2 cursor-pointer bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-xs font-semibold justify-center transition-colors">
                      <FaUpload />
                      <span>{imageFile ? imageFile.name.substring(0, 15) + '...' : 'Upload Image File'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => {
                        setImageUrl(e.target.value);
                        setImageFile(null); // Clear file upload if text input is edited
                      }}
                      className="w-full px-3 py-1.5 bg-transparent border-b border-white/10 text-textPrimary text-xs focus:outline-none focus:border-primaryAccent"
                      placeholder="Or enter image URL path..."
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-gradient-to-r from-primaryAccent to-secondaryAccent text-white font-semibold rounded-xl flex items-center justify-center space-x-2 shadow-lg hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:scale-100 transition-all duration-300"
              >
                {submitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <span>{editingProject ? 'Save Changes' : 'Create Record'}</span>
                )}
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
