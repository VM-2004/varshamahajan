import { skills } from '../data/skills';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  XMarkIcon,
  CodeBracketIcon,
  CommandLineIcon,
  CircleStackIcon,
  WrenchScrewdriverIcon,
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
      }
    }
  };

  const modalVariants = {
    hidden: { 
      opacity: 0,
      scale: 0.95,
    },
    visible: { 
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 300,
      }
    },
    exit: { 
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 0.2
      }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  // Skill details for modal (you can expand this based on your data)
  const getSkillDetails = (skill) => ({
    name: skill.name,
    icon: skill.icon,
    description: skill.description || `Expertise in ${skill.name} with hands-on experience in building production applications.`,
    experience: skill.experience || '3+ years',
    projects: skill.projects || '15+ projects',
    proficiency: skill.proficiency || '90%',
    technologies: skill.relatedTech || ['Spring Boot', 'REST APIs', 'Microservices'],
    certifications: skill.certifications || [],
    keyFeatures: [
      'Production experience',
      'Best practices implementation',
      'Performance optimization',
      'Scalable architecture'
    ]
  });

  return (
    <section id="skills" className="py-28 bg-gradient-to-b from-zinc-900 to-black relative">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-violet-400 text-sm tracking-[4px] font-medium inline-block mb-4">
            02 — EXPERTISE
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
            Technical Skills
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mt-4">
            Comprehensive expertise in modern technologies and frameworks
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={() => setSelectedSkill(skill)}
              className="group cursor-pointer"
            >
              <div className="bg-zinc-800/50 border border-zinc-700/50 hover:border-violet-500/50 rounded-xl p-6 transition-all duration-300">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-lg bg-zinc-700/50 p-3 group-hover:bg-violet-500/10 transition-colors duration-300">
                    <img 
                      src={skill.icon} 
                      alt={skill.name}
                      className="w-full h-full object-contain filter group-hover:brightness-110 transition-all duration-300"
                    />
                  </div>
                  <span className="font-medium text-sm text-center text-zinc-300 group-hover:text-white transition-colors">
                    {skill.name}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { label: 'Years Experience', value: '5+', icon: ClockIcon },
            { label: 'Technologies', value: '20+', icon: CodeBracketIcon },
            { label: 'Projects', value: '50+', icon: ChartBarIcon },
            { label: 'Success Rate', value: '98%', icon: CheckCircleIcon },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Skill Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <>
            {/* Overlay */}
            <motion.div
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setSelectedSkill(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            />

            {/* Modal - Fixed positioning for perfect center */}
            <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="w-full max-w-2xl mx-4 pointer-events-auto"
              >
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden">
                  {/* Header */}
                  <div className="relative p-6 border-b border-zinc-800">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-violet-500/10 p-3">
                        <img 
                          src={selectedSkill.icon} 
                          alt={selectedSkill.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">
                          {selectedSkill.name}
                        </h3>
                        <p className="text-zinc-400 text-sm mt-1">
                          {getSkillDetails(selectedSkill).description}
                        </p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => setSelectedSkill(null)}
                      className="absolute top-6 right-6 p-2 rounded-lg hover:bg-zinc-800 transition-colors"
                    >
                      <XMarkIcon className="w-5 h-5 text-zinc-400" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-6">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-zinc-800/50 rounded-lg p-4 text-center">
                        <div className="text-sm text-zinc-500 mb-1">Experience</div>
                        <div className="text-lg font-semibold text-white">
                          {getSkillDetails(selectedSkill).experience}
                        </div>
                      </div>
                      <div className="bg-zinc-800/50 rounded-lg p-4 text-center">
                        <div className="text-sm text-zinc-500 mb-1">Projects</div>
                        <div className="text-lg font-semibold text-white">
                          {getSkillDetails(selectedSkill).projects}
                        </div>
                      </div>
                      <div className="bg-zinc-800/50 rounded-lg p-4 text-center">
                        <div className="text-sm text-zinc-500 mb-1">Proficiency</div>
                        <div className="text-lg font-semibold text-white">
                          {getSkillDetails(selectedSkill).proficiency}
                        </div>
                      </div>
                    </div>

                    {/* Key Features */}
                    <div>
                      <h4 className="text-sm font-medium text-zinc-400 mb-3">Key Expertise</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {getSkillDetails(selectedSkill).keyFeatures.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-zinc-300">
                            <CheckCircleIcon className="w-4 h-4 text-violet-400" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Related Technologies */}
                    <div>
                      <h4 className="text-sm font-medium text-zinc-400 mb-3">Related Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {getSkillDetails(selectedSkill).technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-zinc-800 rounded-lg text-sm text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Projects Section (if available) */}
                    {selectedSkill.projects && (
                      <div>
                        <h4 className="text-sm font-medium text-zinc-400 mb-3">Sample Projects</h4>
                        <div className="space-y-2">
                          {selectedSkill.projects.slice(0, 3).map((project, idx) => (
                            <div key={idx} className="text-sm text-zinc-300">
                              • {project}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="p-6 border-t border-zinc-800 bg-zinc-900/50">
                    <button
                      onClick={() => setSelectedSkill(null)}
                      className="w-full px-4 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg text-white font-medium transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}