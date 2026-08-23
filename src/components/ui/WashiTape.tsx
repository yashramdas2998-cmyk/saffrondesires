import React from "react";

interface WashiTapeProps {
  rotation?: number;
  color?: "yellow" | "blue" | "pink" | "cream";
  className?: string;
}

export const WashiTape: React.FC<WashiTapeProps> = ({
  rotation = -12,
  color = "yellow",
  className = "",
}) => {
  const colors = {
    yellow: "bg-[#FFF07C]/85 border-[#E6D865]/70 shadow-sm",
    blue: "bg-[#93C5FD]/85 border-[#60A5FA]/70 shadow-sm",
    pink: "bg-[#F472B6]/85 border-[#EC4899]/70 shadow-sm",
    cream: "bg-[#E5E0D4]/85 border-[#D1CAB8]/70 shadow-sm",
  };

  return (
    <div
      className={["w-12 h-4 backdrop-blur-[1px] border-t border-b pointer-events-none select-none z-20", colors[color], className].filter(Boolean).join(" ")}
      style={{
        transform: "rotate(" + rotation + "deg)",
        clipPath: "polygon(0 0, 96% 0, 100% 100%, 4% 100%)",
      }}
    />
  );
};
