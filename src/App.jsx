import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './three/ParticleBackground';
import { useScrollSpy } from './hooks/useScrollSpy';

export default function App() {
  const activeSection = useScrollSpy([
    'home',
    'about',
    'skills',
    'projects',
    'experience',
    'education',
    'contact'
  ]);

  return (
    <div className="relative min-h-screen bg-[#050816] text-white selection:bg-[#9B5CFF] selection:text-white overflow-x-hidden">
      {/* 3D Global Starfield & Particle Atmosphere */}
      <ParticleBackground />

      {/* Futuristic Custom Desktop Cursor */}
      <CustomCursor />

      {/* Floating Glassmorphism Sticky Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Layout */}
      <main className="relative z-10 flex flex-col space-y-6 sm:space-y-10 lg:space-y-12">
        <HeroSection />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      {/* Futuristic Footer */}
      <Footer />
    </div>
  );
}

