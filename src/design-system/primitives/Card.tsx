import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "subtle" | "ghost";
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = "default",
  className = "",
  ...props
}) => {
  const variantClasses = {
    default: "bg-black border border-[#27272A] rounded-2xl p-5 sm:p-6",
    subtle: "bg-[#18181B] border border-[#27272A] rounded-xl p-4",
    ghost: "bg-transparent border border-[#27272A] rounded-xl p-4",
  };

  return (
    <div className={`${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};
