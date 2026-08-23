import React from "react";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "neutral" | "live" | "outline";
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "neutral",
  className = "",
  icon,
}) => {
  const variantClasses = {
    primary:
      "bg-[#2563EB]/15 text-[#2563EB] border border-[#2563EB]/30 px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold",
    neutral:
      "bg-[#18181B] text-zinc-300 border border-[#27272A] px-2 py-0.5 rounded-md text-[11px] font-mono",
    live:
      "bg-black text-white border border-[#27272A] px-2.5 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1.5",
    outline:
      "bg-transparent text-zinc-400 border border-[#27272A] px-2 py-0.5 rounded-md text-[11px] font-mono",
  };

  return (
    <span className={`inline-flex items-center gap-1 ${variantClasses[variant]} ${className}`}>
      {variant === "live" && (
        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse shrink-0" />
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
