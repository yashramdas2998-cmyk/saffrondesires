import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "icon";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  disabled,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-sans font-medium transition-all select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]";

  const variantClasses = {
    primary:
      "bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-sm border border-transparent focus:ring-2 focus:ring-[#2563EB]/40",
    secondary:
      "bg-[#18181B] hover:bg-[#202024] text-white border border-[#27272A] focus:ring-2 focus:ring-zinc-700",
    ghost:
      "bg-transparent hover:bg-[#18181B] text-zinc-400 hover:text-white border border-transparent",
    icon:
      "bg-[#18181B] hover:bg-[#202024] text-zinc-400 hover:text-white border border-[#27272A] p-1.5 rounded-lg",
  };

  const sizeClasses = {
    sm: "px-2.5 py-1 text-xs rounded-lg gap-1.5",
    md: "px-3.5 py-1.5 text-xs rounded-lg gap-1.5",
    lg: "px-4 py-2.5 text-sm rounded-xl gap-2",
  };

  const resolvedSize = variant === "icon" ? "" : sizeClasses[size];

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${resolvedSize} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </button>
  );
};
