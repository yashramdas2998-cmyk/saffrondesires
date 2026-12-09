import React from "react";

interface WashiTapeProps {
  rotation?: number;
  color?: "yellow" | "blue" | "pink" | "cream";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const WashiTape: React.FC<WashiTapeProps> = ({
  rotation = -12,
  color = "yellow",
  size = "md",
  className = "",
}) => {
  const colors = {
    yellow:
      "bg-[#FDE047]/85 border-[#EAB308]/55 shadow-[0_2px_6px_rgba(15,23,42,0.12)]",
    blue:
      "bg-[#93C5FD]/85 border-[#60A5FA]/55 shadow-[0_2px_6px_rgba(15,23,42,0.12)]",
    pink:
      "bg-[#F9A8D4]/85 border-[#F472B6]/55 shadow-[0_2px_6px_rgba(15,23,42,0.12)]",
    cream:
      "bg-[#E7E2D4]/85 border-[#CBD5E1]/65 shadow-[0_2px_6px_rgba(15,23,42,0.12)]",
  };

  const sizes = {
    sm: "w-10 h-3.5",
    md: "w-14 h-4",
    lg: "w-20 h-5",
  };

  return (
    <div
      aria-hidden="true"
      className={[
        "backdrop-blur-[1.5px] border-y pointer-events-none select-none z-30",
        sizes[size],
        colors[color],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        transform: `rotate(${rotation}deg)`,
        clipPath: "polygon(3% 0%, 97% 2%, 100% 98%, 0% 95%)",
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0px, rgba(255,255,255,0.14) 2px, transparent 2px, transparent 5px)",
      }}
    />
  );
};
