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
  const [phase, setPhase] = useState<"drawing" | "draft_typing" | "deleting" | "final_typing" | "complete">("drawing");
  const [displayedText, setDisplayedText] = useState("");
  const [liveWidth, setLiveWidth] = useState(100);
  const [liveHeight, setLiveHeight] = useState(60);

  const DRAFT_TEXT = "Designing noisy pixel clutter...";
  const FINAL_PART1 = "Designing 0➔1 systems ";
  const FINAL_PART2 = "that scale,";
  const FINAL_PART3 = "without the fluff.";
  const FINAL_FULL_TEXT = FINAL_PART1 + FINAL_PART2 + " " + FINAL_PART3;

  // Run initial auto sequence
  const startAutoSequence = () => {
    if (reducedMotion) {
      setPhase("complete");
      setDisplayedText(FINAL_FULL_TEXT);
      setLiveWidth(1440);
      setLiveHeight(900);
      return;
    }

    soundManager.playSnap();
    setPhase("drawing");
    setDisplayedText("");
    setLiveWidth(100);
    setLiveHeight(60);

    // Phase 1: Draw box over 650ms using requestAnimationFrame for 60fps smoothness
    const startTime = performance.now();
    const duration = 650;

    const animateBox = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setLiveWidth(Math.round(1440 * easeProgress));
      setLiveHeight(Math.round(900 * easeProgress));

      if (progress < 1) {
        requestAnimationFrame(animateBox);
      } else {
        setPhase("draft_typing");
      }
    };

    requestAnimationFrame(animateBox);
  };

  useEffect(() => {
    startAutoSequence();
  }, [reducedMotion]);

  // Handle Phase 2 (Draft Typing), Phase 3 (Deleting), Phase 4 (Final Typing)
  useEffect(() => {
    if (phase === "drawing" || phase === "complete") return;

    let timeout: any;

    if (phase === "draft_typing") {
      if (displayedText.length < DRAFT_TEXT.length) {
        timeout = setTimeout(() => {
          soundManager.playKeyClick();
          setDisplayedText(DRAFT_TEXT.slice(0, displayedText.length + 1));
        }, 32);
      } else {
        // Pause before deleting
        timeout = setTimeout(() => {
          setPhase("deleting");
        }, 450);
      }
    } else if (phase === "deleting") {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          soundManager.playKeyBackspace();
          setDisplayedText((prev) => prev.slice(0, -1));
        }, 18);
      } else {
        // Pause before typing final text
        timeout = setTimeout(() => {
          setPhase("final_typing");
        }, 250);
      }
    } else if (phase === "final_typing") {
      if (displayedText.length < FINAL_FULL_TEXT.length) {
        timeout = setTimeout(() => {
          soundManager.playKeyClick();
          setDisplayedText(FINAL_FULL_TEXT.slice(0, displayedText.length + 1));
        }, 25);
      } else {
        soundManager.playClick();
        setPhase("complete");
      }
    }

    return () => clearTimeout(timeout);
  }, [phase, displayedText]);

  // Compute text rendering for final output
  const isFinalPhase = phase === "final_typing" || phase === "complete";
  const finalChars = isFinalPhase ? displayedText : "";

  const text1 = FINAL_PART1.slice(0, Math.min(FINAL_PART1.length, finalChars.length));
  const text2 =
    finalChars.length > FINAL_PART1.length
      ? FINAL_PART2.slice(0, Math.min(FINAL_PART2.length, finalChars.length - FINAL_PART1.length))
      : "";
  const text3 =
    finalChars.length > FINAL_PART1.length + FINAL_PART2.length
      ? FINAL_PART3.slice(0, finalChars.length - FINAL_PART1.length - FINAL_PART2.length)
      : "";

  return (
    <div className="relative w-full min-h-[85vh] flex flex-col justify-center items-center px-4 sm:px-6 pt-20 pb-12 overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. CONTINUOUS MORPHING AMBIENT LIGHT AURA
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
        className="relative flex flex-col justify-center items-center text-center max-w-4xl w-full mx-auto p-6 sm:p-10 min-h-[440px] sm:min-h-[480px] z-20 pointer-events-auto"
      >
        {/* ─────────────────────────────────────────────────────────────
            2. FIGMA BOUNDING BOX & DRAWING GUIDES
            ───────────────────────────────────────────────────────────── */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-visible block">
          <motion.div
            initial={false}
            animate={{
              width: phase === "drawing" ? `${(liveWidth / 1440) * 100}%` : "100%",
              height: phase === "drawing" ? `${(liveHeight / 900) * 100}%` : "100%",
            }}
            transition={{ duration: 0.05, ease: "linear" }}
            className="absolute border-2 border-[#2563EB] rounded-none shadow-[0_0_0_1px_rgba(255,255,255,0.8)] left-0 top-0 z-10"
          >
            {/* Live Alignment Guides during Drawing Phase */}
            {phase === "drawing" && (
              <div className="absolute inset-0">
                <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed border-[#E62E9B] -translate-y-1/2 opacity-80" />
                <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dashed border-[#E62E9B] -translate-x-1/2 opacity-80" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#E62E9B] text-white px-2 py-0.5 text-[9px] font-mono font-bold">
                  #hero ({liveWidth} × {liveHeight})
                </div>
              </div>
            )}

            {/* Top Left Figma Frame Header Bar */}
            <div className="absolute -top-7 left-0 bg-[#2563EB] text-white px-2.5 sm:px-3 py-1 rounded-none font-mono text-[11px] sm:text-xs font-bold flex items-center gap-1.5 shadow-xs whitespace-nowrap pointer-events-auto z-30">
              <span>#</span>
              <span>hero</span>
              <span className="hidden sm:inline text-blue-200 font-normal">
                · Auto Layout [Shift+A] ⊞
              </span>
              <button
                onClick={() => startAutoSequence()}
                onMouseEnter={() => soundManager.playHover()}
                className="hover:bg-blue-600 text-blue-100 transition-all flex items-center gap-1 ml-1.5 sm:ml-2 font-mono text-[10px] bg-blue-700/90 px-2 py-0.5 rounded cursor-pointer active:scale-95 shadow-2xs"
                title="Replay Auto Construction"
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
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -bottom-1.5 -right-1.5 shadow-xs" />
          </motion.div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            3. REALISTIC COLLABORATOR FIGMA CURSORS
            ───────────────────────────────────────────────────────────── */}
        {!reducedMotion && (
          <AnimatePresence mode="wait">
            {phase !== "complete" ? (
              <motion.div
                key="construction-cursor"
                initial={{ x: 0, y: 0, opacity: 0 }}
                animate={{
                  x: phase === "drawing" ? (liveWidth / 1440) * Math.min(typeof window !== "undefined" ? window.innerWidth * 0.6 : 420, 420) : 150,
                  y: phase === "drawing" ? (liveHeight / 900) * 200 : 80,
                  opacity: 1,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.08, ease: "linear" }}
                className="absolute top-4 left-4 pointer-events-none z-30 block"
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
                    : phase === "deleting"
                    ? "Backspace [⌫]"
                    : "Text Tool [T] ✍️"}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="idle-floating-cursor"
                initial={{ opacity: 0, x: 200, y: 100 }}
                animate={{
                  opacity: [0, 1, 1, 1, 0.8, 1],
                  x: [100, 360, 220, 460, 120, 100],
                  y: [20, 130, 190, 60, 150, 20],
                  rotate: [-3, 5, -2, 4, -3, -3],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-4 left-4 pointer-events-none z-30 hidden sm:block"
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
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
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
          className="flex flex-wrap items-center justify-center gap-2.5 mb-6 z-20 pointer-events-auto"
        >
          <motion.div
            whileHover={{ scale: 1.04, y: -1 }}
            onMouseEnter={() => soundManager.playHover()}
            className="px-4 py-1.5 bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xs rounded-full text-xs font-sans flex items-center gap-2 cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-ping" />
            <span className="font-bold text-[#0F172A]">Yash Ramdas</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-600 font-mono text-[11px] font-bold">Product Designer</span>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.04, y: -1 }}
            onMouseEnter={() => soundManager.playHover()}
            className="relative inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50/95 backdrop-blur-md border border-emerald-200/90 rounded-full text-xs font-sans text-emerald-800 shadow-2xs cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold tracking-tight">AVAILABLE IMMEDIATELY</span>
          </motion.div>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            5. HEADLINE WITH TYPE -> DELETE -> RE-TYPE ANIMATION
            ───────────────────────────────────────────────────────────── */}
        <h1 className="font-sans font-black text-5xl sm:text-7xl lg:text-8xl xl:text-[5.5rem] tracking-tight text-[#0F172A] leading-[1.04] max-w-5xl mx-auto mb-6 min-h-[180px] sm:min-h-[240px] flex flex-col justify-center relative z-20 pointer-events-auto">
          {!isFinalPhase ? (
            /* Draft Phase (Typing & Deleting Draft Text) */
            <span className="text-slate-400 font-medium italic">
              {displayedText}
              <span className="inline-block w-1.5 h-12 bg-[#2563EB] animate-pulse ml-1 align-middle" />
            </span>
          ) : (
            /* Final Headline Phase */
            <span>
              <span>
                <span className="text-[#0F172A] font-black">{text1}</span>
                {text2 && (
                  <span className="font-sans font-black text-[#2563EB] tracking-tight inline-block ml-2">
                    {text2}
                  </span>
                )}
              </span>

              {text3 && (
                <span className="block mt-2 sm:mt-3">
                  <span className="font-handwriting font-bold text-5xl sm:text-7xl lg:text-8xl xl:text-[5.5rem] text-[#0F172A] tracking-normal inline-block transform -rotate-1 relative">
                    {text3}
                    {/* Hand-drawn Underline */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: phase === "complete" ? 1 : 0.6 }}
                      transition={{ duration: 0.3 }}
                      className="absolute -bottom-3 sm:-bottom-5 left-0 w-full"
                    >
                      <HandDrawnUnderline color="#2563EB" className="w-full h-5 sm:h-7" />
                    </motion.div>
                  </span>
                </span>
              )}
            </span>
          )}
        </h1>

        {/* Subtitle Line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: phase === "drawing" ? 0 : 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-sans text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed font-normal z-20 pointer-events-auto"
        >
          Hey, I&apos;m <strong className="text-slate-900 font-bold">Yash Ramdas</strong>.{" "}
          Designing high-density enterprise software, AI platforms, and complex SaaS canvases.
        </motion.p>

        {/* ─────────────────────────────────────────────────────────────
            6. CTA BUTTONS
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: phase === "drawing" ? 0 : 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md mx-auto z-20 pointer-events-auto"
        >
          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onMouseEnter={() => soundManager.playHover()}
            onClick={() => {
              soundManager.playClick();
              onExploreWork();
            }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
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
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="w-full sm:w-auto px-7 py-3.5 bg-slate-900 hover:bg-[#2563EB] text-white rounded-full font-sans text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <span>Get in Touch</span>
            <Sparkles size={14} />
          </motion.button>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            7. BUOYANT PAPER STICKY NOTE CARDS
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "complete" ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="hidden lg:block pointer-events-auto z-30"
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
            className="absolute top-20 -left-12 z-30 cursor-grab active:cursor-grabbing pointer-events-auto"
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
            className="absolute top-24 -right-12 z-30 cursor-grab active:cursor-grabbing pointer-events-auto"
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
