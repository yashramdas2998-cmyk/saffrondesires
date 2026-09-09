import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MousePointer,
  Pencil,
  Square,
  Circle,
  MoveUpRight,
  Star,
  Palette,
  Sparkles,
  Trash2,
  EyeOff,
  Eye,
  Undo2,
} from "lucide-react";
import { useMousePosition } from "../../hooks/useMousePosition";
import { useCanvasInteract } from "./InteractiveCanvasProvider";

type ActiveTool = "select" | "draw" | "rect" | "circle" | "arrow" | "star";

interface ShapeItem {
  id: number;
  type: ActiveTool;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color: string;
  createdAt: number;
}

interface StrokeItem {
  id: number;
  type: "draw";
  points: { x: number; y: number }[];
  color: string;
  createdAt: number;
}

const PALETTES = [
  { name: "Royal Blue", hex: "#2563EB", label: "Default Pro" },
  { name: "Cyber Purple", hex: "#8B5CF6", label: "AI & Future" },
  { name: "Neon Emerald", hex: "#10B981", label: "Clean Growth" },
  { name: "Warm Amber", hex: "#D97706", label: "Editorial" },
  { name: "Hot Pink", hex: "#E62E9B", label: "FigJam Jam" },
];

export const CanvasPlayground: React.FC = () => {
  const mouse = useMousePosition();
  const [activeTool, setActiveTool] = useState<ActiveTool>("select");
  const [activeColor, setActiveColor] = useState<string>("#2563EB");
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [showPaletteMenu, setShowPaletteMenu] = useState<boolean>(false);
  const [isToolbarHidden, setIsToolbarHidden] = useState<boolean>(true);
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const [showHideTooltip, setShowHideTooltip] = useState<boolean>(false);
  const [showDoodlePrompt, setShowDoodlePrompt] = useState<boolean>(true);
  const [doodleQuoteIndex, setDoodleQuoteIndex] = useState<number>(0);

  const FUNNY_DOODLE_QUOTES = [
    "Bored? Enter Canvas Editor to sketch neon annotations 🎨",
    "Secret FigJam mode: Draw ideas & flows live on canvas ✍️",
    "Productivity break: Annotate & remix right on screen 🖍️",
    "Zero UI debt: Freehand sketches auto-clean in 6s 🧼",
    "Toggle between View & Edit mode anytime [V] / [E] ✨",
  ];

  // Rotate funny doodle tooltip quotes every 6 seconds when toolbar is hidden
  useEffect(() => {
    const interval = setInterval(() => {
      setDoodleQuoteIndex((prev) => (prev + 1) % FUNNY_DOODLE_QUOTES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Auto-hide the doodle tooltip after a 6.5s delay so it doesn't linger indefinitely
  useEffect(() => {
    const autoHideTimer = setTimeout(() => {
      setShowDoodlePrompt(false);
    }, 6500);

    return () => clearTimeout(autoHideTimer);
  }, []);

  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return (
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches
    );
  });

  if (isTouchDevice) {
    return null;
  }

  const { deletedIds, restoreAll, resetAll, hasModifications } = useCanvasInteract();

  // Listen for splash intro completion to gently inform the user about the Eye button
  useEffect(() => {
    const handleIntroDone = () => {
      setTimeout(() => {
        setShowHideTooltip(true);
      }, 700);
    };

    window.addEventListener("skip_portfolio_intro", handleIntroDone);

    const timer = setTimeout(() => {
      setShowHideTooltip(true);
    }, 16800);

    return () => {
      window.removeEventListener("skip_portfolio_intro", handleIntroDone);
      clearTimeout(timer);
    };
  }, []);

  // Auto-hide the Eye button tooltip after 5s if triggered
  useEffect(() => {
    if (showHideTooltip) {
      const timer = setTimeout(() => {
        setShowHideTooltip(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showHideTooltip]);

  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const currentStrokeRef = useRef<{ x: number; y: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shapesRef = useRef<ShapeItem[]>([]);
  const strokesRef = useRef<StrokeItem[]>([]);
  const activeToolRef = useRef<ActiveTool>(activeTool);
  const activeColorRef = useRef<string>(activeColor);

  useEffect(() => {
    activeToolRef.current = activeTool;
  }, [activeTool]);

  useEffect(() => {
    activeColorRef.current = activeColor;
  }, [activeColor]);

  // ─────────────────────────────────────────────────────────────
  // 1. GLOBAL KEYBOARD SHORTCUTS FOR TOOLS & ACTIONS
  // ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      if (e.key === "v" || e.key === "V") setActiveTool("select");
      if (e.key === "e" || e.key === "E" || e.key === "p" || e.key === "P" || e.key === "d" || e.key === "D") setActiveTool("draw");
      if (e.key === "r" || e.key === "R") setActiveTool("rect");
      if (e.key === "o" || e.key === "O" || e.key === "c" || e.key === "C") setActiveTool("circle");
      if (e.key === "a" || e.key === "A") setActiveTool("arrow");
      if (e.key === "s" || e.key === "S") setActiveTool("star");
      if (e.key === "Escape") {
        setShowPaletteMenu(false);
        setActiveTool("select");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // ─────────────────────────────────────────────────────────────
  // 2. 60FPS SMOOTH FADE ANIMATION LOOP (SCRIBBLES FADE IN 6-7s)
  // ─────────────────────────────────────────────────────────────
  useEffect(() => {
    let animFrame: number;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        animFrame = requestAnimationFrame(render);
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        animFrame = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const now = Date.now();
      const FADE_START_MS = 4500;
      const TOTAL_LIFETIME_MS = 6500;

      // 1. Render Freehand Strokes
      strokesRef.current = strokesRef.current.filter((st) => now - st.createdAt < TOTAL_LIFETIME_MS);
      strokesRef.current.forEach((st) => {
        const age = now - st.createdAt;
        let opacity = 1;
        if (age > FADE_START_MS) {
          opacity = Math.max(0, 1 - (age - FADE_START_MS) / (TOTAL_LIFETIME_MS - FADE_START_MS));
        }

        if (st.points.length > 1) {
          ctx.save();
          ctx.beginPath();
          ctx.strokeStyle = st.color;
          ctx.globalAlpha = opacity;
          ctx.lineWidth = 3;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.moveTo(st.points[0].x, st.points[0].y);
          for (let i = 1; i < st.points.length; i++) {
            ctx.lineTo(st.points[i].x, st.points[i].y);
          }
          ctx.stroke();
          ctx.restore();
        }
      });

      // 2. Render Ephemeral Shapes
      shapesRef.current = shapesRef.current.filter((s) => now - s.createdAt < TOTAL_LIFETIME_MS);
      shapesRef.current.forEach((s) => {
        const age = now - s.createdAt;
        let opacity = 1;
        if (age > FADE_START_MS) {
          opacity = Math.max(0, 1 - (age - FADE_START_MS) / (TOTAL_LIFETIME_MS - FADE_START_MS));
        }

        ctx.save();
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = opacity;
        ctx.lineWidth = 2.5;

        if (s.type === "rect") {
          const w = s.endX - s.startX;
          const h = s.endY - s.startY;
          ctx.strokeRect(s.startX, s.startY, w, h);
        } else if (s.type === "circle") {
          const rx = Math.abs(s.endX - s.startX) / 2;
          const ry = Math.abs(s.endY - s.startY) / 2;
          const cx = s.startX + (s.endX - s.startX) / 2;
          const cy = s.startY + (s.endY - s.startY) / 2;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (s.type === "arrow") {
          ctx.beginPath();
          ctx.moveTo(s.startX, s.startY);
          ctx.lineTo(s.endX, s.endY);
          ctx.stroke();
          const headlen = 14;
          const angle = Math.atan2(s.endY - s.startY, s.endX - s.startX);
          ctx.beginPath();
          ctx.moveTo(s.endX, s.endY);
          ctx.lineTo(
            s.endX - headlen * Math.cos(angle - Math.PI / 6),
            s.endY - headlen * Math.sin(angle - Math.PI / 6)
          );
          ctx.moveTo(s.endX, s.endY);
          ctx.lineTo(
            s.endX - headlen * Math.cos(angle + Math.PI / 6),
            s.endY - headlen * Math.sin(angle + Math.PI / 6)
          );
          ctx.stroke();
        } else if (s.type === "star") {
          const cx = (s.startX + s.endX) / 2;
          const cy = (s.startY + s.endY) / 2;
          const spikes = 5;
          const outerRadius = Math.max(12, Math.hypot(s.endX - s.startX, s.endY - s.startY) / 2);
          const innerRadius = outerRadius / 2.2;
          let rot = (Math.PI / 2) * 3;
          let x = cx;
          let y = cy;
          const step = Math.PI / spikes;

          ctx.beginPath();
          ctx.moveTo(cx, cy - outerRadius);
          for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
          }
          ctx.lineTo(cx, cy - outerRadius);
          ctx.closePath();
          ctx.stroke();
        }

        ctx.restore();
      });

      // 3. Render In-Progress Active Stroke
      if (currentStrokeRef.current.length > 1) {
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = activeColorRef.current;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.moveTo(currentStrokeRef.current[0].x, currentStrokeRef.current[0].y);
        for (let i = 1; i < currentStrokeRef.current.length; i++) {
          ctx.lineTo(currentStrokeRef.current[i].x, currentStrokeRef.current[i].y);
        }
        ctx.stroke();
        ctx.restore();
      }

      animFrame = requestAnimationFrame(render);
    };

    animFrame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrame);
    };
  }, []);

  // Sync canvas dimensions
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ─────────────────────────────────────────────────────────────
  // 3. POINTER EVENT HANDLERS
  // ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest(".no-draw") || target.closest("button") || target.closest("a")) {
        return;
      }

      if (activeToolRef.current === "select") return;

      setIsDrawing(true);
      dragStartRef.current = { x: e.clientX, y: e.clientY };

      if (activeToolRef.current === "draw") {
        currentStrokeRef.current = [{ x: e.clientX, y: e.clientY }];
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDrawing) return;

      if (activeToolRef.current === "draw") {
        currentStrokeRef.current.push({ x: e.clientX, y: e.clientY });
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDrawing) return;
      setIsDrawing(false);

      const start = dragStartRef.current;
      if (!start) return;

      const now = Date.now();

      if (activeToolRef.current === "draw") {
        if (currentStrokeRef.current.length > 1) {
          strokesRef.current.push({
            id: now,
            type: "draw",
            points: [...currentStrokeRef.current],
            color: activeColorRef.current,
            createdAt: now,
          });
        }
        currentStrokeRef.current = [];
      } else {
        const dist = Math.hypot(e.clientX - start.x, e.clientY - start.y);
        if (dist > 8) {
          shapesRef.current.push({
            id: now,
            type: activeToolRef.current,
            startX: start.x,
            startY: start.y,
            endX: e.clientX,
            endY: e.clientY,
            color: activeColorRef.current,
            createdAt: now,
          });
        }
      }

      dragStartRef.current = null;
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDrawing]);

  const handleClearCanvas = () => {
    shapesRef.current = [];
    strokesRef.current = [];
    currentStrokeRef.current = [];
  };

  const handleApplyPalette = (hex: string) => {
    setActiveColor(hex);
    document.documentElement.style.setProperty("--color-brand-primary", hex);
  };

  return (
    <>
      {/* Dynamic Overlay Canvas for Freehand Ink & Shapes */}
      <canvas
        ref={canvasRef}
        className={[
          "fixed inset-0 z-30 pointer-events-none transition-opacity duration-300",
          activeTool !== "select" ? "opacity-100 cursor-crosshair" : "opacity-100",
        ].join(" ")}
      />

      {/* ─────────────────────────────────────────────────────────────
          2. MINIMAL TOGGLE WHEN HIDDEN (Floating Bottom Pill with Funny Tooltip)
          ───────────────────────────────────────────────────────────── */}
      {isToolbarHidden && (
        <div className="fixed bottom-6 left-0 right-0 z-40 flex justify-center pointer-events-none select-none">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="pointer-events-auto relative flex flex-col items-center"
          >
            {/* Funny Doodle Prompt Tooltip - Centered via Framer Motion x: "-50%" */}
            <AnimatePresence>
              {showDoodlePrompt && (
                <motion.div
                  initial={{ opacity: 0, y: 8, x: "-50%", scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, x: "-50%", scale: 1 }}
                  exit={{ opacity: 0, y: 6, x: "-50%", scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  style={{ left: "50%" }}
                  className="absolute -top-12 bg-[#0F172A] text-white px-3.5 py-1.5 rounded-full text-[11px] font-sans font-semibold shadow-2xl border border-slate-700/80 flex items-center gap-2 whitespace-nowrap z-50 pointer-events-auto"
                >
                  <span className="flex items-center gap-1.5">
                    <span className="animate-bounce">🎨</span>
                    <span>{FUNNY_DOODLE_QUOTES[doodleQuoteIndex]}</span>
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDoodlePrompt(false);
                    }}
                    className="text-slate-400 hover:text-white ml-1 text-xs p-0.5 leading-none cursor-pointer"
                    aria-label="Dismiss doodle hint"
                  >
                    ✕
                  </button>
                  {/* Caret Arrow perfectly centered at bottom pointing down */}
                  <div
                    style={{ left: "50%", transform: "translateX(-50%) rotate(45deg)" }}
                    className="absolute -bottom-1 w-2 h-2 bg-[#0F172A] border-r border-b border-slate-700/80"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => {
                setIsToolbarHidden(false);
                setShowDoodlePrompt(false);
                setShowHideTooltip(false);
              }}
              onMouseEnter={() => setHoveredTool("Click to open Edit & Annotation toolbar 🎨")}
              onMouseLeave={() => setHoveredTool(null)}
              data-cursor="link"
              aria-label="Open Edit Toolbar"
              className="px-4 py-2 bg-white/95 backdrop-blur-xl border border-slate-200 shadow-[0_12px_28px_rgba(15,23,42,0.12)] rounded-full font-sans text-xs font-bold text-slate-800 flex items-center gap-2 hover:bg-slate-50 transition-all hover:scale-105 cursor-pointer ring-1 ring-slate-100 group"
            >
              <Sparkles size={13} className="text-[#2563EB]" />
              <span>Canvas Editor</span>
              <span className="text-[10px] text-slate-400 font-mono font-normal group-hover:text-slate-600">[E]</span>
            </button>
          </motion.div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          3. FIGJAM / LINEAR FLOATING DOCK TOOLBAR (REFINED HIGH CRAFT UX)
          ───────────────────────────────────────────────────────────── */}
      {!isToolbarHidden && (
        <div className="fixed bottom-6 left-0 right-0 z-40 flex justify-center pointer-events-none select-none">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="pointer-events-auto no-draw"
          >
            <div className="relative flex items-center gap-1 p-1.5 bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_20px_50px_-8px_rgba(15,23,42,0.16),0_4px_16px_rgba(15,23,42,0.06)] rounded-2xl ring-1 ring-slate-100">
              
              {/* ─── GROUP 1: VIEW & EDIT MODES ─── */}
              <div className="flex items-center gap-0.5 p-0.5 bg-slate-100/90 rounded-xl">
                {/* View Mode */}
                <button
                  onClick={() => setActiveTool("select")}
                  onMouseEnter={() => setHoveredTool("View Mode (V) · Browse & Interact")}
                  onMouseLeave={() => setHoveredTool(null)}
                  data-cursor="link"
                  aria-label="View Mode (V)"
                  className={`relative px-3 py-1.5 rounded-lg font-sans text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    activeTool === "select"
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  {activeTool === "select" && (
                    <motion.div
                      layoutId="activeToolPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-[#0F172A] rounded-lg shadow-sm"
                    />
                  )}
                  <Eye size={13} className="relative z-10" />
                  <span className="relative z-10">View</span>
                </button>

                {/* Canvas Editor */}
                <button
                  onClick={() => setActiveTool("draw")}
                  onMouseEnter={() => setHoveredTool("Canvas Editor (E) · Draw & Annotate · Fades in 6s")}
                  onMouseLeave={() => setHoveredTool(null)}
                  data-cursor="link"
                  aria-label="Canvas Editor (E)"
                  className={`relative px-3 py-1.5 rounded-lg font-sans text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    activeTool === "draw"
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  {activeTool === "draw" && (
                    <motion.div
                      layoutId="activeToolPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      style={{ backgroundColor: activeColor }}
                      className="absolute inset-0 rounded-lg shadow-sm"
                    />
                  )}
                  <Sparkles size={13} className="relative z-10" />
                  <span className="relative z-10">Edit</span>
                </button>
              </div>

              {/* Group Divider */}
              <div className="w-[1px] h-5 bg-slate-200/80 mx-1" />

              {/* ─── GROUP 2: SHAPES & STAMPS ─── */}
              <div className="flex items-center gap-0.5">
                {/* Rectangle */}
                <button
                  onClick={() => setActiveTool("rect")}
                  onMouseEnter={() => setHoveredTool("Rectangle (R)")}
                  onMouseLeave={() => setHoveredTool(null)}
                  data-cursor="link"
                  aria-label="Rectangle Tool (R)"
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    activeTool === "rect"
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Square size={14} />
                </button>

                {/* Circle */}
                <button
                  onClick={() => setActiveTool("circle")}
                  onMouseEnter={() => setHoveredTool("Circle (O)")}
                  onMouseLeave={() => setHoveredTool(null)}
                  data-cursor="link"
                  aria-label="Circle Tool (O)"
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    activeTool === "circle"
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Circle size={14} />
                </button>

                {/* Arrow */}
                <button
                  onClick={() => setActiveTool("arrow")}
                  onMouseEnter={() => setHoveredTool("Arrow (A)")}
                  onMouseLeave={() => setHoveredTool(null)}
                  data-cursor="link"
                  aria-label="Arrow Connector (A)"
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    activeTool === "arrow"
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <MoveUpRight size={14} />
                </button>

                {/* Star */}
                <button
                  onClick={() => setActiveTool("star")}
                  onMouseEnter={() => setHoveredTool("Star (S)")}
                  onMouseLeave={() => setHoveredTool(null)}
                  data-cursor="link"
                  aria-label="Star Tool (S)"
                  className={`p-2 rounded-xl transition-all cursor-pointer ${
                    activeTool === "star"
                      ? "bg-[#2563EB] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Star size={14} />
                </button>
              </div>

              {/* Group Divider */}
              <div className="w-[1px] h-5 bg-slate-200/80 mx-1" />

              {/* ─── GROUP 3: COLOR PALETTE REMIXER ─── */}
              <button
                onClick={() => setShowPaletteMenu(!showPaletteMenu)}
                onMouseEnter={() => setHoveredTool("Ink Palette")}
                onMouseLeave={() => setHoveredTool(null)}
                data-cursor="link"
                aria-label="Change Ink Color"
                className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Palette size={14} />
                <span
                  style={{ backgroundColor: activeColor }}
                  className="w-3 h-3 rounded-full border border-white shadow-xs"
                />
              </button>

              {/* Group Divider */}
              <div className="w-[1px] h-5 bg-slate-200/80 mx-1" />

              {/* ─── GROUP 4: UNDO & CANVAS ACTIONS ─── */}
              <div className="flex items-center gap-1">
                {/* Undo Button */}
                <button
                  onClick={resetAll}
                  onMouseEnter={() => setHoveredTool("Undo Moves (⌘Z) · Auto-reverts in 10s")}
                  onMouseLeave={() => setHoveredTool(null)}
                  data-cursor="link"
                  aria-label="Undo Canvas Changes"
                  className={`px-2.5 py-1.5 rounded-xl font-sans text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    hasModifications || deletedIds.length > 0
                      ? "bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <Undo2 size={13} />
                  <span>Undo</span>
                </button>

                {/* Clear Drawings Button */}
                <button
                  onClick={handleClearCanvas}
                  onMouseEnter={() => setHoveredTool("Clear Drawings")}
                  onMouseLeave={() => setHoveredTool(null)}
                  data-cursor="link"
                  aria-label="Clear Canvas Scribbles"
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>

                {/* Hide / Collapse Toolbar Button with Smart Intro Tooltip */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setIsToolbarHidden(true);
                      setShowHideTooltip(false);
                    }}
                    onMouseEnter={() => setHoveredTool("Hide Toolbar")}
                    onMouseLeave={() => setHoveredTool(null)}
                    data-cursor="link"
                    aria-label="Hide Toolbar"
                    className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors cursor-pointer relative"
                  >
                    <EyeOff size={13} />
                  </button>

                  {/* Splash-Complete Hide Prompt Tooltip */}
                  <AnimatePresence>
                    {showHideTooltip && !isToolbarHidden && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.92 }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        className="absolute -top-12 right-0 bg-[#0F172A] text-white px-3 py-1.5 rounded-full text-[11px] font-sans font-semibold shadow-2xl border border-slate-700/80 flex items-center gap-2 whitespace-nowrap z-50 pointer-events-auto"
                      >
                        <span className="flex items-center gap-1.5">
                          <span>💡</span>
                          <span>You can hide the toolbar anytime from this eye button!</span>
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowHideTooltip(false);
                          }}
                          className="text-slate-400 hover:text-white ml-1 text-xs p-0.5 leading-none cursor-pointer"
                          aria-label="Dismiss hint"
                        >
                          ✕
                        </button>
                        {/* Caret Arrow pointing down at the eye button */}
                        <div className="absolute -bottom-1 right-3 w-2 h-2 bg-[#0F172A] rotate-45 border-r border-b border-slate-700/80" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Dynamic Micro-Tooltip Pill */}
              <AnimatePresence>
                {hoveredTool && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#0F172A] text-white font-sans text-[11px] font-semibold rounded-md shadow-xl whitespace-nowrap pointer-events-none z-50 flex items-center gap-1"
                  >
                    <span>{hoveredTool}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Palette Picker Popover */}
              <AnimatePresence>
                {showPaletteMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute bottom-16 left-1/2 -translate-x-1/2 p-3 bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-[0_20px_50px_rgba(15,23,42,0.18)] rounded-2xl w-60 text-left space-y-2 z-50"
                  >
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                      <span className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Ink &amp; Theme Palette
                      </span>
                      <Sparkles size={11} className="text-[#2563EB]" />
                    </div>
                    <div className="space-y-1">
                      {PALETTES.map((p) => (
                        <button
                          key={p.hex}
                          onClick={() => {
                            handleApplyPalette(p.hex);
                            setShowPaletteMenu(false);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between hover:bg-slate-100 text-xs font-sans transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              style={{ backgroundColor: p.hex }}
                              className="w-3.5 h-3.5 rounded-full border border-white shadow-xs group-hover:scale-110 transition-transform"
                            />
                            <span className="font-medium text-slate-800">{p.name}</span>
                          </div>
                          <span className="font-mono text-[10px] text-slate-400">{p.label}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};
