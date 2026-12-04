import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../data/projects';
import { Github, ExternalLink, ShieldCheck, Cpu, Globe, ArrowRight, X, CheckCircle, Terminal, Layers, Activity } from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-mono text-[#00D9FF] tracking-wider uppercase border-[#00D9FF]/30"
          >
            <ShieldCheck size={13} />
            <span>Featured Engineering Work</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Turning Ideas Into <span className="bg-gradient-to-r from-[#00D9FF] via-[#367BFF] to-[#9B5CFF] bg-clip-text text-transparent">Reality</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-[#AAB4CE]">
            Explore deep-dive technical implementations combining computer vision, IoT hardware telemetry, Spring Boot microservices, and reactive user interfaces.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-[#367BFF]/50 flex flex-col justify-between group ${
                index === 2 ? 'md:col-span-2 xl:col-span-1' : ''
              }`}
            >
              {/* Card Cyber Header Preview */}
              <div className="relative h-56 bg-gradient-to-br from-[#0B1026] via-[#101A35] to-[#050816] p-6 flex flex-col justify-between overflow-hidden border-b border-white/5">
                {/* Visual Ambient Grid */}
                <div className="absolute inset-0 bg-grid-cyber opacity-30 pointer-events-none" />

                {/* Top Badges */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#367BFF]/20 text-[#00D9FF] border border-[#367BFF]/40">
                    {project.badge}
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-gray-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE PRODUCTION SPEC
                  </div>
                </div>

                {/* Central Futuristic Holographic Symbol */}
                <div className="relative z-10 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#050816]/80 border border-[#00D9FF]/40 flex items-center justify-center text-[#00D9FF] group-hover:scale-110 group-hover:border-[#9B5CFF] transition-all duration-300 shadow-xl shrink-0">
                    {index === 0 ? <ShieldCheck size={28} /> : index === 1 ? <Cpu size={28} /> : <Globe size={28} />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00D9FF] transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mt-1">
                      {project.techStack.slice(0, 3).join(' • ')}
                    </p>
                  </div>
                </div>

                {/* Bottom Key Metrics Strip */}
                <div className="relative z-10 flex flex-wrap gap-2 pt-2">
                  {project.metrics.map((m, mIdx) => (
                    <span
                      key={mIdx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 text-gray-300 border border-white/5"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                <p className="text-sm text-[#AAB4CE] leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Feature Bullets */}
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#00D9FF] uppercase tracking-wider">
                    Core Capabilities:
                  </div>
                  <ul className="space-y-1.5">
                    {project.features.slice(0, 3).map((feat, fIdx) => (
                      <li key={fIdx} className="text-xs text-gray-300 flex items-start gap-2">
                        <CheckCircle size={14} className="text-[#367BFF] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#0B1026] text-gray-300 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="btn-neon px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 flex-1 justify-center"
                  >
                    <span>View Details</span>
                    <ArrowRight size={14} />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl glass-panel text-gray-300 hover:text-white hover:border-[#367BFF] transition-colors"
                    title="View GitHub Repository"
                  >
                    <Github size={18} />
                  </a>

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl glass-panel text-gray-300 hover:text-[#00D9FF] hover:border-[#00D9FF] transition-colors"
                      title="View Live Demo"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Modal Showcase */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-lg overflow-y-auto"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel p-6 sm:p-8 rounded-3xl max-w-3xl w-full border border-[#367BFF]/40 shadow-2xl relative my-8 space-y-6 max-h-[90vh] overflow-y-auto"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>

                {/* Modal Header */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#00D9FF] uppercase tracking-wider">
                    <Terminal size={14} />
                    <span>PROJECT ARCHITECTURAL SPECIFICATION</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-[#367BFF]/15 text-[#00D9FF] border border-[#367BFF]/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Overview */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 font-mono flex items-center gap-2">
                    <Layers size={14} className="text-[#9B5CFF]" /> Project Overview
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selectedProject.fullOverview}
                  </p>
                </div>

                {/* Problem vs Proposed Solution Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#0B1026] border border-red-500/20 space-y-2">
                    <div className="text-xs font-mono text-red-400 font-semibold uppercase">
                      Problem Statement
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {selectedProject.problemStatement}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0B1026] border border-emerald-500/20 space-y-2">
                    <div className="text-xs font-mono text-emerald-400 font-semibold uppercase">
                      Proposed Solution
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {selectedProject.proposedSolution}
                    </p>
                  </div>
                </div>

                {/* Architecture Pipeline */}
                <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
                  <div className="text-xs font-mono text-[#00D9FF] font-semibold uppercase flex items-center gap-2">
                    <Activity size={14} /> System Architecture Flow
                  </div>
                  <div className="text-xs font-mono text-gray-300 bg-white/5 p-3 rounded-lg overflow-x-auto">
                    {selectedProject.architecture}
                  </div>
                </div>

                {/* Full Features List */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 font-mono">
                    All Implemented Capabilities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle size={14} className="text-[#00D9FF] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Navin's Contribution */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#367BFF]/10 to-[#9B5CFF]/10 border border-[#367BFF]/30 space-y-1">
                  <div className="text-xs font-mono text-[#9B5CFF] font-semibold uppercase">
                    My Engineering Contribution
                  </div>
                  <p className="text-xs text-gray-200 leading-relaxed">
                    {selectedProject.contribution}
                  </p>
                </div>

                {/* Modal Footer */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#101A35] hover:bg-[#367BFF] text-white border border-white/10 transition-colors flex items-center gap-2"
                    >
                      <Github size={15} />
                      <span>GitHub Repository</span>
                    </a>
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-neon px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2"
                      >
                        <ExternalLink size={15} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 text-xs text-gray-400 hover:text-white transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

