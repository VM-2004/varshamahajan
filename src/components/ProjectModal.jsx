import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.25 }}
          className="bg-zinc-900 rounded-3xl max-w-lg w-full overflow-hidden border border-white/10 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative">
            <div className="h-56 bg-gradient-to-br from-violet-600/20 via-fuchsia-600/10 to-transparent flex items-center justify-center text-9xl">
              {project.title.includes('Hub') ? '📊' : '🚨'}
            </div>

            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/60 transition"
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="p-7">
            <h3 className="text-3xl font-bold tracking-tight">{project.title}</h3>
            <p className="text-violet-400 text-sm mt-1">{project.date}</p>

            <p className="mt-5 text-zinc-300 leading-relaxed">{project.longDesc}</p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.tech.map((tag, i) => (
                <span
                  key={i}
                  className="px-4 py-1.5 bg-zinc-800 text-zinc-300 text-xs rounded-full border border-zinc-700"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex gap-4">
              <button className="flex-1 py-4 bg-white text-black rounded-2xl font-semibold hover:bg-zinc-200 transition">
                Live Demo
              </button>
              <button className="flex-1 py-4 border border-white/30 rounded-2xl font-semibold hover:border-white transition">
                View Code
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}