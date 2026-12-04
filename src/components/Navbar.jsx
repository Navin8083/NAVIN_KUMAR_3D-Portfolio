import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 sm:pt-6 transition-all duration-300">
      <nav
        className={`w-full max-w-6xl rounded-2xl transition-all duration-300 px-5 py-3.5 flex items-center justify-between border ${
          isScrolled
            ? 'glass-panel border-white/10 shadow-2xl bg-[#0B1026]/85 backdrop-blur-xl'
            : 'bg-transparent border-transparent'
        }`}
      >
        {/* NK Logo / Monogram */}
        <a
          href="#home"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#367BFF] via-[#9B5CFF] to-[#00D9FF] p-[1.5px] transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-[#0B1026] rounded-[10px] flex items-center justify-center">
              <span className="font-mono font-bold text-base tracking-wider bg-gradient-to-r from-[#00D9FF] to-[#9B5CFF] bg-clip-text text-transparent">
                NK
              </span>
            </div>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#367BFF] to-[#00D9FF] opacity-0 group-hover:opacity-40 blur-md transition-opacity" />
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold tracking-wide text-white group-hover:text-[#00D9FF] transition-colors">
              Navin Kumar
            </div>
            <div className="text-[10px] tracking-wider text-[#AAB4CE] uppercase font-mono">
              Software Engineer
            </div>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center gap-1.5 p-1 rounded-full bg-[#050816]/70 border border-white/5 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#AAB4CE] hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#367BFF]/80 to-[#9B5CFF]/80 -z-10 shadow-lg shadow-purple-500/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.name}
              </a>
            );
          })}
        </div>

        {/* "Let's Talk" CTA Button */}
        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="btn-neon px-5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 group"
          >
            <span>Let's Talk</span>
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>

        {/* Mobile & Tablet Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href="#contact"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#367BFF]/20 text-[#00D9FF] border border-[#367BFF]/30"
          >
            Let's Talk
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Slide-down Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-4 right-4 max-w-2xl mx-auto glass-panel rounded-2xl p-5 border border-white/10 lg:hidden z-50 flex flex-col gap-2.5 shadow-2xl bg-[#0B1026]/95"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === link.href.substring(1)
                    ? 'bg-gradient-to-r from-[#367BFF] to-[#9B5CFF] text-white font-semibold'
                    : 'text-[#AAB4CE] hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

