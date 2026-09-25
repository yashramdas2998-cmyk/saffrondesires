import React, { useState } from "react";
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

// Framer Motion Spring Easing Constants
const SMOOTH_SPRING = { type: "spring", stiffness: 280, damping: 26 };
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export const Hero: React.FC<HeroProps> = ({
  onExploreWork,
  onOpenContact,
}) => {
  const reducedMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  const handleReplay = () => {
    soundManager.playSnap();
    setReplayKey((prev) => prev + 1);
  };

  return (
    <div className="relative w-full min-h-[85vh] flex flex-col justify-center items-center px-4 sm:px-6 pt-20 pb-12 select-none overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. CONTINUOUS MORPHING AMBIENT LIGHT AURA (HARDWARE ACCELERATED)
          ───────────────────────────────────────────────────────────── */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [0.92, 1.05, 0.92],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[380px] bg-gradient-to-tr from-blue-500/15 via-indigo-500/20 to-sky-400/15 blur-[120px] rounded-full pointer-events-none z-0"
      />

      <section
        id="hero"
        key={replayKey}
        className="relative flex flex-col justify-center items-center text-center max-w-4xl w-full mx-auto p-6 sm:p-10 min-h-[440px] sm:min-h-[480px] z-10"
      >
        {/* ─────────────────────────────────────────────────────────────
            2. FIGMA BOUNDING BOX & INTERACTIVE CANVAS FRAME
            ───────────────────────────────────────────────────────────── */}
        <div className="absolute inset-0 pointer-events-none z-[100] overflow-visible block">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="absolute border-2 border-[#2563EB] rounded-none shadow-[0_0_0_1px_rgba(255,255,255,0.8)] inset-0 z-10"
          >
            {/* Top Left Figma Frame Header Bar */}
            <div className="absolute -top-7 left-0 bg-[#2563EB] text-white px-2.5 sm:px-3 py-1 rounded-none font-mono text-[11px] sm:text-xs font-bold flex items-center gap-1.5 shadow-xs whitespace-nowrap pointer-events-auto z-30">
              <span>#</span>
              <span>hero</span>
              <span className="hidden sm:inline text-blue-200 font-normal">
                · Auto Layout [Shift+A] ⊞
              </span>
              <button
                onClick={handleReplay}
                onMouseEnter={() => soundManager.playHover()}
                className="hover:bg-blue-600 text-blue-100 transition-all flex items-center gap-1 ml-1.5 sm:ml-2 font-mono text-[10px] bg-blue-700/90 px-2 py-0.5 rounded cursor-pointer active:scale-95 shadow-2xs"
                title="Replay Animation Sequence"
              >
                <RotateCcw size={10} />
                <span>Replay ↺</span>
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
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -bottom-1.5 -right-1.5 shadow-xs" />
          </motion.div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            3. REALISTIC COLLABORATOR FIGMA CURSORS (PHYSICS SPRING MOTION)
            ───────────────────────────────────────────────────────────── */}
        {!reducedMotion && (
          <>
            {/* Cursor 1: Yash (Me) — Primary Designer Cursor */}
            <motion.div
              initial={{ x: -100, y: -40, opacity: 0 }}
              animate={{
                x: [ -80, 240, 180, 420, 120 ],
                y: [ -20, 80, 160, 40, 30 ],
                opacity: [ 0, 1, 1, 1, 1 ],
              }}
              transition={{
                duration: 16,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              className="absolute top-6 left-8 pointer-events-none z-[120] hidden sm:block"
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
              <div className="bg-[#2563EB] text-white px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold whitespace-nowrap shadow-md ml-3 -mt-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Yash (Me) ✨</span>
              </div>
            </motion.div>

            {/* Cursor 2: Sarah (PM) — Reviewing Header */}
            <motion.div
              initial={{ x: 500, y: -20, opacity: 0 }}
              animate={{
                x: [ 450, 280, 360, 140, 450 ],
                y: [ -10, 60, -30, 40, -10 ],
                opacity: [ 0, 1, 1, 1, 1 ],
              }}
              transition={{
                duration: 18,
                delay: 1,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              className="absolute top-4 right-12 pointer-events-none z-[120] hidden md:block"
            >
              <svg width="22" height="26" viewBox="0 0 20 24" fill="none" className="drop-shadow-md">
                <path
                  d="M2.5 1.5L17.5 13.5H9.5L5.5 22.5L2.5 1.5Z"
                  fill="#E62E9B"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="bg-[#E62E9B] text-white px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold whitespace-nowrap shadow-md ml-3 -mt-2">
                <span>PM (Sarah) 💬</span>
              </div>
            </motion.div>

            {/* Cursor 3: Frontend Dev — Inspecting Systems */}
            <motion.div
              initial={{ x: -40, y: 180, opacity: 0 }}
              animate={{
                x: [ -20, 150, 80, 280, -20 ],
                y: [ 160, 220, 140, 190, 160 ],
                opacity: [ 0, 1, 1, 1, 1 ],
              }}
              transition={{
                duration: 20,
                delay: 2,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
              className="absolute bottom-16 left-6 pointer-events-none z-[120] hidden lg:block"
            >
              <svg width="22" height="26" viewBox="0 0 20 24" fill="none" className="drop-shadow-md">
                <path
                  d="M2.5 1.5L17.5 13.5H9.5L5.5 22.5L2.5 1.5Z"
                  fill="#10B981"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="bg-[#10B981] text-white px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold whitespace-nowrap shadow-md ml-3 -mt-2">
                <span>Frontend Dev ⚡</span>
              </div>
            </motion.div>
          </>
        )}

        {/* ─────────────────────────────────────────────────────────────
            4. HEADER BADGES & AVAILABILITY PILL
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-center justify-center gap-2.5 mb-6"
        >
          <motion.div
            whileHover={{ scale: 1.04, y: -1 }}
            onMouseEnter={() => soundManager.playHover()}
            className="px-4 py-1.5 bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xs rounded-full text-xs font-sans flex items-center gap-2 select-none cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-ping" />
            <span className="font-bold text-[#0F172A]">Yash Ramdas</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-600 font-mono text-[11px] font-bold">Product Designer</span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.04, y: -1 }}
            onMouseEnter={() => soundManager.playHover()}
            className="relative inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50/95 backdrop-blur-md border border-emerald-200/90 rounded-full text-xs font-sans text-emerald-800 shadow-2xs select-none cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold tracking-tight">AVAILABLE IMMEDIATELY</span>
          </motion.div>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            5. HEADLINE WITH 100% VISIBILITY FOR "THAT SCALE,"
            ───────────────────────────────────────────────────────────── */}
        <motion.h1
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
          className="font-sans font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight text-[#0F172A] leading-[1.1] max-w-4xl mx-auto mb-6 text-center"
        >
          {/* Line 1: Designing 0➔1 systems */}
          <span className="block font-black text-[#0F172A]">
            Designing 0➔1 systems
          </span>

          {/* Line 2: "that scale," — HIGH CONTRAST & 100% VISIBLE */}
          <span className="inline-flex items-center justify-center gap-2 my-1 flex-wrap">
            <motion.span
              initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.35, ...SMOOTH_SPRING }}
              className="inline-block px-3.5 py-1 rounded-2xl bg-blue-50 border-2 border-blue-500/80 text-[#2563EB] font-black tracking-tight shadow-xs text-4xl sm:text-6xl lg:text-7xl"
            >
              that scale,
            </motion.span>
          </span>

          {/* Line 3: without the fluff. */}
          <span className="block mt-2">
            <span className="font-handwriting font-bold text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] tracking-normal inline-block transform -rotate-1 relative">
              without the fluff.
              {/* Hand-drawn Underline */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.55, ease: EASE_OUT_EXPO }}
                className="absolute -bottom-3 sm:-bottom-4 left-0 w-full origin-left"
              >
                <HandDrawnUnderline color="#2563EB" className="w-full h-4 sm:h-6" />
              </motion.div>
            </span>
          </span>
        </motion.h1>

        {/* Subtitle Description Line */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: EASE_OUT_EXPO }}
          className="font-sans text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed font-normal"
        >
          Hey, I&apos;m <strong className="text-slate-900 font-bold">Yash Ramdas</strong>.{" "}
          Designing high-density enterprise software, AI platforms, and complex SaaS canvases.
        </motion.p>

        {/* ─────────────────────────────────────────────────────────────
            6. CTA BUTTONS
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45, ease: EASE_OUT_EXPO }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md mx-auto"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onMouseEnter={() => soundManager.playHover()}
            onClick={() => {
              soundManager.playClick();
              onExploreWork();
            }}
            transition={SMOOTH_SPRING}
            className="w-full sm:w-auto px-7 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full font-sans text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <span>Explore Selected Work</span>
            <ArrowDown size={14} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onMouseEnter={() => soundManager.playHover()}
            onClick={() => {
              soundManager.playClick();
              onOpenContact?.();
            }}
            transition={SMOOTH_SPRING}
            className="w-full sm:w-auto px-7 py-3.5 bg-slate-900 hover:bg-[#2563EB] text-white rounded-full font-sans text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <span>Get in Touch</span>
            <Sparkles size={14} />
          </motion.button>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            7. BUOYANT PAPER STICKY NOTE CARDS (NATURAL ORGANIC FLOAT)
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="hidden lg:block pointer-events-auto"
        >
          {/* Kerala / Hyd Dossier Sticky */}
          <motion.div
            animate={{
              y: [0, -6, 0, 6, 0],
              rotate: [-6, -4, -6, -8, -6],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 40 }}
            onMouseEnter={() => soundManager.playHover()}
            className="absolute top-20 -left-12 z-30 cursor-grab active:cursor-grabbing"
          >
            <div className="absolute -top-3.5 -right-2 z-30 px-2.5 py-0.5 bg-[#EA580C] text-white font-black font-sans text-[11px] rounded-md shadow-md border border-white rotate-12 flex items-center gap-1">
              <span>📍 DOSSIER</span>
            </div>
            <div className="w-48 p-4 bg-[#DCFCE7] text-[#14532D] rounded-[10px] shadow-md border border-[#86EFAC] text-left">
              <div className="font-sans text-[9px] font-bold uppercase tracking-wider text-emerald-800 mb-1">
                HYDERABAD, INDIA
              </div>
              <p className="font-handwriting text-base leading-snug text-[#14532D]">
                &quot;Kerala roots 🌴 · Hyderabad craft 🏛️&quot;
              </p>
              <div className="mt-2 text-[10px] font-sans font-semibold text-emerald-900 opacity-75">
                — 4+ Yrs Product Design
              </div>
            </div>
          </motion.div>

          {/* Design Systems ROI Sticky */}
          <motion.div
            animate={{
              y: [0, 6, 0, -6, 0],
              rotate: [6, 8, 6, 4, 6],
            }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            whileHover={{ scale: 1.08, rotate: 0, zIndex: 40 }}
            onMouseEnter={() => soundManager.playHover()}
            className="absolute top-24 -right-12 z-30 cursor-grab active:cursor-grabbing"
          >
            <div className="absolute -top-3.5 -left-2 z-30 px-2.5 py-0.5 bg-[#E62E9B] text-white font-black font-sans text-[11px] rounded-md shadow-md border border-white -rotate-12 flex items-center gap-1">
              <span>✨ CRAFT</span>
            </div>
            <div className="w-48 p-4 bg-[#FEF08A] text-[#854D0E] rounded-[10px] shadow-md border border-[#FACC15] text-left">
              <div className="font-sans text-[9px] font-bold uppercase tracking-wider text-amber-800 mb-1">
                DESIGN SYSTEMS // ROI
              </div>
              <p className="font-handwriting text-base leading-snug text-[#713F12]">
                &quot;Built 120+ component design system used across 3 Enterprise AI products.&quot;
              </p>
              <div className="mt-2 text-[10px] font-sans font-semibold text-amber-900 opacity-75">
                — Zero UI debt
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};
