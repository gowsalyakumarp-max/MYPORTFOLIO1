import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { TechIcon } from '../components/TechIcons';

export default function SkillsPage() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeTab);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ede9fe] text-[#5b21b6] text-xs font-semibold mb-3">
          <Star className="w-3.5 h-3.5 fill-[#6d28d9]" /> Technical Arsenal
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1f1638]">
          My <span className="text-[#6d28d9]">Skills</span> &amp; Tools
        </h1>
        <p className="text-sm sm:text-base text-[#4b4363] mt-2">
          Technologies and developer tools I work with to craft full-stack web
          applications from database to pixel-polished UI.
        </p>

        {/* Category Filter Tabs */}
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full bg-white/90 border border-purple-100 shadow-sm mt-6">
          {[
            { id: 'all', label: 'All Skills' },
            ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.title })),
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'text-white'
                  : 'text-[#31284c] hover:text-[#6d28d9]'
              }`}
            >
              {activeTab === tab.id && (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full btn-purple-gradient"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Skill Categories */}
      <div className="space-y-6">
        {visibleCategories.map((category, catIdx) => (
          <motion.section
            key={category.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: catIdx * 0.08 }}
            className="portfolio-card rounded-3xl p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-purple-100">
              <div>
                <h2 className="text-xl font-bold text-[#1f1638]">
                  {category.title}
                </h2>
                <p className="text-sm text-[#4b4363] mt-0.5">
                  {category.description}
                </p>
              </div>
              <span className="self-start sm:self-center px-3 py-1 rounded-full bg-[#f3e8ff] text-[#5b21b6] text-xs font-bold shrink-0">
                {category.skills.length} Technologies
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {category.skills.map((skill, idx) => (
                <motion.div
                  key={skill.key}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="portfolio-subcard rounded-2xl p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                      <TechIcon name={skill.key} className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#1f1638] text-base">
                        {skill.name}
                      </h3>
                      <span className="text-xs font-semibold text-[#6d28d9]">
                        {skill.level}% Proficiency
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#4b4363] leading-relaxed">
                    {skill.detail}
                  </p>

                  <div>
                    <div className="h-2 w-full rounded-full bg-purple-200/70 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: 0.1 + idx * 0.05 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#7c3aed] to-[#5b21b6]"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      {/* Bottom CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="portfolio-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#6d28d9] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-bold text-[#1f1638]">
              Want to see these skills in action?
            </h3>
            <p className="text-sm text-[#4b4363]">
              Explore my Django, DRF, and React projects built with clean code
              practices.
            </p>
          </div>
        </div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white btn-purple-gradient shrink-0"
        >
          Browse Projects <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  );
}
