import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../data/skills';
import { Code2, Server, Layout, Database, Cpu, Wrench, Info, X, Sparkles } from 'lucide-react';

const iconMap = {
  Code2,
  Server,
  Layout,
  Database,
  Cpu,
  Wrench
};

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-mono text-[#9B5CFF] tracking-wider uppercase border-[#9B5CFF]/30"
          >
            <Sparkles size={13} />
            <span>Interactive 3D Ecosystem</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Core Competencies & <span className="bg-gradient-to-r from-[#367BFF] via-[#9B5CFF] to-[#00D9FF] bg-clip-text text-transparent">Tech Stack</span>
          </motion.h2>
          <p className="text-sm sm:text-base text-[#AAB4CE]">
            No fabricated percentage bars. Real technologies, verified frameworks, and hands-on toolsets. Hover over any technology for 3D rotation, and click to view practical architectural usage.
          </p>
        </div>

        {/* Skill Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillsData.map((cat, catIdx) => {
            const IconComponent = iconMap[cat.icon] || Code2;

            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: catIdx * 0.1 }}
                className="glass-card rounded-2xl p-6 border border-white/10 hover:border-[#367BFF]/40 relative group"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 pb-4 mb-4 border-b border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#367BFF]/20 to-[#9B5CFF]/20 border border-[#367BFF]/30 flex items-center justify-center text-[#00D9FF]">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-[#00D9FF] transition-colors">
                      {cat.category}
                    </h3>
                    <span className="text-[11px] font-mono text-gray-400">
                      {cat.skills.length} TECHNOLOGIES
                    </span>
                  </div>
                </div>

                {/* Skill Badges / Floating Elements */}
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <motion.button
                      key={skill.name}
                      whileHover={{ scale: 1.05, rotateY: 10, rotateX: -5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedSkill({ ...skill, category: cat.category })}
                      className="px-3.5 py-2 rounded-xl text-xs font-medium bg-[#0B1026] hover:bg-[#101A35] border border-white/10 hover:border-[#00D9FF]/60 text-gray-200 hover:text-white transition-all shadow-sm hover:shadow-cyanAccent/10 flex items-center gap-2 text-left"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00D9FF]" />
                      <span>{skill.name}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Skill Information Modal / Panel */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
              onClick={() => setSelectedSkill(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel p-6 sm:p-8 rounded-2xl max-w-md w-full border border-[#00D9FF]/40 shadow-2xl relative space-y-4"
              >
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>

                <div className="flex items-center gap-2 text-xs font-mono text-[#00D9FF] uppercase tracking-wider">
                  <Info size={14} />
                  <span>{selectedSkill.category}</span>
                </div>

                <div>
                  <h4 className="text-2xl font-bold text-white">
                    {selectedSkill.name}
                  </h4>
                  <div className="inline-block mt-1 px-2.5 py-0.5 rounded-md bg-[#367BFF]/20 border border-[#367BFF]/40 text-xs font-mono text-[#00D9FF]">
                    {selectedSkill.level}
                  </div>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed pt-2">
                  {selectedSkill.description}
                </p>

                <div className="pt-4 border-t border-white/10 flex justify-end">
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#367BFF] hover:bg-[#367BFF]/80 text-white transition-colors"
                  >
                    Got It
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

