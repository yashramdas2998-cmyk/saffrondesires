import React from "react";

export interface StatMetricProps {
  label: string;
  value: string | number;
  isLive?: boolean;
  subtext?: string;
  className?: string;
  variant?: "card" | "inline";
  icon?: React.ReactNode;
  trend?: string;
  trendPositive?: boolean;
}

export const StatMetric: React.FC<StatMetricProps> = ({
  label,
  value,
  isLive = false,
  subtext,
  className = "",
  variant = "inline",
  icon,
  trend,
  trendPositive = true,
}) => {
  if (variant === "card") {
    return (
      <div
        className={`flex flex-col justify-between p-4 sm:p-5 rounded-[22px] bg-[#1C1C1E] ring-1 ring-white/[0.08] min-w-[160px] sm:min-w-[180px] snap-start select-none transition-all active:scale-[0.98] ${className}`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 truncate">
            <span className="text-[12px] font-medium text-[#8E8E93] tracking-tight truncate">
              {label}
            </span>
            {isLive && (
              <span className="w-2 h-2 rounded-full bg-[#0A84FF] animate-pulse shadow-[0_0_8px_rgba(10,132,255,0.8)]" />
            )}
          </div>
          {icon && (
            <div className="w-6 h-6 rounded-full bg-white/[0.06] flex items-center justify-center text-[#0A84FF]">
              {icon}
            </div>
          )}
        </div>

        <div className="text-[26px] sm:text-[30px] font-bold text-white mt-3 font-mono tracking-tight leading-none">
          {value}
        </div>

        {(subtext || trend) && (
          <div className="flex items-center justify-between text-[11px] text-[#8E8E93] font-medium mt-3 pt-2.5 border-t border-white/[0.06]">
            {subtext && <span className="truncate">{subtext}</span>}
            {trend && (
              <span
                className={`font-semibold ml-auto ${
                  trendPositive ? "text-[#30D158]" : "text-[#FF453A]"
                }`}
              >
                {trend}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`flex flex-col select-none ${className}`}>
      <div className="flex items-center gap-1.5 text-[12px] text-[#8E8E93] font-medium">
        <span>{label}</span>
        {isLive && (
          <span className="w-1.5 h-1.5 rounded-full bg-[#30D158] animate-pulse" />
        )}
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-white mt-1 font-mono tracking-tight">
        {value}
      </div>
      {subtext && (
        <div className="text-[11px] text-[#8E8E93] font-mono mt-0.5">{subtext}</div>
      )}
    </div>
  );
};
