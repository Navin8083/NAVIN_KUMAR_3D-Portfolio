import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const linkedinUrl = import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/navin-kumar-8a8a032a5/';
  const githubUrl = import.meta.env.VITE_GITHUB_URL || 'https://github.com/Navin8083';
  const myEmail = 'navindubey894@gmail.com';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#050816] pt-16 pb-12 px-4 sm:px-6 lg:px-8 z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start justify-between">
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#367BFF] via-[#9B5CFF] to-[#00D9FF] p-[1px]">
                <div className="w-full h-full bg-[#0B1026] rounded-[11px] flex items-center justify-center font-mono font-bold text-sm text-[#00D9FF]">
                  NK
                </div>
              </div>
              <div>
                <span className="text-base font-bold text-white tracking-wide">
                  NAVIN KUMAR
                </span>
                <p className="text-xs font-mono text-gray-400">
                  Software Engineer | Full Stack Developer
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#AAB4CE] max-w-md italic">
              "Engineering Ideas Into Intelligent Experiences."
            </p>
            <p className="text-xs text-gray-400 max-w-md leading-relaxed">
              Centurion University of Technology and Management graduate passionate about backend scalability, intelligent computer vision systems, and robotics education.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase text-[#00D9FF] tracking-wider">
              Navigation
            </div>
            <ul className="space-y-2 text-xs font-medium text-gray-300">
              <li><a href="#home" className="hover:text-[#00D9FF] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#00D9FF] transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-[#00D9FF] transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-[#00D9FF] transition-colors">Projects</a></li>
              <li><a href="#experience" className="hover:text-[#00D9FF] transition-colors">Experience</a></li>
              <li><a href="#education" className="hover:text-[#00D9FF] transition-colors">Education</a></li>
              <li><a href="#contact" className="hover:text-[#00D9FF] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact / Social */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase text-[#9B5CFF] tracking-wider">
              Connect
            </div>
            <div className="space-y-2 text-xs text-gray-300">
              <a
                href={`mailto:${myEmail}`}
                className="flex items-center gap-2 hover:text-[#00D9FF] transition-colors break-all"
              >
                <Mail size={14} className="text-[#00D9FF] shrink-0" />
                <span>{myEmail}</span>
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#367BFF] transition-colors"
              >
                <Linkedin size={14} className="text-[#367BFF] shrink-0" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#9B5CFF] transition-colors"
              >
                <Github size={14} className="text-[#9B5CFF] shrink-0" />
                <span>GitHub Repository</span>
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-4 px-4 py-2 rounded-xl glass-panel text-xs font-mono text-gray-300 hover:text-white hover:border-[#00D9FF] transition-all flex items-center gap-2"
            >
              <ArrowUp size={14} />
              <span>Back To Top</span>
            </button>
          </div>
        </div>

        {/* Aesthetic Software Engineer Quote Banner */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-[#367BFF]/25 text-center space-y-2 relative overflow-hidden">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#00D9FF]">
            <Terminal size={13} />
            <span>Engineering Philosophy</span>
          </div>
          <p className="text-sm sm:text-base italic font-medium bg-gradient-to-r from-gray-100 via-[#00D9FF] to-[#9B5CFF] bg-clip-text text-transparent max-w-3xl mx-auto leading-relaxed">
            "Code is poetry written in logic — we don't just build software, we craft intelligent bridges between human imagination and reality."
          </p>
        </div>

        {/* Bottom Line */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <div>
            &copy; {currentYear} Navin Kumar. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 text-gray-300 font-medium">
            <span>Designed by Naveen ❤️</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
