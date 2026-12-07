import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Send,
  ArrowRight,
  Download,
  ArrowDown,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  TechIcon,
  HandDrawnHeart,
  SparkleStar,
  BotanicalSprig,
  BurstLines,
  GitHubSvg,
  LinkedInSvg,
  YouTubeSvg,
} from '../components/TechIcons';
import ResumeModal from '../components/ResumeModal';

const fadeInUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: 'easeOut' },
  }),
};

export default function HomePage() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="w-full min-h-[calc(100vh-124px)] flex items-center relative overflow-hidden">
      {/* Decorative Right Lavender Organic Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 540"
        className="pointer-events-none absolute -top-10 right-0 w-[680px] sm:w-[860px] h-auto opacity-85 -z-10"
        fill="none"
      >
        <path
          d="M230 0C360 35 420 125 530 105C640 85 745 0 800 0V540H95C165 445 110 345 210 265C310 185 110 75 230 0Z"
          fill="url(#heroWaveGrad1)"
        />
        <path
          d="M360 40C470 75 500 180 620 155C710 136 775 70 800 55V540H240C305 460 270 360 355 290C440 220 265 110 360 40Z"
          fill="url(#heroWaveGrad2)"
          opacity="0.72"
        />
        <defs>
          <linearGradient id="heroWaveGrad1" x1="200" y1="0" x2="800" y2="540">
            <stop offset="0%" stopColor="#EDE9FE" />
            <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="heroWaveGrad2" x1="300" y1="50" x2="800" y2="540">
            <stop offset="0%" stopColor="#DDD6FE" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.45" />
          </linearGradient>
        </defs>
      </svg>

      {/* Decorative Left Botanical Leaf */}
      <motion.div
        animate={{ rotate: [0, 3, -2, 0], y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden xl:block absolute left-3 bottom-12 opacity-75 -z-10"
      >
        <BotanicalSprig className="w-24 h-36" />
      </motion.div>

      <div className="max-w-[1340px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Left Intro Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Welcome Badge */}
            <motion.div
              custom={0.05}
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#efe8ff] border border-purple-200/80 text-[#2e1065] text-[13px] font-semibold shadow-sm"
            >
              <span>{PROFILE.badge}</span>
              <motion.span
                animate={{ rotate: [0, 18, -10, 18, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.5 }}
                className="inline-block origin-bottom-right"
              >
                👋
              </motion.span>
            </motion.div>

            {/* Main Name Heading */}
            <motion.div custom={0.12} variants={fadeInUp} className="mt-4">
              <h1 className="font-extrabold tracking-tight text-[#1f1638] leading-[1.08]">
                <span className="block text-[34px] sm:text-[44px] font-bold">
                  Hi, I&apos;m
                </span>
                <span className="inline-flex flex-wrap items-center gap-x-3 text-[42px] sm:text-[58px] lg:text-[64px]">
                  <span>{PROFILE.firstName}</span>
                  <span className="text-[#6d28d9]">{PROFILE.lastName}</span>
                  <motion.span
                    animate={{ scale: [1, 1.12, 1], rotate: [-4, 4, -4] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="inline-flex items-center"
                  >
                    <HandDrawnHeart className="w-10 h-10 sm:w-12 sm:h-12" />
                  </motion.span>
                </span>
              </h1>
            </motion.div>

            {/* Role Pill + Burst Lines */}
            <motion.div
              custom={0.18}
              variants={fadeInUp}
              className="mt-4 flex items-center gap-2.5 flex-wrap"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="inline-flex items-center gap-3 px-3 py-2 pr-7 rounded-full bg-gradient-to-r from-[#6d28d9] to-[#5b21b6] text-white shadow-lg shadow-purple-700/25"
              >
                <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">
                  <TechIcon name="python" className="w-6 h-6" />
                </span>
                <span className="text-[16px] sm:text-[20px] font-bold tracking-tight">
                  {PROFILE.role}
                </span>
              </motion.div>
              <BurstLines className="w-7 h-9 hidden sm:block" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              custom={0.24}
              variants={fadeInUp}
              className="mt-5 text-[15.5px] sm:text-[17.5px] text-[#3a3154] leading-relaxed max-w-[460px] font-medium"
            >
              {PROFILE.tagline}{' '}
              <span className="inline-block animate-twinkle">✨</span>
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              custom={0.3}
              variants={fadeInUp}
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-[14.5px] font-semibold text-white btn-purple-gradient transition-all group"
                >
                  <Send className="w-4 h-4 -rotate-12" />
                  <span>View My Projects</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-[14.5px] font-semibold text-[#31284c] bg-white/95 border-[1.5px] border-[#6d28d9]/70 hover:bg-[#f5f0ff] hover:border-[#6d28d9] shadow-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#6d28d9]" />
                <span>Download Resume</span>
                <ArrowDown className="w-4 h-4 text-[#6d28d9]" />
              </motion.button>
            </motion.div>

            {/* Social Circles */}
            <motion.div
              custom={0.36}
              variants={fadeInUp}
              className="mt-6 flex items-center gap-3.5"
            >
              {[
                {
                  label: 'GitHub',
                  href: PROFILE.socials.github,
                  icon: <GitHubSvg className="w-[18px] h-[18px]" />,
                },
                {
                  label: 'LinkedIn',
                  href: PROFILE.socials.linkedin,
                  icon: <LinkedInSvg className="w-[18px] h-[18px]" />,
                },
                {
                  label: 'YouTube',
                  href: PROFILE.socials.youtube,
                  icon: <YouTubeSvg className="w-[18px] h-[18px]" />,
                },
                {
                  label: 'Email',
                  href: PROFILE.socials.email,
                  icon: <Mail className="w-[17px] h-[17px]" />,
                },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.label === 'Email' ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#e9d5ff]/85 hover:bg-[#6d28d9] text-[#1f1638] hover:text-white flex items-center justify-center shadow-sm transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Portrait Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 relative flex items-end justify-center lg:justify-end min-h-[340px] sm:min-h-[410px]"
          >
            {/* Soft Pastel Circle Aura behind Portrait */}
            <div className="absolute bottom-4 right-1/2 translate-x-1/2 lg:translate-x-0 lg:right-8 w-[290px] sm:w-[350px] h-[290px] sm:h-[350px] rounded-full bg-gradient-to-tr from-[#d8b4fe]/75 via-[#e9d5ff]/80 to-white/60 blur-[1px] -z-10" />

            {/* Decorative Leaf Left of Portrait */}
            <motion.div
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-4 sm:left-6 bottom-8 z-10 pointer-events-none"
            >
              <BotanicalSprig className="w-20 h-28 sm:w-24 sm:h-32" />
            </motion.div>

            {/* Sparkles */}
            <div className="absolute top-6 left-14 animate-twinkle pointer-events-none">
              <SparkleStar className="w-5 h-5" color="#6D28D9" />
            </div>
            <div
              className="absolute bottom-16 right-2 animate-twinkle pointer-events-none"
              style={{ animationDelay: '1.1s' }}
            >
              <SparkleStar className="w-4 h-4" color="#7C3AED" />
            </div>

            {/* Handwritten Motto "Dream Big / Code Bigger" */}
            <motion.div
              animate={{ rotate: [-6, -3, -6] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex flex-col items-center absolute top-12 -right-1 lg:right-0 z-20 pointer-events-none select-none"
            >
              <span className="font-handwriting text-[30px] sm:text-[34px] font-bold text-[#3b2075] leading-[0.95] drop-shadow-sm">
                {PROFILE.heroMottoTop}
              </span>
              <span className="font-handwriting text-[30px] sm:text-[34px] font-bold text-[#3b2075] leading-[0.95] flex items-center gap-1">
                {PROFILE.heroMottoBottom}
                <HandDrawnHeart filled className="w-4 h-4 inline-block ml-0.5" />
              </span>
              <svg viewBox="0 0 110 14" className="w-24 h-3 mt-1" fill="none">
                <path
                  d="M4 10C34 3 72 2 106 8"
                  stroke="#7C3AED"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Hero Cutout Portrait */}
            <img
              src={PROFILE.heroPortrait}
              alt={PROFILE.fullName}
              className="relative z-10 w-[280px] sm:w-[340px] lg:w-[375px] max-h-[420px] object-contain object-bottom drop-shadow-[0_14px_24px_rgba(91,33,182,0.14)] select-none"
            />
          </motion.div>
        </div>
      </div>

      {/* Resume Preview & Download Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
