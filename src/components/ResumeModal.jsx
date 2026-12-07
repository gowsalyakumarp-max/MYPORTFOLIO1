import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Mail, Phone, MapPin, GraduationCap, Briefcase, Code } from 'lucide-react';
import { PROFILE, EDUCATION_TIMELINE, SKILL_CATEGORIES, PROJECTS } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const handleDownloadTextResume = () => {
    const resumeContent = `
GOWSALYA KUMAR
Python Full Stack Developer
Location: ${PROFILE.location}
Email: ${PROFILE.email}
Phone: ${PROFILE.phone}
GitHub: ${PROFILE.socials.github}
LinkedIn: ${PROFILE.socials.linkedin}

SUMMARY
Passionate Python Full Stack Developer with expertise in Django, Django REST Framework, React, and modern web technologies. Focused on building modern, responsive, and user-friendly web applications.

TECHNICAL SKILLS
- Frontend: HTML5, CSS3, JavaScript, React
- Backend: Python, Django, Django REST Framework (DRF)
- Database & Tools: MySQL, Git, GitHub, VS Code

PROJECTS
${PROJECTS.map((p) => `- ${p.title}: ${p.shortDesc}\n  ${p.fullDesc}`).join('\n')}

EDUCATION & TRAINING
${EDUCATION_TIMELINE.map((e) => `- (${e.year}) ${e.title}`).join('\n')}
    `.trim();

    const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Gowsalya_Kumar_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white border border-purple-200 shadow-2xl p-6 sm:p-8 relative"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-purple-50 text-[#5b21b6] hover:bg-purple-100 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-purple-100 pb-5 mb-5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#ede9fe] text-[#6d28d9] text-xs font-semibold mb-2">
                Curriculum Vitae
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f1638]">
                {PROFILE.fullName}
              </h2>
              <p className="text-[#6d28d9] font-semibold mt-0.5">{PROFILE.role}</p>

              <div className="flex flex-wrap gap-4 mt-3 text-xs sm:text-sm text-[#4b4363]">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#6d28d9]" />
                  {PROFILE.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#6d28d9]" />
                  {PROFILE.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#6d28d9]" />
                  {PROFILE.location}
                </span>
              </div>
            </div>

            <div className="space-y-5 text-sm">
              <div>
                <h3 className="font-bold text-[#1f1638] flex items-center gap-2 mb-2">
                  <Code className="w-4 h-4 text-[#6d28d9]" /> Core Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-2xl bg-[#f8f5ff] p-3 border border-purple-100"
                    >
                      <p className="font-semibold text-[#5b21b6] text-xs mb-1.5">
                        {cat.title}
                      </p>
                      <p className="text-xs text-[#4b4363] leading-relaxed">
                        {cat.skills.map((s) => s.name).join(' • ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-[#1f1638] flex items-center gap-2 mb-2">
                  <Briefcase className="w-4 h-4 text-[#6d28d9]" /> Featured Projects
                </h3>
                <ul className="space-y-2">
                  {PROJECTS.slice(0, 4).map((proj) => (
                    <li
                      key={proj.id}
                      className="rounded-xl bg-purple-50/50 px-3.5 py-2.5 border border-purple-100/80"
                    >
                      <span className="font-semibold text-[#1f1638]">{proj.title}</span>{' '}
                      <span className="text-xs text-[#6d28d9] font-medium">
                        — {proj.shortDesc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-[#1f1638] flex items-center gap-2 mb-2">
                  <GraduationCap className="w-4 h-4 text-[#6d28d9]" /> Education & Training
                </h3>
                <div className="space-y-2">
                  {EDUCATION_TIMELINE.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl bg-purple-50/40 px-3.5 py-2 border border-purple-100/70"
                    >
                      <span className="text-xs sm:text-sm text-[#31284c] font-medium">
                        {item.title}
                      </span>
                      <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#ede9fe] text-[#5b21b6] text-xs font-semibold">
                        {item.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-purple-100 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full border border-purple-200 text-sm font-medium text-[#4b4363] hover:bg-purple-50 transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-full border border-[#6d28d9] text-sm font-semibold text-[#5b21b6] hover:bg-purple-50 transition-colors cursor-pointer"
              >
                Print / Save PDF
              </button>
              <button
                type="button"
                onClick={handleDownloadTextResume}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white btn-purple-gradient cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
