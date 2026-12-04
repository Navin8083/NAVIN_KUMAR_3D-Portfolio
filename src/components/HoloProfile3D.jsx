import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { RefreshCw, Sparkles, Cpu, Code2, Move3d } from 'lucide-react';
import HeroHoloStage from '../three/HeroHoloStage';

export default function HoloProfile3D({ variant = 'hero' }) {
  const cardRef = useRef(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  // Smooth spring mouse / touch tracking for authentic 3D parallax tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [16, -16]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), {
    stiffness: 200,
    damping: 22,
  });

  // Dynamic specular glare position following pointer
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), {
    stiffness: 200,
    damping: 25,
  });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), {
    stiffness: 200,
    damping: 25,
  });
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(0, 217, 255, 0.28) 0%, rgba(155, 92, 255, 0.14) 38%, transparent 72%)`
  );

  const updateTiltFromClientCoords = (clientX, clientY) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5));
    const yPct = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5));
    mouseX.set(xPct);
    mouseY.set(yPct);
    setMouseOffset({ x: xPct * 2, y: yPct * 2 });
    setIsInteracting(true);
  };

  const handlePointerMove = (e) => {
    updateTiltFromClientCoords(e.clientX, e.clientY);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      updateTiltFromClientCoords(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleResetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
    setMouseOffset({ x: 0, y: 0 });
    setIsInteracting(false);
  };

  const isHero = variant === 'hero';

  return (
    <div
      className={`relative w-full flex flex-col items-center justify-center select-none ${
        isHero ? 'py-4 sm:py-6 lg:py-8 min-h-[420px] sm:min-h-[520px] lg:min-h-[600px]' : 'py-6'
      }`}
    >
      {/* Live Three.js WebGL 3D Orbital Gyroscope Stage Behind Portrait */}
      {isHero && <HeroHoloStage mouseOffset={mouseOffset} />}

      {/* Ambient Neon Aura Behind 3D Portrait */}
      <div
        className={`absolute rounded-full bg-gradient-to-tr from-[#367BFF]/25 via-[#9B5CFF]/20 to-[#00D9FF]/25 blur-[75px] animate-pulse-glow pointer-events-none ${
          isHero ? 'w-72 h-72 sm:w-96 sm:h-96 lg:w-[440px] lg:h-[440px]' : 'w-72 h-72 sm:w-80 sm:h-80'
        }`}
      />

      {/* 3D Perspective Container */}
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onTouchMove={handleTouchMove}
        onPointerLeave={handleResetTilt}
        onTouchEnd={handleResetTilt}
        onClick={() => setIsFlipped((prev) => !prev)}
        style={{ perspective: 1300 }}
        className={`relative z-10 w-full cursor-pointer group touch-pan-y ${
          isHero
            ? 'max-w-[295px] sm:max-w-[375px] md:max-w-[410px] lg:max-w-[445px] aspect-[448/487]'
            : 'max-w-[330px] sm:max-w-[370px] aspect-[4/5]'
        }`}
      >
        {/* Outer 3D Tilt & Floating Levitation Wrapper */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          animate={
            isInteracting
              ? { y: 0 }
              : {
                  y: [0, -10, 0],
                  rotateY: [0, 3, 0, -3, 0],
                }
          }
          transition={{
            y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
            rotateY: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative w-full h-full"
        >
          {/* Back Floating Holographic Frame (Deep Z Layer) */}
          <div
            style={{ transform: 'translateZ(-42px)' }}
            className="absolute -inset-3 sm:-inset-4 rounded-3xl border border-[#367BFF]/35 bg-[#0B1026]/45 backdrop-blur-sm pointer-events-none shadow-[0_0_40px_rgba(54,123,255,0.2)]"
          >
            {/* Corner Tech Brackets */}
            <span className="absolute -top-1 -left-1 w-5 h-5 border-t-2 border-l-2 border-[#00D9FF] rounded-tl-md" />
            <span className="absolute -top-1 -right-1 w-5 h-5 border-t-2 border-r-2 border-[#9B5CFF] rounded-tr-md" />
            <span className="absolute -bottom-1 -left-1 w-5 h-5 border-b-2 border-l-2 border-[#9B5CFF] rounded-bl-md" />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 border-b-2 border-r-2 border-[#00D9FF] rounded-br-md" />
          </div>

          {/* 3D Flipping Inner Prism */}
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.75, type: 'spring', stiffness: 120, damping: 16 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full h-full"
          >
            {/* ================= FRONT FACE: CINEMATIC PORTRAIT ================= */}
            <div
              style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}
              className="absolute inset-0 rounded-3xl overflow-hidden glass-panel border border-[#00D9FF]/45 shadow-[0_30px_70px_-15px_rgba(54,123,255,0.45)] bg-[#050816]"
            >
              <img
                src="/images/navin-cinematic.jpg"
                alt="Navin Kumar - Software Engineer Cinematic Portrait"
                className="w-full h-full object-cover object-top scale-[1.02] group-hover:scale-105 transition-transform duration-700"
              />

              {/* Subtle Holographic Bottom Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/90 via-transparent to-[#050816]/15 pointer-events-none" />

              {/* Dynamic Cursor Specular Glare */}
              <motion.div
                style={{ background: glareBackground }}
                className="absolute inset-0 pointer-events-none mix-blend-screen"
              />

              {/* Holographic Scanline Sweep */}
              <div className="absolute inset-x-0 h-28 hologram-line animate-scanline opacity-35 pointer-events-none" />

              {/* Bottom Identity Glass Plate (Popped forward in Z-space) */}
              <div
                style={{ transform: 'translateZ(35px)' }}
                className="absolute bottom-3.5 sm:bottom-4 inset-x-3.5 sm:inset-x-4 p-3 sm:p-4 rounded-2xl bg-[#0B1026]/80 backdrop-blur-xl border border-white/15 flex items-center justify-between gap-2 shadow-2xl"
              >
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-bold text-white tracking-wide truncate">
                    Navin Kumar
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono text-[#00D9FF] truncate">
                    Software Engineer • AI &amp; Robotics
                  </div>
                </div>
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#367BFF]/20 border border-[#367BFF]/45 flex items-center justify-center text-[#00D9FF] shrink-0">
                  <Cpu size={17} />
                </div>
              </div>
            </div>

            {/* ================= BACK FACE: STUDIO HEADSHOT ================= */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-0 rounded-3xl overflow-hidden glass-panel border border-[#9B5CFF]/55 shadow-[0_30px_70px_-15px_rgba(155,92,255,0.45)] bg-gradient-to-b from-[#1a2547] via-[#101A35] to-[#050816]"
            >
              <div className="absolute inset-3 sm:inset-4 rounded-2xl overflow-hidden bg-gradient-to-b from-slate-200/95 via-slate-100/95 to-slate-300/90 shadow-inner">
                <img
                  src="/images/navin-portrait.jpg"
                  alt="Navin Kumar - Studio Portrait"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050816] via-[#050816]/75 to-transparent" />
              </div>

              <motion.div
                style={{ background: glareBackground }}
                className="absolute inset-0 pointer-events-none mix-blend-screen"
              />

              <div
                style={{ transform: 'translateZ(40px)' }}
                className="absolute top-5 left-5 px-3 py-1 rounded-full bg-[#050816]/85 backdrop-blur-md border border-[#9B5CFF]/50 flex items-center gap-1.5 shadow-lg"
              >
                <Sparkles size={11} className="text-[#9B5CFF]" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-white">
                  STUDIO PROFILE
                </span>
              </div>

              <div
                style={{ transform: 'translateZ(35px)' }}
                className="absolute bottom-5 inset-x-5 p-3.5 rounded-2xl bg-[#0B1026]/90 backdrop-blur-xl border border-[#9B5CFF]/35 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-bold text-white tracking-wide truncate">
                    Navin Kumar
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono text-[#9B5CFF] truncate">
                    Full Stack Developer • B.Tech 2026
                  </div>
                </div>
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#9B5CFF]/20 border border-[#9B5CFF]/45 flex items-center justify-center text-[#9B5CFF] shrink-0">
                  <Code2 size={17} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating 3D Parallax HUD Badges (Safe inside mobile margins, popped forward on desktop) */}
          <div
            style={{ transform: 'translateZ(65px)' }}
            className="flex absolute right-2 sm:-right-4 lg:-right-6 top-6 sm:top-10 px-2.5 sm:px-3.5 py-1.5 rounded-xl glass-panel border border-[#367BFF]/45 text-[10px] sm:text-xs font-mono text-white shadow-xl items-center gap-1.5 pointer-events-none"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>8.94 CGPA</span>
          </div>

          <div
            style={{ transform: 'translateZ(60px)' }}
            className="flex absolute left-2 sm:-left-4 lg:-left-6 top-20 sm:top-24 px-2.5 sm:px-3.5 py-1.5 rounded-xl glass-panel border border-[#9B5CFF]/45 text-[10px] sm:text-xs font-mono text-[#00D9FF] shadow-xl items-center gap-1.5 pointer-events-none"
          >
            <Code2 size={12} className="text-[#9B5CFF]" />
            <span>Full Stack &amp; AI</span>
          </div>
        </motion.div>
      </div>

      {/* Interactive 3D Control Bar Underneath */}
      <div className="relative z-10 mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setIsFlipped((prev) => !prev)}
          className="px-4 py-2 rounded-full glass-panel border border-[#367BFF]/40 hover:border-[#00D9FF] text-xs font-mono text-gray-200 hover:text-[#00D9FF] transition-all flex items-center gap-2 shadow-lg group"
        >
          <RefreshCw
            size={13}
            className={`text-[#00D9FF] transition-transform duration-500 ${
              isFlipped ? 'rotate-180' : 'group-hover:rotate-90'
            }`}
          />
          <span>{isFlipped ? 'View Cinematic 3D' : 'Flip 3D Portrait'}</span>
        </button>

        <span className="px-3 py-1.5 rounded-full bg-[#0B1026]/80 border border-white/10 text-[11px] font-mono text-gray-400 flex items-center gap-1.5">
          <Move3d size={13} className="text-[#9B5CFF]" />
          <span className="hidden sm:inline">Move cursor to tilt • Click to flip</span>
          <span className="sm:hidden">Drag to tilt • Tap to flip</span>
        </span>
      </div>
    </div>
  );
}
