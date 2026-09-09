import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Sparkles, RotateCcw } from "lucide-react";
import { HandDrawnUnderline } from "../components/ui/HandDoodles";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { soundManager } from "../utils/sound";

interface HeroProps {
  onExploreWork: () => void;
  onOpenContact?: () => void;
  onOpenPlayground?: () => void;
  onCopyEmail?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreWork,
  onOpenContact,
}) => {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<"drawing" | "typing" | "complete">("drawing");
  const [typedIndex, setTypedIndex] = useState(0);
  const [liveWidth, setLiveWidth] = useState(100);
  const [liveHeight, setLiveHeight] = useState(60);

  const PART1 = "Designing 0➔1 systems ";
  const PART2 = "that scale,";
  const PART3 = "without the fluff.";
  const FULL_HEADLINE = PART1 + PART2 + " " + PART3;

  // Run auto sequence on mount or replay
  const startAutoSequence = () => {
    if (reducedMotion) {
      setPhase("complete");
      setTypedIndex(FULL_HEADLINE.length);
      setLiveWidth(1440);
      setLiveHeight(900);
      return;
    }

    soundManager.playSnap();
    setPhase("drawing");
    setTypedIndex(0);
    setLiveWidth(100);
    setLiveHeight(60);

    // Phase 1: Draw box over 700ms
    const startTime = Date.now();
    const drawInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / 700);
      setLiveWidth(Math.round(1440 * progress));
      setLiveHeight(Math.round(900 * progress));

      if (progress >= 1) {
        clearInterval(drawInterval);
        setPhase("typing");
      }
    }, 16);
  };

  useEffect(() => {
    startAutoSequence();
  }, [reducedMotion]);

  // Handle typing phase
  useEffect(() => {
    if (phase !== "typing") return;

    const typeInterval = setInterval(() => {
      setTypedIndex((prev) => {
        const next = prev + 1;
        if (next % 3 === 0) {
          soundManager.playHover();
        }
        if (next >= FULL_HEADLINE.length) {
          clearInterval(typeInterval);
          setPhase("complete");
          soundManager.playClick();
          return FULL_HEADLINE.length;
        }
        return next;
      });
    }, 24); // ~24ms per character

    return () => clearInterval(typeInterval);
  }, [phase]);

  // Compute text slices based on typedIndex
  const currentChars = phase === "complete" ? FULL_HEADLINE.length : typedIndex;
  const text1 = PART1.slice(0, Math.min(PART1.length, currentChars));
  const text2 =
    currentChars > PART1.length
      ? PART2.slice(0, Math.min(PART2.length, currentChars - PART1.length))
      : "";
  const text3 =
    currentChars > PART1.length + PART2.length
      ? PART3.slice(0, currentChars - PART1.length - PART2.length)
      : "";

  return (
    <div className="relative w-full min-h-[85vh] flex flex-col justify-center items-center px-4 sm:px-6 pt-20 pb-12 select-none overflow-hidden">
      
      {/* ─────────────────────────────────────────────────────────────
          1. CONTINUOUS MORPHING AMBIENT LIGHT AURA (ALWAYS ACTIVE)
          ───────────────────────────────────────────────────────────── */}
      <motion.div
        animate={{
          opacity: [0.35, 0.7, 0.35],
          scale: [0.9, 1.1, 0.9],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] bg-gradient-to-tr from-blue-500/20 via-indigo-500/25 to-sky-400/20 blur-[120px] rounded-full pointer-events-none z-0"
      />

      <section
        id="hero"
        className="relative flex flex-col justify-center items-center text-center max-w-4xl w-full mx-auto p-6 sm:p-10 min-h-[440px] sm:min-h-[480px] z-10"
      >
        {/* ─────────────────────────────────────────────────────────────
            2. FIGMA BOUNDING BOX & CONTINUOUS PULSING GUIDES
            ───────────────────────────────────────────────────────────── */}
        <div className="absolute inset-0 pointer-events-none z-[100] overflow-visible block">
          <motion.div
            initial={false}
            animate={{
              width: phase === "drawing" ? `${(liveWidth / 1440) * 100}%` : "100%",
              height: phase === "drawing" ? `${(liveHeight / 900) * 100}%` : "100%",
            }}
            transition={{ duration: 0.05, ease: "linear" }}
            className="absolute border-2 border-[#2563EB] rounded-none shadow-[0_0_0_1px_rgba(255,255,255,0.6)] left-0 top-0 z-10"
          >
            {/* Live Guides during Drawing Phase */}
            {phase === "drawing" && (
              <div className="absolute inset-0">
                <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed border-[#E62E9B] -translate-y-1/2 opacity-80" />
                <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dashed border-[#E62E9B] -translate-x-1/2 opacity-80" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#E62E9B] text-white px-2 py-0.5 text-[9px] font-mono font-bold">
                  {liveWidth} × {liveHeight}
                </div>
              </div>
            )}

            {/* Top Left Figma Tab Bar & Replay Button */}
            <div className="absolute -top-7 left-0 bg-[#2563EB] text-white px-2 sm:px-3 py-1 rounded-none font-mono text-[11px] sm:text-xs font-bold flex items-center gap-1 sm:gap-1.5 shadow-xs whitespace-nowrap pointer-events-auto z-30">
              <span>#</span>
              <span>hero</span>
              <span className="hidden sm:inline text-blue-200 font-normal">
                · Auto Layout [Shift+A] ⊞
              </span>
              <button
                onClick={() => startAutoSequence()}
                onMouseEnter={() => soundManager.playHover()}
                className="hover:bg-blue-600 text-blue-100 transition-all flex items-center gap-1 ml-1 sm:ml-2 font-mono text-[10px] bg-blue-700/90 px-1.5 sm:px-2 py-0.5 rounded cursor-pointer active:scale-95 shadow-2xs"
                title="Replay Auto Hero Construction"
              >
                <RotateCcw size={10} className={phase !== "complete" ? "animate-spin text-blue-200" : ""} />
                <span>{phase !== "complete" ? "Building..." : "Replay ↺"}</span>
              </button>
            </div>

            {/* Figma Transform Handles */}
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -top-1.5 -left-1.5 shadow-xs" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -top-1.5 left-1/2 -translate-x-1/2 shadow-xs" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -top-1.5 -right-1.5 shadow-xs" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute top-1/2 -translate-y-1/2 -left-1.5 shadow-xs" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute top-1/2 -translate-y-1/2 -right-1.5 shadow-xs" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -bottom-1.5 -left-1.5 shadow-xs" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -bottom-1.5 left-1/2 -translate-x-1/2 shadow-xs" />
          </motion.div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            3. DYNAMIC FLOATING FIGMA COLLABORATOR CURSOR
            Constantly floats & inspects canvas when complete!
            ───────────────────────────────────────────────────────────── */}
        {!reducedMotion && (
          <AnimatePresence mode="wait">
            {phase !== "complete" ? (
              <motion.div
                key="construction-cursor"
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{
                  x: phase === "drawing" ? (liveWidth / 1440) * Math.min(typeof window !== "undefined" ? window.innerWidth * 0.65 : 450, 450) : 160,
                  y: phase === "drawing" ? (liveHeight / 900) * 220 : 90,
                  opacity: 1,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1, ease: "linear" }}
                className="absolute top-4 left-4 pointer-events-none z-[120] block"
              >
                <svg width="22" height="26" viewBox="0 0 20 24" fill="none" className="drop-shadow-md">
                  <path
                    d="M2.5 1.5L17.5 13.5H9.5L5.5 22.5L2.5 1.5Z"
                    fill="#2563EB"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="bg-[#2563EB] text-white px-2 py-0.5 rounded-none font-mono text-[10px] font-bold whitespace-nowrap shadow-md ml-3 -mt-2">
                  {phase === "drawing"
                    ? `Dragging #hero (${liveWidth} × ${liveHeight}) 📐`
                    : "Text Tool [T] ✍️"}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="idle-floating-cursor"
                initial={{ opacity: 0, x: 200, y: 100 }}
                animate={{
                  opacity: [0, 1, 1, 1, 0.8, 1],
                  x: [120, 380, 240, 490, 140, 120],
                  y: [30, 140, 210, 70, 160, 30],
                  rotate: [-4, 6, -2, 5, -3, -4],
                }}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-4 left-4 pointer-events-none z-[120] hidden sm:block"
              >
                <svg width="22" height="26" viewBox="0 0 20 24" fill="none" className="drop-shadow-md">
                  <path
                    d="M2.5 1.5L17.5 13.5H9.5L5.5 22.5L2.5 1.5Z"
                    fill="#2563EB"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="bg-[#2563EB] text-white px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold whitespace-nowrap shadow-md ml-3 -mt-2 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>Yash (Me) ✨</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* ─────────────────────────────────────────────────────────────
            4. HEADER BADGES & AVAILABILITY PILL
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: phase === "drawing" ? 0 : 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-4"
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -1 }}
            onMouseEnter={() => soundManager.playHover()}
            className="px-3.5 py-1 bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-full shadow-2xs text-xs font-sans flex items-center gap-2 select-none cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-ping" />
            <span className="font-bold text-[#0F172A]">Yash Ramdas</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 font-mono text-[11px]">Product Designer</span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -1 }}
            onMouseEnter={() => soundManager.playHover()}
            className="relative inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50/90 backdrop-blur-md border border-emerald-200/90 rounded-full text-xs font-sans text-emerald-800 shadow-2xs select-none cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold tracking-tight">AVAILABLE IMMEDIATELY</span>
          </motion.div>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            5. DYNAMIC SHIMMER HEADLINE
            ───────────────────────────────────────────────────────────── */}
        <h1 className="hero-text-knockout font-sans font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-[#0F172A] leading-[1.05] max-w-4xl mx-auto mb-5 min-h-[160px] sm:min-h-[220px] flex flex-col justify-center relative">
          <span>
            <span>{text1}</span>
            {text2 && (
              <motion.span
                animate={{
                  scale: [1, 1.02, 1],
                  rotate: [-1, -2, -1],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="font-handwriting font-bold text-5xl sm:text-7xl lg:text-8xl text-[#2563EB] tracking-normal inline-block relative ml-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 bg-clip-text text-transparent"
              >
                {text2}
              </motion.span>
            )}
          </span>

          {text3 && (
            <span className="block mt-1">
              <span className="font-handwriting font-bold text-5xl sm:text-7xl lg:text-8xl text-[#0F172A] tracking-normal inline-block transform -rotate-1 relative">
                {text3}
                {/* Hand-drawn Underline */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: phase === "complete" ? 1 : 0.6 }}
                  transition={{ duration: 0.3 }}
                  className="absolute -bottom-3 sm:-bottom-4 left-0 w-full"
                >
                  <HandDrawnUnderline color="#2563EB" className="w-full h-4 sm:h-6" />
                </motion.div>
              </span>
            </span>
          )}
        </h1>

        {/* Subtitle Line */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: phase === "drawing" ? 0 : 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="hero-text-knockout font-sans text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed font-normal"
        >
          Hey, I&apos;m <strong className="text-slate-900 font-bold">Yash Ramdas</strong>.{" "}
          Designing high-density enterprise software, AI platforms, and complex SaaS canvases.
        </motion.p>

        {/* ─────────────────────────────────────────────────────────────
            6. CTA BUTTONS
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: phase === "drawing" ? 0 : 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md mx-auto"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => soundManager.playHover()}
            onClick={() => {
              soundManager.playClick();
              onExploreWork();
            }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="w-full sm:w-auto px-7 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full font-sans text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <span>Explore Selected Work</span>
            <ArrowDown size={14} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={() => soundManager.playHover()}
            onClick={() => {
              soundManager.playClick();
              onOpenContact?.();
            }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="w-full sm:w-auto px-7 py-3.5 bg-slate-900 hover:bg-[#2563EB] text-white rounded-full font-sans text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <span>Get in Touch</span>
            <Sparkles size={14} />
          </motion.button>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            7. BUOYANT PAPER STICKY NOTE CARDS (CONTINUOUS DYNAMIC FLOAT)
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "complete" ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="hidden lg:block pointer-events-auto"
        >
          {/* Kerala / Hyd Dossier Sticky */}
          <motion.div
            animate={{
              y: [0, -8, 0, 8, 0],
              rotate: [-6, -3, -6, -8, -6],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.1, rotate: 0, zIndex: 40 }}
            onMouseEnter={() => soundManager.playHover()}
            className="absolute top-20 -left-12 z-30 cursor-grab active:cursor-grabbing"
          >
            <div className="absolute -top-3.5 -right-2 z-30 px-2.5 py-0.5 bg-[#EA580C] text-white font-black font-sans text-[11px] rounded-md shadow-md border border-white rotate-12 flex items-center gap-1">
              <span>📍 DOSSIER</span>
            </div>
            <div className="w-48 p-4 bg-[#DCFCE7] text-[#14532D] rounded-[8px] shadow-md border border-[#86EFAC] text-left">
              <div className="font-sans text-[9px] font-bold uppercase tracking-wider text-emerald-800 mb-1">
                HYDERABAD, INDIA
              </div>
              <p className="font-handwriting text-base leading-snug text-[#14532D]">
                &quot;Kerala roots 🌴 · Hyderabad craft 🏛️&quot;
              </p>
              <div className="mt-2 text-[10px] font-sans font-semibold text-emerald-900 opacity-70">
                — 4+ Yrs Product Design
              </div>
            </div>
          </motion.div>

          {/* Design Systems ROI Sticky */}
          <motion.div
            animate={{
              y: [0, 8, 0, -8, 0],
              rotate: [6, 8, 6, 3, 6],
            }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            whileHover={{ scale: 1.1, rotate: 0, zIndex: 40 }}
            onMouseEnter={() => soundManager.playHover()}
            className="absolute top-24 -right-12 z-30 cursor-grab active:cursor-grabbing"
          >
            <div className="absolute -top-3.5 -left-2 z-30 px-2.5 py-0.5 bg-[#E62E9B] text-white font-black font-sans text-[11px] rounded-md shadow-md border border-white -rotate-12 flex items-center gap-1">
              <span>✨ CRAFT</span>
            </div>
            <div className="w-48 p-4 bg-[#FEF08A] text-[#854D0E] rounded-[8px] shadow-md border border-[#FACC15] text-left">
              <div className="font-sans text-[9px] font-bold uppercase tracking-wider text-amber-800 mb-1">
                DESIGN SYSTEMS // ROI
              </div>
              <p className="font-handwriting text-base leading-snug text-[#713F12]">
                &quot;Built 120+ component design system used across 3 Enterprise AI products.&quot;
              </p>
              <div className="mt-2 text-[10px] font-sans font-semibold text-amber-900 opacity-70">
                — Zero UI debt
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};
