import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Laptop, ArrowUpRight, Sparkles, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { GitHubSvg } from '../components/TechIcons';
import ProjectModal from '../components/ProjectModal';

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ede9fe] text-[#5b21b6] text-xs font-semibold mb-3">
          <Laptop className="w-3.5 h-3.5" /> Portfolio Showcase
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1f1638]">
          My <span className="text-[#6d28d9]">Projects</span>
        </h1>
        <p className="text-sm sm:text-base text-[#4b4363] mt-2">
          Explore my live hosted web projects — click View Project to open the
          live website directly.
        </p>
      </motion.div>

      {/* 2-Column Centered Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
            className="portfolio-card rounded-3xl p-4 sm:p-5 flex flex-col justify-between relative group"
          >
            {project.isNew && (
              <span className="absolute -top-2.5 right-5 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white text-xs font-bold shadow-md flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> New
              </span>
            )}

            <div>
              <div
                onClick={() => setSelectedProject(project)}
                className="h-52 w-full rounded-2xl overflow-hidden bg-[#f5f0ff] mb-4 cursor-pointer relative"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2.5 left-2.5 px-3 py-1 rounded-full bg-white/95 text-[#5b21b6] text-[11px] font-bold shadow-sm inline-flex items-center gap-1">
                  <Layers className="w-3 h-3" /> {project.category}
                </span>
              </div>

              <h2 className="text-xl font-bold text-[#1f1638]">
                {project.title}
              </h2>
              <p className="text-xs font-semibold text-[#6d28d9] mt-0.5">
                {project.shortDesc}
              </p>
              <p className="text-sm text-[#4b4363] leading-relaxed mt-2.5">
                {project.fullDesc}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4 mb-5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full bg-[#f3e8ff] text-[#5b21b6] text-[11px] font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-purple-100 flex items-center justify-between gap-3">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white btn-purple-gradient"
              >
                <span>View Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1f1638] hover:text-[#6d28d9] transition-colors px-2 py-1"
                >
                  <GitHubSvg className="w-4 h-4" />
                  <span>GitHub Repo</span>
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
