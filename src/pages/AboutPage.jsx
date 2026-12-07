import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  GraduationCap,
  MapPin,
  Heart,
  Download,
  ArrowRight,
  Sparkles,
  Code2,
  Server,
  Lightbulb,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { BurstLines, HandDrawnHeart } from '../components/TechIcons';
import ResumeModal from '../components/ResumeModal';

const HIGHLIGHTS = [
  {
    icon: Code2,
    title: 'Modern Frontend Craft',
    text: 'Building responsive, accessible interfaces with React, JavaScript (ES6+), HTML5, and CSS3 with smooth micro-interactions.',
  },
  {
    icon: Server,
    title: 'Python & Django Backends',
    text: 'Architecting reliable server-side applications, RESTful APIs with DRF, and clean relational schemas in MySQL.',
  },
  {
    icon: Lightbulb,
    title: 'Physics to Software',
    text: 'Bringing analytical problem-solving from my B.Sc. Physics background into clean code and AI-assisted full-stack engineering.',
  },
];

export default function AboutPage() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ede9fe] text-[#5b21b6] text-xs font-semibold mb-3">
          <User className="w-3.5 h-3.5" /> Get to Know Me
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1f1638] flex items-center justify-center gap-2">
          About <span className="text-[#6d28d9]">Me</span>
          <HandDrawnHeart className="w-7 h-7" />
        </h1>
        <p className="text-sm sm:text-base text-[#4b4363] mt-2">
          Passionate Python Full Stack Developer turning ideas into clean, fast,
          and user-friendly web experiences.
        </p>
      </motion.div>

      {/* Main Profile Card */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="portfolio-card rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center gap-8"
      >
        <div className="relative shrink-0">
          <BurstLines className="w-8 h-9 -rotate-45 absolute -top-4 -left-4 z-10" />
          <motion.div
            whileHover={{ rotate: 0, scale: 1.03 }}
            className="w-[220px] sm:w-[250px] h-[250px] sm:h-[275px] rounded-3xl overflow-hidden border-4 border-white shadow-xl -rotate-2"
          >
            <img
              src={PROFILE.aboutPortrait}
              alt={PROFILE.fullName}
              className="w-full h-full object-cover object-top"
            />
          </motion.div>
        </div>

        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f3e8ff] text-[#6d28d9] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" /> {PROFILE.role}
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1f1638]">
            Hi, I&apos;m {PROFILE.fullName}
          </h2>

          <p className="text-sm sm:text-[15.5px] text-[#3a3154] leading-relaxed">
            I am <strong>{PROFILE.fullName}</strong>, a passionate{' '}
            <strong>{PROFILE.role}</strong> with expertise in{' '}
            <strong>Django</strong>, <strong>Django REST Framework</strong>,{' '}
            <strong>React</strong>, and modern web technologies. I love learning
            new technologies and creating innovative solutions that solve real
            business and user needs.
          </p>

          <p className="text-sm sm:text-[15px] text-[#4b4363] leading-relaxed">
            With a Bachelor&apos;s degree in Physics and specialized AI Python Full
            Stack Developer training at{' '}
            <strong>VETRI IT SYSTEMS PRIVATE LIMITED, Surandai</strong>, I combine
            structured analytical thinking with hands-on full-stack craftsmanship
            across e-commerce, business websites, and dynamic React apps.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f3e8ff] text-[#4c1d95] text-xs font-semibold">
              <GraduationCap className="w-4 h-4 text-[#6d28d9]" />
              {PROFILE.degree}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f3e8ff] text-[#4c1d95] text-xs font-semibold">
              <MapPin className="w-4 h-4 text-[#6d28d9]" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f3e8ff] text-[#4c1d95] text-xs font-semibold">
              <Heart className="w-4 h-4 text-[#6d28d9] fill-[#6d28d9]" />
              {PROFILE.trait}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white btn-purple-gradient cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </button>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[#4c1d95] bg-white border border-purple-300 hover:bg-purple-50 transition-colors"
            >
              View My Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Strengths Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {HIGHLIGHTS.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 + index * 0.06 }}
              whileHover={{ y: -4 }}
              className="portfolio-card rounded-3xl p-6 space-y-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#ede9fe] text-[#6d28d9] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#1f1638]">{item.title}</h3>
              <p className="text-sm text-[#4b4363] leading-relaxed">{item.text}</p>
            </motion.div>
          );
        })}
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
