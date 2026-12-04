import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Bot, Laptop, ArrowUpRight, CheckCircle2, Download } from 'lucide-react';

export default function About() {
  const cards = [
    {
      title: "Software Engineering",
      subtitle: "Building modern applications and scalable digital solutions.",
      icon: Code,
      accent: "#367BFF",
      features: [
        "Robust enterprise backend services with Java & Spring Boot",
        "Clean RESTful APIs & MVC architecture",
        "Interactive responsive SPAs with Angular & modern JavaScript",
        "Relational & NoSQL database modeling (MySQL, MongoDB)"
      ]
    },
    {
      title: "Artificial Intelligence",
      subtitle: "Exploring intelligent systems, computer vision, and AI technologies.",
      icon: Cpu,
      accent: "#9B5CFF",
      features: [
        "Computer vision pipelines with Python & OpenCV",
        "Real-time facial landmark detection & biometric security",
        "Machine Learning fundamentals & data preprocessing",
        "Exploring Generative AI principles & intelligent automations"
      ]
    },
    {
      title: "Coding & Robotics",
      subtitle: "Combining programming with real-world hardware and robotics.",
      icon: Bot,
      accent: "#00D9FF",
      features: [
        "Hands-on Arduino Uno, ESP32 & microcontroller interfacing",
        "Smart Parking, Smart Classroom & Smart Dustbin IoT automation",
        "Guided BCA, MCA, and Grades 1–9 students in Coding & Robotics",
        "Hands-on mentorship in Blockly, Python, C, and Web technologies"
      ]
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-5 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel text-xs font-mono text-[#00D9FF] tracking-wider uppercase border-[#00D9FF]/30"
          >
            <Laptop size={13} />
            <span>Beyond The Code</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
          >
            Engineering With <span className="bg-gradient-to-r from-[#00D9FF] via-[#367BFF] to-[#9B5CFF] bg-clip-text text-transparent">Purpose &amp; Intellect</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#AAB4CE] text-sm sm:text-base leading-relaxed"
          >
            I'm a Computer Science and Engineering graduate with a strong interest in building innovative software solutions. My technical interests include backend development, frontend engineering, database management, Artificial Intelligence, and robotics. I enjoy learning new technologies and transforming ideas into functional applications. Alongside software development, I have practical experience as a Coding &amp; Robotics Master Trainer, helping students from school to postgraduate levels develop logical thinking and hardware-software integration skills through hands-on technology projects.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="flex flex-wrap items-center justify-center gap-2.5 pt-1"
          >
            <span className="px-3 py-1.5 rounded-xl glass-panel text-xs font-mono text-gray-200 border border-[#367BFF]/30">
              B.Tech CSE • 8.94 CGPA
            </span>
            <span className="px-3 py-1.5 rounded-xl glass-panel text-xs font-mono text-gray-200 border border-[#9B5CFF]/30">
              GET • Infinity Learn
            </span>
            <a
              href="/resume/Navin_Kumar_CV.pdf"
              download="Navin_Kumar_CV.pdf"
              className="px-4 py-1.5 rounded-xl glass-panel text-xs font-mono text-[#00D9FF] border border-[#00D9FF]/40 hover:bg-[#00D9FF]/10 transition-colors inline-flex items-center gap-1.5"
            >
              <Download size={13} />
              <span>Download CV</span>
            </a>
          </motion.div>
        </div>

        {/* 3 Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="glass-card rounded-2xl p-6 lg:p-8 relative flex flex-col justify-between group overflow-hidden"
              >
                {/* Glow accent */}
                <div
                  className="absolute -top-16 -right-16 w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ backgroundColor: card.accent }}
                />

                <div className="space-y-4">
                  {/* Card Icon Header */}
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110 shadow-lg"
                      style={{
                        backgroundColor: `${card.accent}15`,
                        borderColor: `${card.accent}40`,
                        color: card.accent
                      }}
                    >
                      <Icon size={24} />
                    </div>
                    <span className="font-mono text-xs text-gray-500">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00D9FF] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#AAB4CE] mt-1">
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Feature Checklist */}
                  <div className="pt-2 space-y-2.5">
                    {card.features.map((item, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0"
                          style={{ color: card.accent }}
                        />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Bar */}
                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-400 group-hover:text-white transition-colors">
                  <span>DISCOVER SPECIALTY</span>
                  <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
