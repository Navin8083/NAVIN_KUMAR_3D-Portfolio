import React from 'react';
import { motion } from 'framer-motion';
import { educationData, interestsData } from '../data/experience';
import {
  GraduationCap,
  Award,
  BookOpen,
  Brain,
  Layers,
  Bot,
  Rocket,
  Compass,
  HeartHandshake,
  School,
  Calendar
} from 'lucide-react';

const interestIconMap = {
  Brain,
  Layers,
  Bot,
  GraduationCap,
  Rocket,
  Compass
};

export default function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-24">
        {/* ================= ACADEMIC FOUNDATION ================= */}
        <div className="space-y-10">
          {/* Section Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-mono text-[#00D9FF] tracking-wider uppercase border-[#00D9FF]/30"
            >
              <GraduationCap size={14} />
              <span>Academic Foundation</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
            >
              Higher Education &amp; <span className="bg-gradient-to-r from-[#00D9FF] via-[#367BFF] to-[#9B5CFF] bg-clip-text text-transparent">Academic Rigor</span>
            </motion.h2>
          </div>

          {/* Premium 3D B.Tech Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-6 sm:p-10 border border-white/10 hover:border-[#367BFF]/50 relative overflow-hidden group shadow-2xl"
          >
            {/* Glowing Accent */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#367BFF]/15 to-[#9B5CFF]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Degree & University */}
              <div className="lg:col-span-8 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#367BFF]/20 border border-[#367BFF]/40 flex items-center justify-center text-[#00D9FF] shadow-lg shrink-0">
                    <GraduationCap size={30} />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-[#00D9FF] uppercase tracking-wider">
                      GRADUATION YEAR: {educationData.graduationYear}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white">
                      {educationData.degree}
                    </h3>
                  </div>
                </div>

                <div className="text-lg font-semibold text-gray-200">
                  {educationData.branch}
                </div>

                <div className="text-sm font-medium text-[#9B5CFF]">
                  {educationData.university}
                </div>

                <p className="text-xs sm:text-sm text-[#AAB4CE] leading-relaxed">
                  {educationData.tagline}
                </p>

                {/* Coursework Modules */}
                <div className="pt-2">
                  <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <BookOpen size={14} className="text-[#367BFF]" /> Key Curriculum &amp; Foundational Modules:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {educationData.coursework.map((course, cIdx) => (
                      <div key={cIdx} className="text-xs text-gray-300 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#367BFF]" />
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: CGPA Futuristic Badge */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#050816]/70 border border-[#00D9FF]/30 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-[#00D9FF]/10 flex items-center justify-center text-[#00D9FF]">
                  <Award size={20} />
                </div>
                <div className="text-xs font-mono uppercase tracking-widest text-gray-400">
                  Cumulative Grade Point
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold font-mono bg-gradient-to-r from-[#00D9FF] to-[#367BFF] bg-clip-text text-transparent">
                  {educationData.cgpa}
                </div>
                <div className="text-[11px] font-mono text-emerald-400">
                  TOP TIER ACADEMIC STANDING
                </div>
              </div>
            </div>
          </motion.div>

          {/* Secondary & Senior Secondary Academic Timeline (12th & 10th) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationData.schooling.map((item, idx) => (
              <motion.div
                key={item.level}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
                className="glass-card rounded-2xl p-5 sm:p-7 border border-white/10 hover:border-[#9B5CFF]/50 relative overflow-hidden group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#00D9FF]">
                    <Calendar size={13} />
                    <span>Completed {item.year} • {item.label}</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#00D9FF] transition-colors flex items-center gap-2">
                    <School size={18} className="text-[#9B5CFF] shrink-0" />
                    <span>{item.level}</span>
                  </h4>
                  <p className="text-xs sm:text-sm text-[#AAB4CE]">
                    {item.board}
                  </p>
                </div>

                {/* Percentage Score Badge */}
                <div className="shrink-0 flex sm:flex-col items-center justify-between sm:justify-center gap-3 sm:gap-0 w-full sm:w-auto px-4 py-2.5 sm:py-3 rounded-2xl bg-[#050816]/80 border border-[#367BFF]/35 text-center sm:min-w-[92px]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                    Marks
                  </span>
                  <span className="text-2xl font-extrabold font-mono bg-gradient-to-r from-[#00D9FF] to-[#9B5CFF] bg-clip-text text-transparent">
                    {item.score}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= BEYOND PROFESSIONAL LIFE (INTERESTS) ================= */}
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-mono text-[#9B5CFF] tracking-wider uppercase border-[#9B5CFF]/30"
            >
              <HeartHandshake size={14} />
              <span>Beyond Professional Life</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
            >
              Passions, Curiosity &amp; <span className="bg-gradient-to-r from-[#9B5CFF] via-[#367BFF] to-[#00D9FF] bg-clip-text text-transparent">Technical Pursuits</span>
            </motion.h2>
            <p className="text-sm sm:text-base text-[#AAB4CE]">
              What drives my focus outside structured coursework: building, inventing, teaching, and exploring future paradigms.
            </p>
          </div>

          {/* Interests Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {interestsData.map((item, idx) => {
              const Icon = interestIconMap[item.icon] || Brain;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="glass-card rounded-2xl p-6 border border-white/10 hover:border-[#9B5CFF]/50 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-[#0B1026] border border-white/10 flex items-center justify-center text-[#9B5CFF] group-hover:scale-110 group-hover:text-[#00D9FF] group-hover:border-[#00D9FF]/40 transition-all">
                      <Icon size={24} />
                    </div>
                    <h4 className="text-lg font-bold text-white group-hover:text-[#00D9FF] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#AAB4CE] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-white/5 font-mono text-[10px] text-gray-500 uppercase tracking-widest">
                    EXPLORATION DOMAIN
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
