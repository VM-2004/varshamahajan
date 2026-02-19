import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  CodeBracketIcon,
  GlobeAltIcon,
  CalendarIcon,
  ArrowTopRightOnSquareIcon,
  LinkIcon,
  ServerIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  EyeIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { projects } from '../data/projects';

export default function Projects({ onProjectClick }) {
  const sectionRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [filter, setFilter] = useState('all');

  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });

  // Fix: Create a new array without duplicates by using a Map
  const enhancedProjects = [
    // Start with imported projects and enhance them
    ...projects.map(project => {
      if (project.id === 'firms') {
        return {
          ...project,
          technologies: project.technologies || ['React', 'Spring Boot', 'MongoDB', 'Chart.js', 'JWT'],
          features: [
            'Interactive analytics dashboard with charts',
            'Real-time FIR status tracking',
            'Document management system',
            'Role-based access for police and citizens',
            'Automated notifications and alerts'
          ],
          github: 'https://github.com/VM-2004',
          live: 'https://github.com/VM-2004',
          stats: { stars: 32, forks: 8, contributors: 2 },
          gradient: 'from-violet-600 to-purple-600',
          image: '📊',
          category: project.category || 'fullstack'
        };
      }
      if (project.id === 'portal') {
        return {
          ...project,
          technologies: project.technologies || ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
          features: [
            'Student dashboard with attendance tracking',
            'Assignment submission and grading',
            'Real-time notifications',
            'Faculty management system',
            'Performance analytics'
          ],
          github: 'https://github.com/VM-2004',
          live: 'https://github.com/VM-2004',
          stats: { stars: 28, forks: 6, contributors: 2 },
          gradient: 'from-blue-600 to-cyan-600',
          image: '📱',
          category: project.category || 'fullstack'
        };
      }
      return project;
    }),
    // Add Authify only if it doesn't already exist
    ...(!projects.some(p => p.id === 'authify') ? [{
      id: 'authify',
      title: 'Authify',
      description: 'Enterprise-grade authentication system with Spring Boot and React. Features JWT, OAuth2, MFA, and comprehensive security implementations.',
      longDescription: 'Authify is a complete authentication solution built for modern web applications. It provides secure user management, role-based access control, and multiple authentication strategies.',
      date: 'March 2025',
      category: 'security',
      icon: '🔐',
      gradient: 'from-emerald-600 to-teal-600',
      technologies: ['Spring Boot', 'React', 'JWT', 'OAuth2', 'MFA', 'MongoDB', 'Redis'],
      features: [
        'JWT-based authentication with refresh tokens',
        'OAuth2 integration (Google, GitHub)',
        'Multi-factor authentication support',
        'Role-based access control (RBAC)',
        'Session management with Redis',
        'Email verification & password reset',
        'Security audit logging'
      ],
      github: 'https://github.com/VM-2004',
      live: 'https://github.com/VM-2004',
      stats: {
        stars: 45,
        forks: 12,
        contributors: 3
      },
      role: 'Full Stack Developer',
      highlights: [
        'Implemented JWT authentication with refresh token rotation',
        'Integrated OAuth2 providers (Google, GitHub)',
        'Built React context for auth state management',
        'Added rate limiting and brute force protection'
      ],
      image: '🔐'
    }] : [])
  ];

  const categories = [
    { id: 'all', label: 'All Projects', icon: GlobeAltIcon },
    { id: 'fullstack', label: 'Full Stack', icon: ServerIcon },
    { id: 'frontend', label: 'Frontend', icon: CodeBracketIcon },
    { id: 'security', label: 'Security', icon: ShieldCheckIcon }
  ];

  const filteredProjects = filter === 'all'
    ? enhancedProjects
    : enhancedProjects.filter(p => p.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-28 overflow-hidden bg-gradient-to-b from-zinc-900 to-black"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(139, 92, 246, 0.2) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />

        {/* Floating Orbs */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 -left-20 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 -right-20 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            className="text-violet-400 text-sm tracking-[4px] font-medium inline-block mb-4"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            04 — FEATURED WORK
          </motion.span>

          <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
              Projects That Matter
            </span>
          </h2>

          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Real-world applications built with modern technologies and best practices
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-3 rounded-xl flex items-center gap-2 transition-all duration-300 ${filter === cat.id
                ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-600/25'
                : 'bg-zinc-800/50 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-700/50'
                }`}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id} // Now this will be unique
              variants={itemVariants}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group relative"
            >
              {/* Glow Effect */}
              <motion.div
                animate={{
                  opacity: hoveredId === project.id ? 0.2 : 0,
                  scale: hoveredId === project.id ? 1.1 : 1
                }}
                className={`absolute -inset-2 bg-gradient-to-r ${project.gradient || 'from-violet-600 to-purple-600'} rounded-3xl blur-xl transition-all duration-300`}
              />

              {/* Project Card */}
              <div className="relative bg-zinc-800/90 backdrop-blur-sm rounded-2xl overflow-hidden border border-zinc-700/50 hover:border-violet-500/50 transition-all duration-500">
                {/* Image/Icon Section */}
                <div className={`h-48 bg-gradient-to-br ${project.gradient || 'from-violet-600/20 to-purple-600/20'} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-7xl transform group-hover:scale-110 transition-transform duration-500">
                      {project.image || project.icon || '🚀'}
                    </span>
                  </div>

                  {/* Overlay with quick actions */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center gap-4"
                  >
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      className="p-3 bg-zinc-800 rounded-xl hover:bg-violet-600 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <LinkIcon className="w-5 h-5" />
                    </motion.a>
                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        className="p-3 bg-zinc-800 rounded-xl hover:bg-emerald-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <GlobeAltIcon className="w-5 h-5" />
                      </motion.a>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      className="p-3 bg-zinc-800 rounded-xl hover:bg-purple-600 transition-colors"
                      onClick={() => onProjectClick(project)}
                    >
                      <EyeIcon className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet-400 group-hover:to-purple-400 transition-all duration-300">
                      {project.title}
                    </h3>

                    {/* GitHub Stats */}
                    {project.stats && (
                      <div className="flex items-center gap-2 text-xs text-zinc-500">
                        <span className="flex items-center gap-1">
                          <StarIcon className="w-3 h-3" />
                          {project.stats.stars}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Date & Category */}
                  <div className="flex items-center gap-4 mb-3 text-sm">
                    <span className="flex items-center gap-1 text-zinc-500">
                      <CalendarIcon className="w-4 h-4" />
                      {project.date}
                    </span>
                    {project.category && (
                      <span className="px-2 py-1 bg-violet-500/10 rounded-full text-xs text-violet-400">
                        {project.category}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-zinc-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies?.slice(0, 4).map((tech, idx) => (
                      <span
                        key={`${project.id}-tech-${idx}`}
                        className="px-2 py-1 text-xs bg-zinc-900 rounded-lg text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies?.length > 4 && (
                      <span className="px-2 py-1 text-xs bg-zinc-900 rounded-lg text-zinc-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Features Preview */}
                  <div className="space-y-1 mb-4">
                    {project.highlights?.slice(0, 2).map((highlight, idx) => (
                      <div key={`${project.id}-highlight-${idx}`} className="flex items-start gap-2 text-xs text-zinc-500">
                        <span className="w-1 h-1 mt-1.5 rounded-full bg-violet-400" />
                        {highlight}
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-4 border-t border-zinc-700/50">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <LinkIcon className="w-4 h-4" />
                      Code
                    </motion.a>

                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <GlobeAltIcon className="w-4 h-4" />
                        Live Demo
                      </motion.a>
                    )}

                    <motion.button
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-1 text-sm text-zinc-400 hover:text-white transition-colors ml-auto"
                      onClick={() => onProjectClick(project)}
                    >
                      Details
                      <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <motion.a
            href="https://github.com/VM-2004"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-zinc-800/50 rounded-xl border border-zinc-700 hover:border-violet-500 transition-all duration-300"
          >
            <LinkIcon className="w-5 h-5" />
            View All Projects on GitHub
            <ArrowTopRightOnSquareIcon className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}