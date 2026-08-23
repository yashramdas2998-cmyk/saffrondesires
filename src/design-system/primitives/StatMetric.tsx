import React from "react";

export interface StatMetricProps {
  label: string;
  value: string | number;
  isLive?: boolean;
  subtext?: string;
  className?: string;
}

export const StatMetric: React.FC<StatMetricProps> = ({
  label,
  value,
  isLive = false,
  subtext,
  className = "",
}) => {
  return (
    <div className={`flex flex-col select-none ${className}`}>
      <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium">
        <span>{label}</span>
        {isLive && <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-pulse" />}
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-white mt-1 font-mono tracking-tight">
        {value}
      </div>
      {subtext && <div className="text-[11px] text-zinc-500 font-mono mt-0.5">{subtext}</div>}
    </div>
  );
};
