import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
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

  // ─────────────────────────────────────────────────────────────
  // CHOREOGRAPHED FIGMA CANVAS INTRO SEQUENCE (SEAMLESS & SEQUENTIAL)
  // Phase 0: 0ms   – 600ms  (Yash at canvas origin holding Frame Tool [F])
  // Phase 1: 600ms – 2200ms (Yash drags frame diagonally; 0% -> 100%, 0x0 -> 1440x900)
  // Phase 2: 2200ms – 3000ms (Frame complete; Yash switches to [T] & clicks insertion point)
  // Phase 3: 3000ms – 5200ms (Headline types out character-by-character)
  // Phase 4: 5200ms – 6000ms (Hand-drawn underline, status pills, dossier & sticky notes)
  // Phase 5: 6000ms – 6800ms (CTA buttons glide up with inspect selection highlight)
  // Phase 6: 6800ms+ (Settled static design, frame borders soften into canvas)
  // ─────────────────────────────────────────────────────────────
  const PART1 = "Designing 0➔1 systems ";
  const PART2 = "that scale,";
  const PART3 = "without the fluff.";
  const FULL_HEADLINE = PART1 + PART2 + " " + PART3;

  const [introPhase, setIntroPhase] = useState<number>(reducedMotion ? 6 : 0);
  const [typedChars, setTypedChars] = useState<number>(reducedMotion ? FULL_HEADLINE.length : 0);
  const [dimensions, setDimensions] = useState({
    w: reducedMotion ? 1440 : 0,
    h: reducedMotion ? 900 : 0,
  });

  const isIntroComplete = introPhase >= 6;

  // Collaborator live speech during intro & idle
  const [activeTag, setActiveTag] = useState<string>("Frame Tool [F] 📐");
  const [leadSpeech, setLeadSpeech] = useState<string>("");
  const [devSpeech, setDevSpeech] = useState<string>("");
  const [idleSpeaker, setIdleSpeaker] = useState<number>(0);

  const idleSpeeches = [
    { speaker: "yash", text: "Scroll down to explore selected 0➔1 systems 📐" },
    { speaker: "lead", text: "Sprint looks clean, let's ship! 🚀" },
    { speaker: "dev", text: "Frontend ready to build ⚡" },
    { speaker: "backend", text: "APIs online & benchmarked 🛡️" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIdleSpeaker((prev) => (prev + 1) % 4);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const skipIntro = () => {
    setIntroPhase(6);
    setDimensions({ w: 1440, h: 900 });
    setTypedChars(FULL_HEADLINE.length);
    setActiveTag("");
    setLeadSpeech("");
    setDevSpeech("");
    window.dispatchEvent(new CustomEvent("skip_portfolio_intro"));
  };

  // Phase Timers Orchestration
  useEffect(() => {
    if (reducedMotion) {
      setIntroPhase(6);
      setDimensions({ w: 1440, h: 900 });
      setTypedChars(FULL_HEADLINE.length);
      return;
    }

    const t1 = setTimeout(() => {
      setIntroPhase(1);
      setActiveTag("Dragging #hero (1440 × 900) 📐");
      setLeadSpeech("Framing hero 📐");
    }, 600);

    const t2 = setTimeout(() => {
      setIntroPhase(2);
      setActiveTag("Text Tool [T] ✍️");
      setLeadSpeech("");
    }, 2200);

    const t3 = setTimeout(() => {
      setIntroPhase(3);
      setActiveTag("Typing 0➔1 Systems ✨");
      setDevSpeech("Frontend Dev // Tokens typed ⚡");
    }, 3000);

    const t4 = setTimeout(() => {
      setIntroPhase(4);
      setActiveTag("");
      setDevSpeech("");
    }, 5200);

    const t5 = setTimeout(() => {
      setIntroPhase(5);
    }, 6000);

    const t6 = setTimeout(() => {
      setIntroPhase(6);
    }, 6800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, [reducedMotion]);

  // Phase 1: Live dimensions interpolation during frame drag (smooth 60fps RAF)
  useEffect(() => {
    if (introPhase !== 1) return;
    let animId: number;
    const startTime = performance.now();
    const duration = 1600; // 600ms -> 2200ms

    const animateDimensions = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Buttery cubic ease-out
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setDimensions({
        w: Math.round(1440 * easeProgress),
        h: Math.round(900 * easeProgress),
      });

      if (progress < 1) {
        animId = requestAnimationFrame(animateDimensions);
      }
    };

    animId = requestAnimationFrame(animateDimensions);
    return () => cancelAnimationFrame(animId);
  }, [introPhase]);

  // Phase 3: Character-by-character typewriter effect
  useEffect(() => {
    if (introPhase < 3) return;
    if (introPhase >= 4) {
      setTypedChars(FULL_HEADLINE.length);
      return;
    }

    let charCount = 0;
    const totalChars = FULL_HEADLINE.length;
    const intervalMs = Math.floor(2100 / totalChars);

    const timer = setInterval(() => {
      charCount++;
      setTypedChars(charCount);
      if (charCount >= totalChars) {
        clearInterval(timer);
      }
    }, intervalMs);

    return () => clearInterval(timer);
  }, [introPhase, FULL_HEADLINE.length]);

  // Keyboard shortcut listener to skip intro (Esc or Space) & Fast-forward on Scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " ") {
        skipIntro();
      }
    };

    const handleScroll = () => {
      if (window.scrollY > 80 && introPhase < 6) {
        skipIntro();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [introPhase]);

  const handleCopyEmail = () => {
    onCopyEmail?.();
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Text Slices
  const text1 = PART1.slice(0, Math.min(PART1.length, typedChars));
  const isPart1Active = introPhase === 3 && typedChars <= PART1.length;

  const text2 =
    typedChars > PART1.length
      ? PART2.slice(0, Math.min(PART2.length, typedChars - PART1.length))
      : "";
  const isPart2Active =
    introPhase === 3 &&
    typedChars > PART1.length &&
    typedChars <= PART1.length + PART2.length;

  const text3 =
    typedChars > PART1.length + PART2.length
      ? PART3.slice(0, typedChars - PART1.length - PART2.length)
      : "";
  const isPart3Active =
    introPhase === 3 && typedChars > PART1.length + PART2.length;

  const showCaret = introPhase === 2 || introPhase === 3;

  // Active Displayed Speeches for collaborator cursors
  const activeIdle = idleSpeeches[idleSpeaker];

  const displayedYashSpeech = isIntroComplete
    ? activeIdle?.speaker === "yash"
      ? activeIdle.text
      : ""
    : activeTag;

  const displayedLeadSpeech = isIntroComplete
    ? activeIdle?.speaker === "lead"
      ? activeIdle.text
      : ""
    : leadSpeech;

  const displayedDevSpeech = isIntroComplete
    ? activeIdle?.speaker === "dev"
      ? activeIdle.text
      : ""
    : devSpeech;

  return (
    <div className="relative w-full flex flex-col justify-center items-center px-4 sm:px-6 pt-20 sm:pt-24 pb-16 overflow-hidden">
      {/* Centered Figma Canvas Artboard Frame */}
      <section
        id="hero"
        className="relative flex flex-col justify-center items-center text-center max-w-4xl w-full mx-auto select-none overflow-visible p-6 sm:p-10 min-h-[460px] sm:min-h-[500px]"
      >
        {/* ─────────────────────────────────────────────────────────────
            FIGMA SMART GUIDES & MULTIPLAYER SQUAD (DESKTOP ONLY)
            ───────────────────────────────────────────────────────────── */}
        {!reducedMotion && !isIntroComplete && (
          <div className="absolute inset-0 pointer-events-none z-[100] overflow-visible hidden md:block">
            {/* Expanding Blue Bounding Box from Top-Left Origin */}
            <motion.div
              initial={{ width: "0%", height: "0%", left: "0%", top: "0%" }}
              animate={
                introPhase === 0
                  ? { width: "0%", height: "0%", left: "0%", top: "0%" }
                  : {
                      width: "100%",
                      height: "100%",
                      left: "0%",
                      top: "0%",
                      transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
                    }
              }
              className="absolute border-2 border-[#2563EB] rounded-none shadow-[0_0_0_1px_rgba(255,255,255,0.6)] z-10"
            >
              {/* Growing X-Axis & Y-Axis Smart Guides during Phase 1 Frame Drag */}
              {introPhase === 1 && (
                <div className="absolute inset-0">
                  <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed border-[#E62E9B] -translate-y-1/2 pointer-events-none opacity-80" />
                  <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-dashed border-[#E62E9B] -translate-x-1/2 pointer-events-none opacity-80" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#E62E9B] text-white px-2 py-0.5 text-[9px] font-mono font-bold rounded-none shadow-xs pointer-events-none">
                    {dimensions.w} × {dimensions.h}
                  </div>
                </div>
              )}

              {/* Top Left Sharp Frame Tab */}
              <div className="absolute -top-7 left-0 bg-[#2563EB] text-white px-3 py-1 rounded-none font-mono text-xs font-bold flex items-center gap-1.5 shadow-xs whitespace-nowrap">
                <span>#</span>
                <span>hero</span>
                {introPhase >= 2 && (
                  <span className="text-blue-200 font-normal">
                    · Auto Layout [Shift+A] ⊞
                  </span>
                )}
              </div>

              {/* Live Dimensions Callout (during Phase 1 drag) */}
              {introPhase === 1 && (
                <div className="absolute bottom-2.5 right-3 bg-slate-900 border border-slate-700 text-white px-3 py-1 rounded-none text-xs font-mono font-bold shadow-xs flex items-center gap-1.5 z-20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>
                    {dimensions.w} × {dimensions.h}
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
              <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] rounded-none absolute -bottom-1.5 -right-1.5 shadow-xs z-30" />
            </motion.div>

            {/* Click Ripple on Headline Text Activation (Phase 2) */}
            {introPhase === 2 && (
              <motion.div
                initial={{ scale: 0.2, opacity: 0.9 }}
                animate={{ scale: 2.4, opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="absolute top-[38%] left-[18%] w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#EC4899] bg-[#EC4899]/20 pointer-events-none z-40"
              />
            )}

            {/* ─── 1. YASH CURSOR (BUILDER · SHINING PINK) ─── */}
            <motion.div
              initial={{ x: "0%", y: "0%" }}
              animate={
                introPhase === 0
                  ? { x: "0%", y: "0%" }
                  : introPhase === 1
                  ? { x: "98%", y: "98%" }
                  : introPhase === 2
                  ? { x: "18%", y: "38%" }
                  : introPhase === 3
                  ? { x: "56%", y: "44%" }
                  : { x: "82%", y: "78%" }
              }
              transition={{
                duration:
                  introPhase === 1
                    ? 1.6
                    : introPhase === 2
                    ? 0.8
                    : introPhase === 3
                    ? 2.1
                    : 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute pointer-events-none z-[120] flex items-start will-change-transform transform-gpu"
            >
              <div className="relative flex items-start -translate-x-[2px] -translate-y-[2px]">
                {/* Specular Lens Flare on Pointer Tip */}
                <div className="absolute -top-1.5 -left-1.5 w-4 h-4 pointer-events-none z-30 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_#ffffff,0_0_10px_#EC4899]" />
                </div>

                {/* Figma Triangle Chevron Pointer */}
                <div className="relative shrink-0 z-10">
                  <svg
                    className="w-4 h-4 drop-shadow-[0_0_8px_rgba(236,72,153,0.9)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M1 1 L14 6 L8.5 8.5 L6 14 Z"
                      fill="#EC4899"
                      stroke="#FFFFFF"
                      strokeWidth="1.25"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Figma Multiplayer Cursor Badge */}
                <motion.div
                  layout
                  className={
                    "ml-1.5 mt-1 bg-gradient-to-r from-[#EC4899] via-[#F43F5E] to-[#E11D48] text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-[0_2px_10px_rgba(0,0,0,0.18)] select-none " +
                    (displayedYashSpeech && displayedYashSpeech.trim() !== ""
                      ? "px-3.5 py-1.5 flex flex-col items-start text-left max-w-[280px]"
                      : "px-2.5 py-1 flex items-center")
                  }
                >
                  {displayedYashSpeech && displayedYashSpeech.trim() !== "" ? (
                    <>
                      <span className="text-[10px] font-sans font-medium text-white/85 leading-tight">
                        Yash
                      </span>
                      <span className="text-[12.5px] font-sans font-bold text-white leading-snug mt-0.5">
                        {displayedYashSpeech}
                      </span>
                    </>
                  ) : (
                    <span className="text-[11px] font-sans font-bold text-white leading-none whitespace-nowrap">
                      Yash (Me) ✨
                    </span>
                  )}
                </motion.div>
              </div>
            </motion.div>

            {/* ─── 2. LEAD / PM CURSOR ─── */}
            <motion.div
              initial={{ x: "75%", y: "15%", opacity: 0 }}
              animate={
                introPhase >= 1 && introPhase <= 3
                  ? { x: "85%", y: "30%", opacity: 1 }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute pointer-events-none z-50 flex items-start will-change-transform transform-gpu"
            >
              <div className="relative flex items-start -translate-x-[2px] -translate-y-[2px]">
                <svg
                  className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] shrink-0 z-10"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M1 1 L14 6 L8.5 8.5 L6 14 Z"
                    fill="#7C3AED"
                    stroke="#FFFFFF"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                  />
                </svg>
                {displayedLeadSpeech && (
                  <div className="ml-1.5 mt-1 bg-[#7C3AED] text-white px-3 py-1 rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-md text-xs font-bold font-sans">
                    {displayedLeadSpeech}
                  </div>
                )}
              </div>
            </motion.div>

            {/* ─── 3. FRONTEND DEV CURSOR ─── */}
            <motion.div
              initial={{ x: "20%", y: "75%", opacity: 0 }}
              animate={
                introPhase >= 2 && introPhase <= 4
                  ? { x: "40%", y: "82%", opacity: 1 }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute pointer-events-none z-50 flex items-start will-change-transform transform-gpu"
            >
              <div className="relative flex items-start -translate-x-[2px] -translate-y-[2px]">
                <svg
                  className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] shrink-0 z-10"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M1 1 L14 6 L8.5 8.5 L6 14 Z"
                    fill="#059669"
                    stroke="#FFFFFF"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                  />
                </svg>
                {displayedDevSpeech && (
                  <div className="ml-1.5 mt-1 bg-[#059669] text-white px-3 py-1 rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-md text-xs font-bold font-sans">
                    {displayedDevSpeech}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {/* ─────────────────────────────────────────────────────────────
            1. FLOATING WASHI TAPE ON CANVAS
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={
            introPhase >= 4
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.85 }
          }
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-6 left-4 sm:left-12 pointer-events-none hidden sm:block"
        >
          <WashiTape rotation={-14} color="yellow" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={
            introPhase >= 4
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.85 }
          }
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-8 right-6 sm:right-16 pointer-events-none hidden sm:block"
        >
          <WashiTape rotation={18} color="pink" />
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            2. REAL STATUS PILLS (Product Designer & Availability)
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={
            introPhase >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }
          }
          transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 mb-5"
        >
          <div className="px-3.5 py-1 bg-white border border-slate-200/90 rounded-full shadow-2xs text-xs font-sans flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="font-bold text-[#0F172A]">
              Senior / Lead Product Designer
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-600">0➔1 &amp; Enterprise AI</span>
          </div>

          <div className="relative inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50/90 border border-emerald-200/90 rounded-full text-xs font-sans text-emerald-800 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
            <span className="font-bold tracking-tight">AVAILABLE IMMEDIATELY</span>
          </div>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            3. HEADLINE: ZERO-TO-ONE CRAFT (Strict Sequential Typing)
            ───────────────────────────────────────────────────────────── */}
        <h1 className="hero-text-knockout font-sans font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight text-[#0F172A] leading-[1.05] max-w-4xl mx-auto mb-5 min-h-[160px] sm:min-h-[220px] flex flex-col justify-center">
          <div>
            {/* Phrase 1: Designing 0➔1 systems */}
            <span>{reducedMotion || introPhase >= 4 ? PART1 : text1}</span>
            {!reducedMotion && showCaret && isPart1Active && (
              <span
                aria-hidden="true"
                className="inline-block w-[3px] sm:w-[4px] h-[0.8em] bg-[#2563EB] ml-0.5 align-middle animate-pulse"
              />
            )}

            {/* Phrase 2: that scale, */}
            {(reducedMotion || introPhase >= 4 || text2.length > 0) && (
              <span className="relative inline-block whitespace-nowrap text-[#2563EB]">
                {reducedMotion || introPhase >= 4 ? PART2 : text2}
                {!reducedMotion && showCaret && isPart2Active && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[3px] sm:w-[4px] h-[0.8em] bg-[#2563EB] ml-0.5 align-middle animate-pulse"
                  />
                )}
              </span>
            )}

            <br className="hidden sm:inline" />

            {/* Phrase 3: without the fluff. */}
            {(reducedMotion || introPhase >= 4 || text3.length > 0) && (
              <span className="font-handwriting font-bold text-5xl sm:text-7xl lg:text-8xl text-[#0F172A] tracking-normal inline-block transform -rotate-1 relative mt-1">
                {reducedMotion || introPhase >= 4 ? PART3 : text3}
                {!reducedMotion && showCaret && isPart3Active && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[3px] sm:w-[4px] h-[0.8em] bg-[#0F172A] ml-0.5 align-middle animate-pulse"
                  />
                )}
                {/* Hand-Drawn Pink Underline */}
                <motion.span
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={
                    introPhase >= 4
                      ? { opacity: 1, scaleX: 1 }
                      : { opacity: 0, scaleX: 0 }
                  }
                  transition={{
                    duration: 0.75,
                    delay: introPhase >= 6 ? 0 : 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute -bottom-2 left-0 w-44 origin-left inline-block"
                >
                  <HandDrawnUnderline
                    color="#E62E9B"
                    className="w-full opacity-80"
                  />
                </motion.span>
              </span>
            )}
          </div>
        </h1>

        {/* ─────────────────────────────────────────────────────────────
            4. SUB-HEADLINE: AUTHENTIC EXPERIENCE DOSSIER
            ───────────────────────────────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={
            introPhase >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
          }
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="hero-text-knockout font-sans text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed font-normal"
        >
          Hey, I'm <strong className="text-slate-900 font-bold">Yash Ramdas</strong>.{" "}
          4+ years building high-density SaaS, Enterprise AI, and low-code platforms
          at scale. I bridge the gap between design craft, systems thinking, and
          production-ready frontend code.
        </motion.p>

        {/* ─────────────────────────────────────────────────────────────
            5. CALLS TO ACTION (With Hand-Drawn Annotation Arrow)
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={
            introPhase >= 5 ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
          }
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 relative"
        >
          {/* Hand-drawn arrow pointing to Selected Works */}
          <div className="absolute -top-12 -left-12 sm:-left-16 pointer-events-none hidden md:block">
            <HandDrawnArrow color="#EA580C" className="w-12 h-8 -rotate-12" />
          </div>

          {/* Phase 5 Inspect Selection Highlight */}
          {introPhase === 5 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -top-2 -left-2 -right-2 -bottom-2 border-2 border-dashed border-[#00B060] pointer-events-none rounded-full"
            >
              <span className="absolute -top-5 left-4 bg-[#00B060] text-white px-2 py-0.5 text-[9px] font-mono font-bold rounded-full">
                CTA_Button_Primary · 200px
              </span>
            </motion.div>
          )}

          <button
            onClick={onExploreWork}
            data-cursor="link"
            className="px-6 py-3 bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-all rounded-full font-sans text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_16px_-2px_rgba(15,23,42,0.16),0_2px_6px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_28px_-4px_rgba(15,23,42,0.22),0_4px_10px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>Inspect Selected Work</span>
            <ArrowDown size={14} />
          </button>

          <a
            href="/Yash_Ramdas_Resume.pdf"
            download="Yash_Ramdas_Product_Designer_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
            className="px-6 py-3 bg-slate-900 hover:bg-[#2563EB] text-white rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center gap-2"
          >
            <Download size={14} />
            <span>Download Resume</span>
          </a>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            6. TACTILE STICKY NOTES DIRECTLY ON THE HERO SECTION
            ───────────────────────────────────────────────────────────── */}
        {/* 1. TOP-LEFT STICKY NOTE: AI Agent Interfaces // Green with BAM! Badge */}
        <CanvasElement
          id="hero-sticky-2"
          className="absolute top-24 sm:top-28 md:top-32 left-0 sm:left-2 lg:-left-10 xl:-left-16 z-20 pointer-events-auto block"
        >
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={
              introPhase >= 4 ? { opacity: 1, x: 0 } : { opacity: 0, x: -25 }
            }
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative"
          >
            {/* Attached BAM! Sticker on Top-Right Corner of Green Card */}
            <div className="absolute -top-3.5 -right-2 z-30 px-2.5 py-0.5 bg-[#EA580C] text-white font-black font-sans text-[11px] rounded-md shadow-md border border-white rotate-12 flex items-center gap-1 select-none pointer-events-none">
              <span>💥 BAM!</span>
            </div>

            <div className="w-48 sm:w-56 p-4 bg-[#DCFCE7] text-[#166534] rounded-[8px] shadow-[0_16px_36px_rgba(15,23,42,0.12),0_2px_8px_rgba(15,23,42,0.06)] border border-[#BBF7D0] hover:scale-105 transition-transform text-left">
              <div className="font-sans text-[9px] font-bold uppercase tracking-wider text-emerald-800 mb-1 flex items-center gap-1">
                <Sparkles size={10} />
                <span>AI AGENT INTERFACES</span>
              </div>
              <p className="font-handwriting text-base leading-snug text-[#14532D]">
                "Designed autonomous DAG execution canvases with zero cognitive
                overload."
              </p>
              <div className="mt-2 text-[10px] font-sans font-semibold text-emerald-900 opacity-70">
                — 100% human-in-loop
              </div>
            </div>
          </motion.div>
        </CanvasElement>

        {/* 2. BOTTOM-RIGHT STICKY NOTE: Design Systems // Yellow with CRAFT Badge */}
        <CanvasElement
          id="hero-sticky-1"
          className="absolute top-[220px] sm:top-[235px] md:top-[250px] right-0 sm:right-2 lg:-right-10 xl:-right-16 z-20 pointer-events-auto block"
        >
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={
              introPhase >= 4 ? { opacity: 1, x: 0 } : { opacity: 0, x: 25 }
            }
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Attached CRAFT Sticker on Top-Left Corner of Yellow Card */}
            <div className="absolute -top-3.5 -left-2 z-30 px-2.5 py-0.5 bg-[#E62E9B] text-white font-black font-sans text-[11px] rounded-md shadow-md border border-white -rotate-12 flex items-center gap-1 select-none pointer-events-none">
              <span>✨ CRAFT</span>
            </div>

            <div className="w-48 sm:w-56 p-4 bg-[#FEF08A] text-[#854D0E] rounded-[8px] shadow-[0_16px_36px_rgba(15,23,42,0.12),0_2px_8px_rgba(15,23,42,0.06)] border border-[#FACC15] hover:scale-105 transition-transform text-left">
              <div className="font-sans text-[9px] font-bold uppercase tracking-wider text-amber-800 mb-1 flex items-center gap-1">
                <Sparkles size={10} />
                <span>DESIGN SYSTEMS // ROI</span>
              </div>
              <p className="font-handwriting text-base leading-snug text-[#713F12]">
                "Built 120+ component design system used across 3 Enterprise AI
                products."
              </p>
              <div className="mt-2 text-[10px] font-sans font-semibold text-amber-900 opacity-70">
                — Zero UI debt
              </div>
            </div>
          </motion.div>
        </CanvasElement>
      </section>
    </div>
  );
};
