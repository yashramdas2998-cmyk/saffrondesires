import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  // Animation Phases:
  // 0: Initial clean canvas, Yash glides in holding Frame Tool [F] (0s - 1.2s)
  // 1: Deliberate diagonal frame drag with live dimensions (1.2s - 3.2s)
  // 2: Auto-Layout applied & headline types out at natural reading pace (3.2s - 5.8s)
  // 3: Multiplayer squad (PM, Frontend Dev, Backend Dev) swoops in (5.8s - 8.0s)
  // 4: Smooth dissolve into live portfolio (8.0s+)
  const [phase, setPhase] = useState<number>(0);
  const [typedTitle, setTypedTitle] = useState<string>("");
  const [dimensions, setDimensions] = useState({ w: 320, h: 200 });

  const fullTitle = "Designing 0➔1 systems that scale, without the fluff.";

  // Cinematic Timeline Orchestration
  useEffect(() => {
    // Phase 1: Start dragging frame at 1.2s
    const t1 = setTimeout(() => setPhase(1), 1200);
    // Phase 2: Frame snaps, Auto Layout & Typing starts at 3.2s
    const t2 = setTimeout(() => setPhase(2), 3200);
    // Phase 3: Squad swoops in at 5.8s
    const t3 = setTimeout(() => setPhase(3), 5800);
    // Phase 4: Begin seamless fade out at 8.0s
    const t4 = setTimeout(() => setPhase(4), 8000);
    // Complete & unmount at 8.8s
    const t5 = setTimeout(() => onComplete(), 8800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete]);

  // Dimension counter during Phase 1 (smoothly interpolates to 1440x900)
  useEffect(() => {
    if (phase !== 1) return;
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      const progress = Math.min(1, step / 40);
      setDimensions({
        w: Math.round(320 + (1440 - 320) * progress),
        h: Math.round(200 + (900 - 200) * progress),
      });
      if (progress >= 1) clearInterval(interval);
    }, 45);

    return () => clearInterval(interval);
  }, [phase]);

  // Headline typewriter effect in Phase 2 at natural reading speed
  useEffect(() => {
    if (phase < 2) return;
    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      setTypedTitle(fullTitle.slice(0, idx));
      if (idx >= fullTitle.length) {
        clearInterval(interval);
      }
    }, 38);

    return () => clearInterval(interval);
  }, [phase]);

  // Keyboard shortcut listener to skip intro (Esc or Space)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " ") {
        onComplete();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 4 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[10000] bg-[#FAF8F5] select-none overflow-hidden flex items-center justify-center cursor-default font-sans"
        >
          {/* Subtle Figma Dot Grid Background */}
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#CBD5E1 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          />

          {/* Top Figma Status Bar */}
          <div className="absolute top-4 left-6 right-6 flex items-center justify-between pointer-events-none text-slate-400 font-mono text-xs">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="text-slate-600 font-bold ml-2">Yash Ramdas · Portfolio_2026.fig</span>
            </div>
          </div>

          {/* ─────────────────────────────────────────────────────────────
              DYNAMIC DRAGGING FIGMA BOUNDING BOX FRAME (SHARP EDGES)
              ───────────────────────────────────────────────────────────── */}
          <motion.div
            initial={{ width: 0, height: 0, opacity: 0 }}
            animate={
              phase === 0
                ? { width: 0, height: 0, opacity: 0 }
                : phase === 1
                ? {
                    width: "min(920px, 88vw)",
                    height: "min(460px, 60vh)",
                    opacity: 1,
                    transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
                  }
                : {
                    width: "min(960px, 92vw)",
                    height: "min(480px, 64vh)",
                    opacity: 1,
                    transition: { duration: 0.5, ease: "easeOut" },
                  }
            }
            className="relative bg-white border-2 border-[#2563EB] rounded-none shadow-[0_20px_50px_rgba(15,23,42,0.14)] p-6 sm:p-12 flex flex-col justify-center items-center text-center overflow-hidden"
          >
            {/* Figma Frame Tag (Top Left Sharp Tab) */}
            <div className="absolute -top-7 left-0 bg-[#2563EB] text-white px-3 py-1 rounded-none font-mono text-xs font-bold flex items-center gap-1.5 shadow-xs">
              <span>#</span>
              <span>hero</span>
              {phase >= 2 && <span className="text-blue-200 font-normal">· Auto Layout [Shift+A] ⊞</span>}
            </div>

            {/* Live Dimensions Callout (Bottom Right during drag) */}
            {phase === 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-2 right-3 bg-slate-100 border border-slate-300/90 text-slate-800 px-2.5 py-1 rounded-none text-xs font-mono font-bold shadow-xs flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{dimensions.w} × {dimensions.h}</span>
              </motion.div>
            )}

            {/* 8 Square Sharp Figma Transform Handles */}
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -top-1.5 -left-1.5" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -top-1.5 left-1/2 -translate-x-1/2" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -top-1.5 -right-1.5" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute top-1/2 -translate-y-1/2 -left-1.5" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute top-1/2 -translate-y-1/2 -right-1.5" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -bottom-1.5 -left-1.5" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
            <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -bottom-1.5 -right-1.5" />

            {/* Content Inside Drawn Frame */}
            {phase >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl mx-auto space-y-4"
              >
                {/* Status Badges */}
                <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
                  <span className="px-3.5 py-1 bg-white border border-slate-200/90 rounded-none text-xs font-bold text-slate-800 shadow-2xs">
                    ● Senior / Lead Product Designer · 0➔1 &amp; AI
                  </span>
                  <span className="px-3.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-none text-xs font-bold shadow-2xs">
                    AVAILABLE IMMEDIATELY
                  </span>
                </div>

                {/* Animated Headline Typography */}
                <h1 className="font-sans font-black text-3xl sm:text-5xl lg:text-6xl text-[#0F172A] tracking-tight leading-tight min-h-[80px] sm:min-h-[120px] flex items-center justify-center">
                  <span>{typedTitle}</span>
                  <span className="inline-block w-1.5 h-8 sm:h-12 bg-[#2563EB] ml-1 animate-pulse" />
                </h1>

                {/* Subtitle & Buttons */}
                {phase >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex items-center justify-center gap-3 pt-3"
                  >
                    <span className="px-5 py-2.5 bg-[#2563EB] text-white rounded-none text-xs font-bold uppercase tracking-wider shadow-md">
                      Inspect Selected Work ↓
                    </span>
                    <span className="px-5 py-2.5 bg-white border border-slate-200 text-slate-800 rounded-none text-xs font-bold uppercase tracking-wider shadow-xs">
                      Copy Email ✉️
                    </span>
                  </motion.div>
                )}
              </motion.div>
            )}
          </motion.div>

          {/* ─────────────────────────────────────────────────────────────
              ACTOR 1: YASH (ME) ✨ CURSOR ANIMATION (Drawing the Frame)
              ───────────────────────────────────────────────────────────── */}
          <motion.div
            initial={{ x: 60, y: 80 }}
            animate={
              phase === 0
                ? { x: "12vw", y: "16vh", transition: { duration: 1.0, ease: "easeOut" } }
                : phase === 1
                ? {
                    x: "min(920px, 88vw)",
                    y: "min(460px, 60vh)",
                    transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
                  }
                : phase === 2
                ? {
                    x: "52vw",
                    y: "46vh",
                    transition: { duration: 0.8, ease: "easeOut" },
                  }
                : {
                    x: "48vw",
                    y: "40vh",
                    transition: { duration: 0.7, ease: "easeInOut" },
                  }
            }
            className="fixed top-0 left-0 z-50 pointer-events-none"
          >
            <div className="flex items-start -translate-x-[2px] -translate-y-[2px]">
              {/* FigJam Pointer */}
              <svg className="w-4 h-4 drop-shadow-[0_0_8px_rgba(236,72,153,0.85)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] shrink-0 z-10" viewBox="0 0 16 16" fill="none">
                <path d="M1 1 L14 6 L8.5 8.5 L6 14 Z" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1.25" strokeLinejoin="round" />
              </svg>

              {/* Yash Cursor Pill */}
              <div className="ml-1.5 mt-1 px-3.5 py-1.5 bg-gradient-to-r from-[#EC4899] via-[#F43F5E] to-[#E11D48] text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-[0_2px_10px_rgba(0,0,0,0.18)] flex flex-col items-start text-left select-none">
                <span className="text-[10px] font-sans font-medium text-white/85 leading-tight">Yash</span>
                <span className="text-[12.5px] font-sans font-bold text-white leading-snug mt-0.5 whitespace-nowrap">
                  {phase === 0
                    ? "Pressing F · Frame Tool 📐"
                    : phase === 1
                    ? "Dragging #hero frame... 🚀"
                    : phase === 2
                    ? "Auto Layout [Shift+A] ✨"
                    : "Building 0➔1 ✨"}
                </span>
              </div>
            </div>
          </motion.div>

          {/* ─────────────────────────────────────────────────────────────
              ACTORS 2, 3, 4: THE MULTIPLAYER SQUAD SWOOPING IN (PHASE 3)
              ───────────────────────────────────────────────────────────── */}
          {phase >= 3 && (
            <>
              {/* PM Cursor (Violet) */}
              <motion.div
                initial={{ x: -100, y: "25vh", opacity: 0 }}
                animate={{ x: "40vw", y: "30vh", opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 z-40 pointer-events-none"
              >
                <div className="flex items-start -translate-x-[2px] -translate-y-[2px]">
                  <svg className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] shrink-0 z-10" viewBox="0 0 16 16" fill="none">
                    <path d="M1 1 L14 6 L8.5 8.5 L6 14 Z" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.25" strokeLinejoin="round" />
                  </svg>
                  <div className="ml-1.5 mt-1 px-3.5 py-1.5 bg-[#7C3AED] text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-[0_2px_10px_rgba(0,0,0,0.18)] flex flex-col items-start text-left select-none">
                    <span className="text-[10px] font-sans font-medium text-white/85 leading-tight">Product Lead</span>
                    <span className="text-[12.5px] font-sans font-bold text-white leading-snug mt-0.5">Ship it! 🚀</span>
                  </div>
                </div>
              </motion.div>

              {/* Frontend Dev Cursor (Emerald Green) */}
              <motion.div
                initial={{ x: "110vw", y: "20vh", opacity: 0 }}
                animate={{ x: "59vw", y: "32vh", opacity: 1 }}
                transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 z-40 pointer-events-none"
              >
                <div className="flex items-start -translate-x-[2px] -translate-y-[2px]">
                  <svg className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] shrink-0 z-10" viewBox="0 0 16 16" fill="none">
                    <path d="M1 1 L14 6 L8.5 8.5 L6 14 Z" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.25" strokeLinejoin="round" />
                  </svg>
                  <div className="ml-1.5 mt-1 px-3.5 py-1.5 bg-[#10B981] text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-[0_2px_10px_rgba(0,0,0,0.18)] flex flex-col items-start text-left select-none">
                    <span className="text-[10px] font-sans font-medium text-white/85 leading-tight">Frontend Dev</span>
                    <span className="text-[12.5px] font-sans font-bold text-white leading-snug mt-0.5">Clean tokens ✨</span>
                  </div>
                </div>
              </motion.div>

              {/* Backend Dev Cursor (Orange) */}
              <motion.div
                initial={{ x: "60vw", y: "110vh", opacity: 0 }}
                animate={{ x: "47vw", y: "52vh", opacity: 1 }}
                transition={{ duration: 1.0, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 z-40 pointer-events-none"
              >
                <div className="flex items-start -translate-x-[2px] -translate-y-[2px]">
                  <svg className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] shrink-0 z-10" viewBox="0 0 16 16" fill="none">
                    <path d="M1 1 L14 6 L8.5 8.5 L6 14 Z" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.25" strokeLinejoin="round" />
                  </svg>
                  <div className="ml-1.5 mt-1 px-3.5 py-1.5 bg-[#EA580C] text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-[0_2px_10px_rgba(0,0,0,0.18)] flex flex-col items-start text-left select-none">
                    <span className="text-[10px] font-sans font-medium text-white/85 leading-tight">Backend Dev</span>
                    <span className="text-[12.5px] font-sans font-bold text-white leading-snug mt-0.5">LGTM! 🔥</span>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
