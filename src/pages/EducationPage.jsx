import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  CheckCircle2,
  Calendar,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function EducationPage() {
  return (
    <div className="max-w-[1050px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ede9fe] text-[#5b21b6] text-xs font-semibold mb-3">
          <GraduationCap className="w-3.5 h-3.5" /> Academic &amp; Training Path
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1f1638]">
          Education &amp; <span className="text-[#6d28d9]">Training</span>
        </h1>
        <p className="text-sm sm:text-base text-[#4b4363] mt-2">
          My academic milestones from school foundations and Physics graduation
          to specialized AI Python Full Stack development.
        </p>
      </motion.div>

      {/* Expanded Vertical Timeline */}
      <div className="relative pl-6 sm:pl-10 space-y-6">
        <div
          aria-hidden="true"
          className="absolute left-[11px] sm:left-[15px] top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b from-[#6d28d9] via-[#8b5cf6] to-[#c4b5fd]"
        />

        {[...EDUCATION_TIMELINE].reverse().map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            whileHover={{ y: -3 }}
            className="portfolio-card rounded-3xl p-6 sm:p-7 relative"
          >
            {/* Glowing Timeline Dot */}
            <span className="absolute -left-[22px] sm:-left-[34px] top-8 w-4 h-4 rounded-full bg-[#6d28d9] ring-4 ring-[#ede9fe] shadow-sm" />

            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f3e8ff] text-[#6d28d9] text-xs font-bold">
                <Award className="w-3.5 h-3.5" /> {item.badge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ede9fe] text-[#5b21b6] text-xs font-extrabold">
                <Calendar className="w-3.5 h-3.5" /> {item.year}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-[#1f1638]">
              {item.shortTitle}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-[#6d28d9] flex items-center gap-1.5 mt-1">
              <MapPin className="w-4 h-4 shrink-0" />
              {item.institution}
            </p>

            <p className="text-sm text-[#4b4363] leading-relaxed mt-3">
              {item.summary}
            </p>

            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#31284c] bg-[#f8f5ff] rounded-xl px-3 py-2 border border-purple-100"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7c3aed] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="portfolio-card rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div>
          <h3 className="text-lg font-bold text-[#1f1638]">
            Ready to collaborate on a project?
          </h3>
          <p className="text-sm text-[#4b4363]">
            Let&apos;s connect and build something impactful together.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white btn-purple-gradient shrink-0"
        >
          Get in Touch <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  );
}
