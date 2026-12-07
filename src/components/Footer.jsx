import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import { GitHubSvg, LinkedInSvg, YouTubeSvg } from './TechIcons';

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-[#4c1d95] via-[#5b21b6] to-[#4338ca] text-white/95 mt-auto">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px]">
        {/* Left Copyright */}
        <p className="text-white/90 font-medium">
          &copy; 2026 {PROFILE.fullName}. All rights reserved.
        </p>

        {/* Center Built With */}
        <div className="flex items-center gap-4 text-white/90">
          <span className="hidden md:inline-block text-white/35">|</span>
          <span className="flex items-center gap-1.5 font-medium">
            Built with
            <motion.span
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="text-rose-400 inline-block"
              aria-label="love"
            >
              &#10084;&#65039;
            </motion.span>
            using React
          </span>
          <span className="hidden md:inline-block text-white/35">|</span>
        </div>

        {/* Right Socials */}
        <div className="flex items-center gap-5">
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-white/90 hover:text-white transition-transform hover:-translate-y-0.5"
          >
            <span className="w-5 h-5 rounded-full bg-white text-[#5b21b6] flex items-center justify-center">
              <LinkedInSvg className="w-3.5 h-3.5" />
            </span>
            <span className="font-medium">LinkedIn</span>
          </a>

          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-white/90 hover:text-white transition-transform hover:-translate-y-0.5"
          >
            <span className="w-5 h-5 rounded-full bg-white text-[#5b21b6] flex items-center justify-center">
              <GitHubSvg className="w-3.5 h-3.5" />
            </span>
            <span className="font-medium">GitHub</span>
          </a>

          <a
            href={PROFILE.socials.youtube}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-white/90 hover:text-white transition-transform hover:-translate-y-0.5"
          >
            <span className="w-5 h-5 rounded-full bg-white text-[#5b21b6] flex items-center justify-center">
              <YouTubeSvg className="w-3.5 h-3.5" />
            </span>
            <span className="font-medium">YouTube</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
