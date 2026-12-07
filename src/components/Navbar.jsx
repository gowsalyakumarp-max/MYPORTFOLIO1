import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Home,
  User,
  Settings,
  Laptop,
  GraduationCap,
  Mail,
  Send,
  Menu,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'About', path: '/about', icon: User },
  { label: 'Skills', path: '/skills', icon: Settings },
  { label: 'Projects', path: '/projects', icon: Laptop },
  { label: 'Education', path: '/education', icon: GraduationCap },
  { label: 'Contact', path: '/contact', icon: Mail },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#faf7ff]/75 border-b border-purple-100/70">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        {/* Left Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <motion.div
            whileHover={{ rotate: -8, scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-white flex items-center justify-center shadow-md shadow-purple-500/25"
          >
            <Code2 className="w-5 h-5 stroke-[2.4]" />
          </motion.div>
          <span className="text-[20px] font-bold tracking-tight text-[#1f1638] group-hover:text-[#6d28d9] transition-colors">
            {PROFILE.brand}
          </span>
        </Link>

        {/* Center Pill Navigation (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/85 border border-purple-100/90 shadow-[0_6px_24px_rgba(91,33,182,0.06)]"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`relative px-4 py-1.5 rounded-full text-[13.5px] font-medium flex items-center gap-1.5 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#5b21b6] font-semibold'
                    : 'text-[#31284c] hover:text-[#6d28d9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#e9d5ff]/85 shadow-inner"
                  />
                )}
                <Icon className="w-[15px] h-[15px] relative z-10 stroke-[2.1]" />
                <span className="relative z-10">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13.5px] font-semibold text-white btn-purple-gradient transition-all"
            >
              <Send className="w-3.5 h-3.5 -rotate-12" />
              <span>Let&apos;s Talk</span>
            </Link>
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl bg-white border border-purple-100 text-[#5b21b6] shadow-sm hover:bg-purple-50 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-lg border-t border-purple-100 px-4 pb-4 pt-2 shadow-lg"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#ede9fe] text-[#5b21b6] font-semibold'
                        : 'text-[#31284c] hover:bg-purple-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white btn-purple-gradient"
              >
                <Send className="w-4 h-4 -rotate-12" />
                <span>Let&apos;s Talk</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
