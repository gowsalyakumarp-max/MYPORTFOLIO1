import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Sparkles } from 'lucide-react';
import { GitHubSvg } from './TechIcons';

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#1f1638]/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl bg-white border border-purple-200 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-[#5b21b6] hover:bg-purple-100 flex items-center justify-center shadow-md transition-colors cursor-pointer"
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-52 sm:h-60 w-full bg-[#f5f0ff] overflow-hidden relative">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/95 text-[#5b21b6] text-xs font-bold shadow-sm">
                  {project.category}
                </span>
                {project.isNew && (
                  <span className="px-3 py-1 rounded-full bg-[#6d28d9] text-white text-xs font-bold shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> New
                  </span>
                )}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-extrabold text-[#1f1638]">
                {project.title}
              </h3>
              <p className="text-sm font-semibold text-[#6d28d9] mt-0.5">
                {project.shortDesc}
              </p>

              <p className="text-sm text-[#4b4363] leading-relaxed mt-3">
                {project.fullDesc}
              </p>

              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6d28d9] mb-2">
                  Key Highlights
                </p>
                <ul className="space-y-1.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#31284c]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#7c3aed] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-[#f3e8ff] text-[#5b21b6] text-xs font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-purple-100 flex flex-wrap items-center justify-end gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-200 text-sm font-semibold text-[#1f1638] hover:bg-purple-50 transition-colors"
                  >
                    <GitHubSvg className="w-4 h-4" />
                    View Source
                  </a>
                )}
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white btn-purple-gradient"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Project
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
