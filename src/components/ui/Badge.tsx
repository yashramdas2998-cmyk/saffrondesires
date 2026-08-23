import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "canvas" | "accent" | "cadmium" | "dark" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "canvas",
  size = "sm",
  className = "",
}) => {
  const baseStyles = "inline-flex items-center gap-1.5 font-mono uppercase tracking-wider select-none font-semibold transition-colors duration-200";
  
  const sizeStyles = {
    sm: "text-[11px] px-2 py-0.5 rounded-[3px]",
    md: "text-xs px-2.5 py-1 rounded-[4px]",
  };

  const variantStyles = {
    canvas: "bg-[#EAE6DC] text-[#3A3C44] border border-[#D5D0C3]",
    accent: "bg-[#2547FA]/10 text-[#2547FA] border border-[#2547FA]/30",
    cadmium: "bg-[#FF3E00]/10 text-[#FF3E00] border border-[#FF3E00]/30",
    dark: "bg-[#121316] text-[#FAF8F5] border border-[#121316]",
    outline: "bg-transparent text-[#666874] border border-[#121316]/15 hover:border-[#121316]/30",
  };

  return (
    <span className={[baseStyles, sizeStyles[size], variantStyles[variant], className].filter(Boolean).join(" ")}>
      {children}
    </span>
  );
};
