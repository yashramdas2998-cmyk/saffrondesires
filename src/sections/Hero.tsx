import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { HandDrawnArrow, HandDrawnUnderline } from "../components/ui/HandDoodles";
import { WashiTape } from "../components/ui/WashiTape";
import { CanvasElement } from "../components/canvas/InteractiveCanvasProvider";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface HeroProps {
  onExploreWork: () => void;
  onOpenContact?: () => void;
  onOpenPlayground?: () => void;
  onCopyEmail?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreWork,
  onOpenContact,
  onCopyEmail,
}) => {
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const PART1 = "Designing 0➔1 systems ";
  const PART2 = "that scale,";
  const PART3 = "without the fluff.";
  const FULL_HEADLINE = PART1 + PART2 + " " + PART3;

  // ─────────────────────────────────────────────────────────────
  // 100% SCROLL-ANCHORED HERO ANIMATION ENGINE (300vh TRACK)
  // Phase 1 (0% -> 30%): Dragging & Expanding Figma Frame Container
  // Phase 2 (30% -> 65%): Typing Text Character-by-Character
  // Phase 3 (65% -> 85%): Revealing Hand-Drawn Underline, Stickers & CTAs
  // Phase 4 (85% -> 100%): Settled Hero View before Unpin Exit
  // ─────────────────────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
    mass: 0.5,
    restDelta: 0.001,
  });

  // Phase 1: Frame Bounding Box Dimensions starting from Top-Left (0.00 -> 0.30)
  const boxWidth = useTransform(smoothProgress, [0, 0.30], ["0%", "100%"]);
  const boxHeight = useTransform(smoothProgress, [0, 0.30], ["0%", "100%"]);

  // Cursor Drag Coordinates starting at top-left (0%, 0%)
  const cursorX = useTransform(smoothProgress, [0, 0.30, 0.35, 0.65], ["0%", "98%", "18%", "65%"]);
  const cursorY = useTransform(smoothProgress, [0, 0.30, 0.35, 0.65], ["0%", "98%", "38%", "45%"]);
  const cursorRotate = useTransform(smoothProgress, [0, 0.15, 0.30, 0.35, 0.65], [0, 12, 6, -6, 0]);

  // Live Dimensions & Typewriter state driven strictly by scroll
  const [liveW, setLiveW] = useState(0);
  const [liveH, setLiveH] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [currentProgress, setCurrentProgress] = useState(0);

  const lastTypedCharsRef = useRef(0);
  const lastWRef = useRef(0);

  // Top Status Badges opacity (hidden before scroll, reveals as frame finishes)
  const badgesOpacity = useTransform(smoothProgress, [0.25, 0.35], [0, 1]);

  // Phase 3: Reveal opacity & translate transforms for Subtitle, Underline, Stickers & CTAs (0.65 -> 0.85)
  const revealOpacity = useTransform(smoothProgress, [0.65, 0.85], [0, 1]);
  const revealY = useTransform(smoothProgress, [0.65, 0.85], [24, 0]);

  // Overall Exit Parallax (0.92 -> 1.00)
  const exitY = useTransform(smoothProgress, [0.92, 1], [0, -50]);
  const exitScale = useTransform(smoothProgress, [0.92, 1], [1, 0.96]);

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    setCurrentProgress(latest);
    if (reducedMotion) return;

    // Dimensions calculation on scroll (only update state when changed by > 15px)
    if (latest <= 0.30) {
      const p = Math.min(1, Math.max(0, latest / 0.30));
      const w = Math.round(1440 * p);
      const h = Math.round(900 * p);
      if (Math.abs(w - lastWRef.current) > 15 || latest === 0) {
        lastWRef.current = w;
        setLiveW(w);
        setLiveH(h);
      }
    } else if (lastWRef.current !== 1440) {
      lastWRef.current = 1440;
      setLiveW(1440);
      setLiveH(900);
    }

    // Typewriter calculation on scroll (only update state when character count changes)
    if (latest >= 0.30 && latest <= 0.65) {
      const p = (latest - 0.30) / 0.35;
      const count = Math.min(FULL_HEADLINE.length, Math.floor(p * FULL_HEADLINE.length));
      if (count !== lastTypedCharsRef.current) {
        lastTypedCharsRef.current = count;
        setTypedChars(count);
      }
    } else if (latest > 0.65 && lastTypedCharsRef.current !== FULL_HEADLINE.length) {
      lastTypedCharsRef.current = FULL_HEADLINE.length;
      setTypedChars(FULL_HEADLINE.length);
    } else if (latest < 0.30 && lastTypedCharsRef.current !== 0) {
      lastTypedCharsRef.current = 0;
      setTypedChars(0);
    }
  });

  const handleCopyEmail = () => {
    onCopyEmail?.();
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Text Slices
  const displayTypedChars = reducedMotion ? FULL_HEADLINE.length : typedChars;
  const text1 = PART1.slice(0, Math.min(PART1.length, displayTypedChars));
  const text2 =
    displayTypedChars > PART1.length
      ? PART2.slice(0, Math.min(PART2.length, displayTypedChars - PART1.length))
      : "";
  const text3 =
    displayTypedChars > PART1.length + PART2.length
      ? PART3.slice(0, displayTypedChars - PART1.length - PART2.length)
      : "";

  const cursorTagText = reducedMotion
    ? "Yash (Me) ✨"
    : currentProgress < 0.30
    ? `Dragging #hero (${liveW} × ${liveH}) 📐`
    : currentProgress < 0.65
    ? "Text Tool [T] ✍️"
    : "Yash (Me) ✨";

  return (
    <div ref={scrollContainerRef} className="hero-scroll-section relative w-full h-[300vh] select-none">
      {/* Sticky Viewport Anchor */}
      <div className="hero-sticky sticky top-0 h-screen w-full flex flex-col justify-center items-center px-4 sm:px-6 pt-16 pb-8">
        <motion.section
          id="hero"
          className="relative flex flex-col justify-center items-center text-center max-w-4xl w-full mx-auto p-6 sm:p-10 min-h-[440px] sm:min-h-[480px] mt-10 sm:mt-14"
        >
          {/* ─────────────────────────────────────────────────────────────
              SCROLL-DRIVEN FIGMA BOUNDING BOX & SMART GUIDES (PERFECTLY IN VIEWPORT)
              ───────────────────────────────────────────────────────────── */}
          {!reducedMotion && currentProgress < 0.95 && (
            <div className="absolute inset-0 pointer-events-none z-[100] overflow-visible hidden md:block">
              {/* Scroll-Driven Expanding Blue Bounding Box Starting from Top-Left */}
              <motion.div
                style={{
                  width: boxWidth,
                  height: boxHeight,
                  left: "0%",
                  top: "0%",
                }}
                className="absolute border-2 border-[#2563EB] rounded-none shadow-[0_0_0_1px_rgba(255,255,255,0.6)] z-10"
              >
                {/* Live Smart Guides during Phase 1 Frame Drag */}
                {currentProgress <= 0.35 && (
                  <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed border-[#E62E9B] -translate-y-1/2 pointer-events-none opacity-80" />
                    <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dashed border-[#E62E9B] -translate-x-1/2 pointer-events-none opacity-80" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#E62E9B] text-white px-2 py-0.5 text-[9px] font-mono font-bold rounded-none shadow-xs pointer-events-none">
                      {liveW} × {liveH}
                    </div>
                  </div>
                )}

                {/* Top Left Sharp Frame Tab */}
                <div className="absolute -top-7 left-0 bg-[#2563EB] text-white px-3 py-1 rounded-none font-mono text-xs font-bold flex items-center gap-1.5 shadow-xs whitespace-nowrap">
                  <span>#</span>
                  <span>hero</span>
                  {currentProgress >= 0.35 && (
                    <span className="text-blue-200 font-normal">
                      · Auto Layout [Shift+A] ⊞
                    </span>
                  )}
                </div>

                {/* Live Dimensions Callout */}
                {currentProgress <= 0.35 && (
                  <div className="absolute bottom-2.5 right-3 bg-slate-900 border border-slate-700 text-white px-3 py-1 rounded-none text-xs font-mono font-bold shadow-xs flex items-center gap-1.5 z-20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>
                      {liveW} × {liveH}
                    </span>
                  </div>
                )}

                {/* 8 Square Sharp Figma Transform Handles */}
                <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -top-1.5 -left-1.5 shadow-xs" />
                <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -top-1.5 left-1/2 -translate-x-1/2 shadow-xs" />
                <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -top-1.5 -right-1.5 shadow-xs" />
                <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute top-1/2 -translate-y-1/2 -left-1.5 shadow-xs" />
                <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute top-1/2 -translate-y-1/2 -right-1.5 shadow-xs" />
                <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -bottom-1.5 -left-1.5 shadow-xs" />
                <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 shadow-xs" />
              </motion.div>
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────
              HEADER BADGES & AVAILABILITY PILL (REVEALED ON SCROLL)
              ───────────────────────────────────────────────────────────── */}
          <motion.div
            style={{ opacity: badgesOpacity }}
            className="flex flex-wrap items-center justify-center gap-2 mb-4"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="px-3.5 py-1 bg-white border border-slate-200/90 rounded-full shadow-2xs text-xs font-sans flex items-center gap-2 cursor-pointer select-none"
            >
              <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-ping" />
              <span className="font-bold text-[#0F172A]">Yash Ramdas</span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-500 font-mono text-[11px]">Product Designer</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="relative inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50/90 border border-emerald-200/90 rounded-full text-xs font-sans text-emerald-800 shadow-2xs cursor-pointer select-none"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold tracking-tight">AVAILABLE IMMEDIATELY</span>
            </motion.div>
          </motion.div>

          {/* ─────────────────────────────────────────────────────────────
              MAIN HEADLINE (TYPED ON SCROLL)
              ───────────────────────────────────────────────────────────── */}
          <h1 className="hero-text-knockout font-sans font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-[#0F172A] leading-[1.05] max-w-4xl mx-auto mb-5 min-h-[160px] sm:min-h-[220px] flex flex-col justify-center">
            <span>
              <span>{text1}</span>
              {text2 && (
                <span className="font-handwriting font-bold text-5xl sm:text-7xl lg:text-8xl text-[#2563EB] tracking-normal inline-block transform -rotate-1 relative ml-2">
                  {text2}
                </span>
              )}
            </span>

            {text3 && (
              <span className="block mt-1">
                <span className="font-handwriting font-bold text-5xl sm:text-7xl lg:text-8xl text-[#0F172A] tracking-normal inline-block transform -rotate-1 relative">
                  {text3}
                  {/* Hand-drawn Underline Reveals on Phase 3 Scroll */}
                  <motion.div
                    style={{ opacity: revealOpacity }}
                    className="absolute -bottom-3 sm:-bottom-4 left-0 w-full"
                  >
                    <HandDrawnUnderline color="#2563EB" className="w-full h-4 sm:h-6" />
                  </motion.div>
                </span>
              </span>
            )}
          </h1>

          {/* Subtitle Line (Revealed on Scroll) */}
          <motion.p
            style={{ opacity: revealOpacity, y: revealY }}
            className="hero-text-knockout font-sans text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed font-normal"
          >
            Hey, I&apos;m <strong className="text-slate-900 font-bold">Yash Ramdas</strong>.{" "}
            Designing high-density enterprise software, AI platforms, and complex SaaS canvases.
          </motion.p>

          {/* ─────────────────────────────────────────────────────────────
              CTA BUTTONS & STICKIES (REVEALED ON SCROLL)
              ───────────────────────────────────────────────────────────── */}
          <motion.div
            style={{ opacity: revealOpacity, y: revealY }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md mx-auto"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              onClick={onExploreWork}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full font-sans text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <span>Explore Selected Work</span>
              <ArrowDown size={14} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              onClick={onOpenContact}
              className="w-full sm:w-auto px-7 py-3.5 bg-slate-900 hover:bg-[#2563EB] text-white rounded-full font-sans text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <span>Get in Touch</span>
              <Sparkles size={14} />
            </motion.button>
          </motion.div>

          {/* ─────────────────────────────────────────────────────────────
              PAPER STICKY NOTE CARDS (REVEALED ON SCROLL & INTERACTIVE HOVER)
              ───────────────────────────────────────────────────────────── */}
          <motion.div
            style={{ opacity: revealOpacity, y: revealY }}
            className="hidden lg:block pointer-events-auto"
          >
            {/* Kerala / Hyd Dossier Sticky */}
            <motion.div
              whileHover={{ scale: 1.08, rotate: 0, zIndex: 40 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="absolute top-20 -left-12 z-30 cursor-grab active:cursor-grabbing"
            >
              <div className="absolute -top-3.5 -right-2 z-30 px-2.5 py-0.5 bg-[#EA580C] text-white font-black font-sans text-[11px] rounded-md shadow-md border border-white rotate-12 flex items-center gap-1">
                <span>📍 DOSSIER</span>
              </div>
              <div className="w-48 p-4 bg-[#DCFCE7] text-[#14532D] rounded-[8px] shadow-md border border-[#86EFAC] -rotate-6 text-left">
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
              whileHover={{ scale: 1.08, rotate: 0, zIndex: 40 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="absolute top-24 -right-12 z-30 cursor-grab active:cursor-grabbing"
            >
              <div className="absolute -top-3.5 -left-2 z-30 px-2.5 py-0.5 bg-[#E62E9B] text-white font-black font-sans text-[11px] rounded-md shadow-md border border-white -rotate-12 flex items-center gap-1">
                <span>✨ CRAFT</span>
              </div>
              <div className="w-48 p-4 bg-[#FEF08A] text-[#854D0E] rounded-[8px] shadow-md border border-[#FACC15] rotate-6 text-left">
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
        </motion.section>
      </div>
    </div>
  );
};
