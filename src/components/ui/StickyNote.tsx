import React from "react";
import { motion } from "framer-motion";

interface StickyNoteProps {
  title?: string;
  content: string;
  badge?: string;
  color?: "yellow" | "pink" | "green" | "blue" | "orange" | "purple";
  rotation?: number;
  className?: string;
  draggable?: boolean;
}

export const StickyNote: React.FC<StickyNoteProps> = ({
  title,
  content,
  badge,
  color = "yellow",
  rotation = -2,
  className = "",
  draggable = true,
}) => {
  const colorStyles = {
    yellow: "bg-[#FEF08A] text-[#713F12] border-[#FACC15] shadow-canvas-md",
    pink: "bg-[#FCE7F3] text-[#831843] border-[#F472B6] shadow-canvas-md",
    green: "bg-[#DCFCE7] text-[#14532D] border-[#86EFAC] shadow-canvas-md",
    blue: "bg-[#E0F2FE] text-[#0C4A6E] border-[#7DD3FC] shadow-canvas-md",
    orange: "bg-[#FFEDD5] text-[#7C2D12] border-[#FDBA74] shadow-canvas-md",
    purple: "bg-[#F3E8FF] text-[#581C87] border-[#D8B4FE] shadow-canvas-md",
  };

  const pinColors = {
    yellow: "bg-[#EAB308]",
    pink: "bg-[#EC4899]",
    green: "bg-[#22C55E]",
    blue: "bg-[#0284C7]",
    orange: "bg-[#EA580C]",
    purple: "bg-[#A855F7]",
  };

  return (
    <motion.div
      drag={draggable}
      dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
      onDragStart={() => {
        window.dispatchEvent(
          new CustomEvent("portfolio_achievement", { detail: { achievementId: "drag_note" } })
        );
        if (typeof window !== "undefined" && !window.localStorage.getItem("portfolio-canvas-discovered")) {
          window.localStorage.setItem("portfolio-canvas-discovered", "true");
          window.dispatchEvent(new CustomEvent("canvas_note_dragged"));
        }
      }}
      whileHover={{ scale: 1.04, rotate: 0, zIndex: 40 }}
      whileTap={{ scale: 0.98 }}
      initial={{ rotate: rotation }}
      className={[
        "relative p-4 rounded-[3px] border select-none cursor-grab active:cursor-grabbing transition-shadow hover:shadow-2xl max-w-[260px] sm:max-w-[280px]",
        colorStyles[color],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {/* Top Push Pin / Tape */}
      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 flex items-center justify-center">
        <div className={["w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm", pinColors[color]].join(" ")} />
      </div>

      {badge && (
        <div className="mb-2 inline-block">
          <span className="px-2 py-0.5 bg-black/10 rounded font-mono text-[9px] font-bold uppercase tracking-wider">
            {badge}
          </span>
        </div>
      )}

      {title && (
        <h4 className="font-sans font-bold text-sm leading-snug mb-1 text-inherit">
          {title}
        </h4>
      )}

      <p className="font-handwriting text-xl sm:text-2xl leading-snug font-semibold text-inherit">
        {content}
      </p>

      <div className="mt-2 text-right">
        <span className="font-mono text-[8px] opacity-60 uppercase">
          [DRAG ME]
        </span>
      </div>
    </motion.div>
  );
};
