import React from "react";

interface StampBadgeProps {
  name: string;
  color: "yellow" | "green" | "pink" | "blue";
  iconType?: "dots" | "palette" | "puzzle" | "eyes";
  selected?: boolean;
  onClick?: () => void;
}

export const StampBadge: React.FC<StampBadgeProps> = ({
  name,
  color,
  iconType = "dots",
  selected = false,
  onClick,
}) => {
  const badgeColors = {
    yellow: "bg-[#FBBF24] text-[#1E1E24] border-[#D97706]",
    green: "bg-[#10B981] text-white border-[#047857]",
    pink: "bg-[#EC4899] text-white border-[#BE185D]",
    blue: "bg-[#2563EB] text-white border-[#1D4ED8]",
  };

  const miniStampColors = {
    yellow: "bg-[#F59E0B] text-[#78350F]",
    green: "bg-[#059669] text-white",
    pink: "bg-[#DB2777] text-white",
    blue: "bg-[#1D4ED8] text-white",
  };

  const renderMiniIcon = () => {
    switch (iconType) {
      case "palette":
        return <span className="text-sm">🎨</span>;
      case "puzzle":
        return <span className="text-sm">🧩</span>;
      case "eyes":
        return <span className="text-sm">👀</span>;
      default:
        return (
          <div className="grid grid-cols-2 gap-0.5 w-3 h-3">
            <div className="w-1 h-1 rounded-full bg-white/70" />
            <div className="w-1 h-1 rounded-full bg-white/70" />
            <div className="w-1 h-1 rounded-full bg-white/70" />
            <div className="w-1 h-1 rounded-full bg-white/70" />
          </div>
        );
    }
  };

  return (
    <div className="inline-flex items-center gap-1.5 select-none">
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        data-cursor-action="EXPLORE"
        className={[
          "px-5 py-2 rounded-[6px] font-sans font-bold text-sm shadow-sm transition-all duration-200 border-b-2 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-3",
          badgeColors[color],
          selected ? "ring-2 ring-[#121316] ring-offset-2 ring-offset-[#FAF8F5] -translate-y-0.5 shadow-md" : ""
        ].filter(Boolean).join(" ")}
      >
        <span className="tracking-tight">{name}</span>
      </button>

      <div
        className={[
          "w-8 h-8 rounded-[5px] flex items-center justify-center shadow-sm border-b-2 transition-transform hover:scale-110",
          miniStampColors[color]
        ].filter(Boolean).join(" ")}
      >
        {renderMiniIcon()}
      </div>
    </div>
  );
};
