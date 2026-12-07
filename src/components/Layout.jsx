import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children, routeKey }) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      {/* Subtle Ambient Wavy Lavender Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#e9d5ff]/45 blur-3xl" />
        <div className="absolute top-[12%] -right-24 w-[480px] h-[480px] rounded-full bg-[#ddd6fe]/45 blur-3xl" />
        <div className="absolute bottom-[8%] -left-28 w-[380px] h-[380px] rounded-full bg-[#e9d5ff]/35 blur-3xl" />
      </div>

      <Navbar />

      <motion.main
        key={routeKey}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="flex-1 w-full"
      >
        {children}
      </motion.main>

      <Footer />
    </div>
  );
}
