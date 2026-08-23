import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Repeat } from "lucide-react";

interface PolaroidCardProps {
  caption?: string;
  rotation?: number;
  isPortrait?: boolean;
  imageSrc?: string;
  tagBadge?: string;
  stackImageSrc?: string;
  stackCaption?: string;
  className?: string;
}

export const PolaroidCard: React.FC<PolaroidCardProps> = ({
  rotation = -4,
  imageSrc,
  stackImageSrc,
  className = "",
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [scale, setScale] = useState<number>(1);
  const [isBlasting, setIsBlasting] = useState<boolean>(false);
  const [isResizing, setIsResizing] = useState<boolean>(false);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const isDraggingResize = useRef<boolean>(false);
  const startPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const startScale = useRef<number>(1);

  const currentImage = isFlipped && stackImageSrc ? stackImageSrc : imageSrc;

  // Trigger the celebratory particle blast explosion
  const triggerBlast = () => {
    setIsBlasting(true);

    window.dispatchEvent(
      new CustomEvent("portfolio_achievement", {
        detail: { achievementId: "photo_blast" },
      })
    );

    setTimeout(() => {
      setIsBlasting(false);
      setScale(1); // Spring back to default size smoothly
    }, 1800);
  };

  // Cursor Drag-to-Resize Handler on Handles
  const handlePointerDown = (e: React.PointerEvent, corner: "bottom-right" | "top-right" | "bottom-left" | "top-left" | "edge") => {
    e.stopPropagation();
    e.preventDefault();
    if (isBlasting) return;

    isDraggingResize.current = true;
    setIsResizing(true);
    startPos.current = { x: e.clientX, y: e.clientY };
    startScale.current = scale;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!isDraggingResize.current) return;
      const dx = moveEvent.clientX - startPos.current.x;
      const dy = moveEvent.clientY - startPos.current.y;
      
      // Calculate distance dragged outward
      let delta = (dx + dy) / 140;
      if (corner === "top-left") delta = (-dx - dy) / 140;
      if (corner === "top-right") delta = (dx - dy) / 140;
      if (corner === "bottom-left") delta = (-dx + dy) / 140;

      const newScale = Math.max(0.8, Math.min(startScale.current + delta, 2.2));
      setScale(newScale);

      if (newScale >= 2.15) {
        isDraggingResize.current = false;
        setIsResizing(false);
        triggerBlast();
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
      }
    };

    const handlePointerUp = () => {
      isDraggingResize.current = false;
      setIsResizing(false);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  // 24 Confetti particles for explosion
  const particles = Array.from({ length: 24 });
  const particleColors = ["#2563EB", "#E62E9B", "#F59E0B", "#10B981", "#8B5CF6", "#EF4444", "#3B82F6"];
  const particleEmojis = ["💥", "✨", "🎉", "🚀", "💯", "❤️", "⭐", "🔥"];

  return (
    <div
      ref={cardRef}
      className={["relative select-none inline-block", className].filter(Boolean).join(" ")}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {/* ─────────────────────────────────────────────────────────────
          CELEBRATORY PARTICLE BLAST EXPLOSION OVERLAY
          ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isBlasting && (
          <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center">
            {/* Shockwave Ring 1 */}
            <motion.div
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 3.5, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute w-44 h-44 rounded-full border-4 border-[#2563EB]"
            />

            {/* Shockwave Ring 2 */}
            <motion.div
              initial={{ scale: 0.1, opacity: 0.9 }}
              animate={{ scale: 4.2, opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeOut", delay: 0.1 }}
              className="absolute w-44 h-44 rounded-full border-4 border-[#E62E9B]"
            />

            {/* Radiating Confetti & Emojis */}
            {particles.map((_, i) => {
              const angle = (i / particles.length) * 360;
              const radius = 140 + Math.random() * 100;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;
              const color = particleColors[i % particleColors.length];
              const isEmoji = i % 3 === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{
                    x,
                    y,
                    scale: isEmoji ? [0, 1.4, 0] : [0, 1, 0],
                    rotate: [0, 360],
                    opacity: [1, 1, 0],
                  }}
                  transition={{ duration: 0.9 + Math.random() * 0.4, ease: "easeOut" }}
                  className="absolute"
                >
                  {isEmoji ? (
                    <span className="text-2xl drop-shadow-md">
                      {particleEmojis[i % particleEmojis.length]}
                    </span>
                  ) : (
                    <div
                      style={{ backgroundColor: color }}
                      className="w-3.5 h-3.5 rounded-full shadow-md border border-white"
                    />
                  )}
                </motion.div>
              );
            })}

            {/* Center Comic Blast Banner */}
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: [0, 1.25, 1], rotate: [-15, 6, 0] }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="px-5 py-2.5 bg-[#0F172A] text-white font-mono font-black text-sm rounded-xl border-2 border-white shadow-2xl flex items-center gap-2 whitespace-nowrap z-50"
            >
              <span>💥 MAXIMUM SCALE BLAST! 🎉</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          FIGMA SELECTION BOUNDING BOX FRAME (SHARP CRISP 90° CORNERS)
          ───────────────────────────────────────────────────────────── */}
      <motion.div
        animate={{
          scale: isBlasting ? [scale, 1.15, 0.95, 1.05, 1] : scale,
          rotate: isBlasting ? [0, -4, 4, -2, 0] : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: isBlasting ? 12 : 20,
        }}
        className={`relative rounded-none border-2 transition-colors duration-200 cursor-pointer group p-0 bg-white ${
          scale >= 1.8
            ? "border-[#E62E9B] shadow-[0_20px_50px_rgba(15,23,42,0.22)]"
            : "border-[#2563EB] shadow-[0_20px_48px_-8px_rgba(15,23,42,0.16),0_6px_16px_rgba(15,23,42,0.08)]"
        }`}
        onClick={() => stackImageSrc && !isDraggingResize.current && setIsFlipped(!isFlipped)}
      >
        {/* 4 Interactive Corner Selection Square Nodes */}
        <span
          onPointerDown={(e) => handlePointerDown(e, "top-left")}
          title="Drag to resize with cursor"
          className="w-3 h-3 bg-white border-2 border-[#2563EB] hover:bg-blue-100 rounded-none absolute -top-1.5 -left-1.5 z-30 shadow-xs cursor-nwse-resize active:scale-125 transition-transform"
        />
        <span
          onPointerDown={(e) => handlePointerDown(e, "top-right")}
          title="Drag to resize with cursor"
          className="w-3 h-3 bg-white border-2 border-[#2563EB] hover:bg-blue-100 rounded-none absolute -top-1.5 -right-1.5 z-30 shadow-xs cursor-nesw-resize active:scale-125 transition-transform"
        />
        <span
          onPointerDown={(e) => handlePointerDown(e, "bottom-left")}
          title="Drag to resize with cursor"
          className="w-3 h-3 bg-white border-2 border-[#2563EB] hover:bg-blue-100 rounded-none absolute -bottom-1.5 -left-1.5 z-30 shadow-xs cursor-nesw-resize active:scale-125 transition-transform"
        />
        <span
          onPointerDown={(e) => handlePointerDown(e, "bottom-right")}
          title="Drag to resize with cursor (Scale to 220% to blast!)"
          className="w-3 h-3 bg-white border-2 border-[#2563EB] hover:bg-blue-100 rounded-none absolute -bottom-1.5 -right-1.5 z-30 shadow-xs cursor-nwse-resize active:scale-125 transition-transform"
        />

        {/* 4 Interactive Edge Midpoint Square Handles */}
        <span
          onPointerDown={(e) => handlePointerDown(e, "edge")}
          title="Drag to resize with cursor"
          className="w-3 h-3 bg-white border-2 border-[#2563EB] hover:bg-blue-100 rounded-none absolute -top-1.5 left-1/2 -translate-x-1/2 z-30 shadow-xs cursor-ns-resize"
        />
        <span
          onPointerDown={(e) => handlePointerDown(e, "edge")}
          title="Drag to resize with cursor"
          className="w-3 h-3 bg-white border-2 border-[#2563EB] hover:bg-blue-100 rounded-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 z-30 shadow-xs cursor-ns-resize"
        />
        <span
          onPointerDown={(e) => handlePointerDown(e, "edge")}
          title="Drag to resize with cursor"
          className="w-3 h-3 bg-white border-2 border-[#2563EB] hover:bg-blue-100 rounded-none absolute -left-1.5 top-1/2 -translate-y-1/2 z-30 shadow-xs cursor-ew-resize"
        />
        <span
          onPointerDown={(e) => handlePointerDown(e, "edge")}
          title="Drag to resize with cursor"
          className="w-3 h-3 bg-white border-2 border-[#2563EB] hover:bg-blue-100 rounded-none absolute -right-1.5 top-1/2 -translate-y-1/2 z-30 shadow-xs cursor-ew-resize"
        />

        {/* Live Cursor Dimension Tooltip while dragging */}
        {(isResizing || scale > 1.05) && (
          <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-[#0F172A] text-white rounded-none font-mono text-[9px] font-bold z-40 whitespace-nowrap shadow-md flex items-center gap-1.5">
            <span>W: {Math.round(240 * scale)} H: {Math.round(280 * scale)} ({Math.round(scale * 100)}%)</span>
            {scale >= 1.6 && <span className="text-yellow-300">💥 DRAG MORE TO BLAST</span>}
          </div>
        )}

        {/* Pure Edge-to-Edge Photo with Sharp 90° Corners */}
        <div className="w-56 sm:w-64 aspect-[4/4.6] rounded-none overflow-hidden relative">
          {currentImage ? (
            <div className="w-full h-full relative">
              <img
                src={currentImage}
                alt="Yash photo showcase"
                className="w-full h-full object-cover object-center filter contrast-[1.03] brightness-[0.98] transition-transform duration-300 group-hover:scale-102 rounded-none"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.04) 60%, rgba(0,0,0,0) 100%)",
                }}
              />

              {/* Flip indicator prompt if stacked image */}
              {stackImageSrc && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-black/60 backdrop-blur-md text-white rounded-md text-[10px] font-mono font-bold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <Repeat size={10} />
                  <span>CLICK TO FLIP</span>
                </div>
              )}
            </div>
          ) : (
            <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-400 font-mono text-xs">
              Photo
            </div>
          )}
        </div>

        {/* Diagonal Resize Indicator on Bottom-Right (Interactive with cursor drag) */}
        <div
          onPointerDown={(e) => handlePointerDown(e, "bottom-right")}
          title="Click & drag with cursor to resize (Drag to max to blast! 💥)"
          className="absolute -bottom-6 -right-6 z-40 p-1.5 text-[#2563EB] hover:text-[#1D4ED8] cursor-nwse-resize opacity-70 group-hover:opacity-100 hover:scale-125 transition-all"
        >
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M14 10V14H10" />
            <path d="M14 14L8 8" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
};
