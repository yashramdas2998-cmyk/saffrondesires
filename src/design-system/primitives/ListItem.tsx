import React from "react";

export interface ListItemProps {
  icon?: React.ReactNode;
  title: string;
  count: string | number;
  badge?: string;
  className?: string;
  onClick?: () => void;
}

export const ListItem: React.FC<ListItemProps> = ({
  icon,
  title,
  count,
  badge,
  className = "",
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#18181B] hover:bg-[#202024] border border-[#27272A] transition-colors select-none ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      <div className="flex items-center gap-2.5 text-xs text-zinc-200">
        {icon && <span className="text-zinc-400 shrink-0">{icon}</span>}
        {badge && (
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-bold">
            {badge}
          </span>
        )}
        <span className="truncate max-w-[220px]">{title}</span>
      </div>
      <span className="text-xs font-mono font-medium text-zinc-400">{count}</span>
    </div>
  );
};
