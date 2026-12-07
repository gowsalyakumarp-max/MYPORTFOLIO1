import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  HandDrawnHeart,
  GitHubSvg,
  LinkedInSvg,
  YouTubeSvg,
} from '../components/TechIcons';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  const handleCopy = (value, key) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        throw new Error(data.error || 'Failed to send message.');
      }

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setErrorMsg(
        err.message ||
          'Unable to reach mail server. Make sure the backend server is running.'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ede9fe] text-[#5b21b6] text-xs font-semibold mb-3">
          <Mail className="w-3.5 h-3.5" /> Get In Touch
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1f1638] flex items-center justify-center gap-2">
          Contact <span className="text-[#6d28d9]">Me</span>
        </h1>
        <p className="text-sm sm:text-base text-[#4b4363] mt-2">
          Feel free to reach out for collaborations, full-stack developer roles,
          freelance websites, or just a friendly hello!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Contact Info & Desk Visual */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="lg:col-span-5 portfolio-card rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between"
        >
          {/* Decorative Purple Corner Wave */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 220"
            className="pointer-events-none absolute bottom-0 right-0 w-[340px] h-auto z-0"
            fill="none"
          >
            <path
              d="M120 220C140 165 205 140 275 110C340 82 375 30 420 10V220H120Z"
              fill="url(#contactPageWave)"
            />
            <defs>
              <linearGradient id="contactPageWave" x1="120" y1="220" x2="420" y2="20">
                <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.85" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for Full-Stack Opportunities
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#1f1638]">
                Direct Contact Info
              </h2>
              <p className="text-xs sm:text-sm text-[#4b4363] mt-1">
                Click copy or tap directly to reach out anytime.
              </p>
            </div>

            <div className="space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#f8f5ff] border border-purple-100 p-3.5">
                <a
                  href={PROFILE.socials.email}
                  className="flex items-center gap-3 min-w-0"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#ede9fe] text-[#6d28d9] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#6d28d9]">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#1f1638] truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="p-2 rounded-lg text-[#5b21b6] hover:bg-purple-100 transition-colors cursor-pointer"
                  aria-label="Copy email"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#f8f5ff] border border-purple-100 p-3.5">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 min-w-0"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#ede9fe] text-[#6d28d9] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#6d28d9]">
                      Phone
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#1f1638]">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="p-2 rounded-lg text-[#5b21b6] hover:bg-purple-100 transition-colors cursor-pointer"
                  aria-label="Copy phone"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl bg-[#f8f5ff] border border-purple-100 p-3.5">
                <span className="w-9 h-9 rounded-xl bg-[#ede9fe] text-[#6d28d9] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-[#6d28d9]">
                    Location
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#1f1638]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Row */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#ede9fe] hover:bg-[#6d28d9] text-[#1f1638] hover:text-white flex items-center justify-center transition-colors"
                aria-label="GitHub"
              >
                <GitHubSvg className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#ede9fe] hover:bg-[#6d28d9] text-[#1f1638] hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedInSvg className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#ede9fe] hover:bg-[#6d28d9] text-[#1f1638] hover:text-white flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <YouTubeSvg className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="relative z-10 flex items-end justify-between mt-6">
            <div className="mb-3 select-none">
              <span className="font-handwriting text-3xl font-bold text-[#4c1d95] -rotate-6 inline-block">
                Let&apos;s Connect!
              </span>
              <HandDrawnHeart filled className="w-4 h-4 inline-block ml-1.5" />
            </div>
            <motion.img
              src={PROFILE.contactIllustration}
              alt="Desk setup illustration"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[150px] object-contain drop-shadow-md"
            />
          </div>
        </motion.div>

        {/* Right Interactive Message Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="lg:col-span-7 portfolio-card rounded-3xl p-6 sm:p-8 flex flex-col justify-center"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10 space-y-4"
            >
              <div className="w-16 h-16 rounded-full bg-[#ede9fe] text-[#6d28d9] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#1f1638]">
                Message Sent Successfully!
              </h2>
              <p className="text-sm text-[#4b4363] max-w-md mx-auto">
                Thank you for reaching out to {PROFILE.fullName}. I will get
                back to you as soon as possible!
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white btn-purple-gradient cursor-pointer"
              >
                <Sparkles className="w-4 h-4" /> Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="text-xl font-bold text-[#1f1638]">
                  Send a Message
                </h2>
                <p className="text-xs sm:text-sm text-[#4b4363] mt-0.5">
                  Have a project idea or hiring inquiry? Drop a note below.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#31284c] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Karthik Raja"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#f8f5ff] border border-purple-200 text-sm text-[#1f1638] focus:outline-none focus:border-[#6d28d9] focus:ring-2 focus:ring-purple-200 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#31284c] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#f8f5ff] border border-purple-200 text-sm text-[#1f1638] focus:outline-none focus:border-[#6d28d9] focus:ring-2 focus:ring-purple-200 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#31284c] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Project collaboration / Job opportunity"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#f8f5ff] border border-purple-200 text-sm text-[#1f1638] focus:outline-none focus:border-[#6d28d9] focus:ring-2 focus:ring-purple-200 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#31284c] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about your project or say hello..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#f8f5ff] border border-purple-200 text-sm text-[#1f1638] focus:outline-none focus:border-[#6d28d9] focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                />
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2.5 rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs sm:text-sm text-rose-700">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={sending ? undefined : { y: -2 }}
                whileTap={sending ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white btn-purple-gradient cursor-pointer disabled:opacity-70"
              >
                {sending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 -rotate-12" />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
