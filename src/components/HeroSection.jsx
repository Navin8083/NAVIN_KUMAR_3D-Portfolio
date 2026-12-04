import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Eye, Sparkles, Github, Linkedin } from 'lucide-react';
import HoloProfile3D from './HoloProfile3D';

export default function HeroSection() {
  const linkedinUrl = import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/navin-kumar-8a8a032a5/';
  const githubUrl = import.meta.env.VITE_GITHUB_URL || 'https://github.com/Navin8083';

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 bg-grid-cyber opacity-40 pointer-events-none" />

      {/* Atmospheric Neon Glow Blobs */}
      <div className="absolute top-1/4 -left-20 w-72 sm:w-96 h-72 sm:h-96 bg-[#367BFF]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-72 sm:w-96 h-72 sm:h-96 bg-[#9B5CFF]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center z-10">
        {/* ================= LEFT CONTENT ================= */}
        <div className="lg:col-span-6 flex flex-col justify-center items-center lg:items-start text-center lg:text-left space-y-5 sm:space-y-6 pt-2 lg:pt-0">
          {/* Main Name & Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-2.5"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-white font-sans leading-[1.08]">
              I'M{' '}
              <span className="bg-gradient-to-r from-[#00D9FF] via-[#367BFF] to-[#9B5CFF] bg-clip-text text-transparent">
                NAVIN KUMAR
              </span>
            </h1>
            <p className="text-base sm:text-xl md:text-2xl font-medium text-gray-300 font-sans flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="text-[#367BFF] font-mono">&lt;</span>
              <span>Software Engineer | Full Stack Developer</span>
              <span className="text-[#9B5CFF] font-mono">/&gt;</span>
            </p>
          </motion.div>

          {/* Professional Tagline & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4 max-w-xl"
          >
            <blockquote className="border-l-2 border-[#00D9FF] pl-4 text-left text-sm sm:text-lg italic text-[#00D9FF]/90 font-medium mx-auto lg:mx-0">
              "Engineering Ideas Into Intelligent Experiences."
            </blockquote>
            <p className="text-[#AAB4CE] text-sm sm:text-base leading-relaxed">
              Building modern software solutions, exploring AI, and turning innovative ideas into reality. Focused on scalable backend systems, interactive frontend experiences, and intelligent robotics integration.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1"
          >
            <a
              href="#projects"
              className="btn-neon px-5 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 group shadow-lg shadow-blue-500/15"
            >
              <Eye size={16} />
              <span>View My Projects</span>
            </a>

            <a
              href="#about"
              className="px-5 sm:px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold glass-panel text-white hover:text-[#00D9FF] hover:border-[#00D9FF]/50 transition-all flex items-center gap-2"
            >
              <Sparkles size={16} className="text-[#9B5CFF]" />
              <span>Explore My Universe</span>
            </a>

            <a
              href="/resume/Navin_Kumar_CV.pdf"
              download="Navin_Kumar_CV.pdf"
              className="px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-white/15 hover:border-[#367BFF] text-gray-200 hover:text-white hover:bg-[#367BFF]/10 transition-all flex items-center gap-2"
            >
              <Download size={16} className="text-[#367BFF]" />
              <span>Download CV</span>
            </a>
          </motion.div>

          {/* Quick Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center justify-center lg:justify-start gap-3 pt-1"
          >
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl glass-panel border border-white/10 hover:border-[#367BFF] text-xs font-mono text-gray-300 hover:text-white transition-all flex items-center gap-2"
            >
              <Linkedin size={14} className="text-[#367BFF]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl glass-panel border border-white/10 hover:border-[#9B5CFF] text-xs font-mono text-gray-300 hover:text-white transition-all flex items-center gap-2"
            >
              <Github size={14} className="text-[#9B5CFF]" />
              <span>GitHub</span>
            </a>
          </motion.div>
        </div>

        {/* ================= RIGHT INTERACTIVE 3D PORTRAIT STAGE ================= */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-6 w-full flex items-center justify-center"
        >
          <HoloProfile3D variant="hero" />
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 2 } }}
        className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-gray-400 hover:text-[#00D9FF] transition-colors cursor-pointer z-20"
      >
        <span className="text-[11px] font-mono tracking-widest uppercase">SCROLL</span>
        <ArrowDown size={14} className="text-[#00D9FF]" />
      </motion.a>
    </section>
  );
}
