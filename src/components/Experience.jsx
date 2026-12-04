import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/experience';
import { Briefcase, Calendar, CheckCircle, Bot, Cpu, Sparkles } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-mono text-[#9B5CFF] tracking-wider uppercase border-[#9B5CFF]/30"
          >
            <Briefcase size={13} />
            <span>My Professional Journey</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Teaching, Robotics &amp; <span className="bg-gradient-to-r from-[#9B5CFF] via-[#367BFF] to-[#00D9FF] bg-clip-text text-transparent">STEM Mentorship</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-[#AAB4CE]">
            Hands-on technical training, embedded systems development, and robotics mentorship across undergraduate, postgraduate, and school levels.
          </p>
        </div>

        {/* 3D Animated Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-[#367BFF]/30 space-y-12">
          {experienceData.map((exp) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative group"
            >
              {/* Glowing Timeline Marker */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#050816] border-2 border-[#00D9FF] flex items-center justify-center shadow-lg shadow-cyanAccent/50 group-hover:scale-125 transition-transform duration-300">
                <div className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse" />
              </div>

              {/* Experience Glass Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 border border-white/10 hover:border-[#9B5CFF]/50 transition-all">
                {/* Role Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#00D9FF] transition-colors flex items-center gap-2.5">
                      <Bot size={22} className="text-[#00D9FF] shrink-0" />
                      <span>{exp.role} | {exp.company}</span>
                    </h3>
                    {exp.subRole && (
                      <div className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium italic text-[#9B5CFF]">
                        <Sparkles size={14} className="text-[#00D9FF]" />
                        <span>{exp.subRole}</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-1 text-xs font-mono text-gray-400 sm:text-right shrink-0">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1026] border border-[#00D9FF]/30 text-[#00D9FF]">
                      <Calendar size={14} />
                      <span>{exp.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-[#AAB4CE] leading-relaxed italic">
                  "{exp.summary}"
                </p>

                {/* Responsibilities Grid */}
                <div className="space-y-3">
                  <div className="text-xs font-mono text-[#00D9FF] uppercase tracking-wider">
                    Key Highlights &amp; Responsibilities:
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                        <CheckCircle size={15} className="text-[#367BFF] shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Applied */}
                <div className="pt-2 border-t border-white/5 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-gray-400 mr-2 flex items-center gap-1">
                    <Cpu size={14} /> Competencies:
                  </span>
                  {exp.skillsLearned.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-[#0B1026] text-gray-300 border border-white/5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
