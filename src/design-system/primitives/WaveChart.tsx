import React from "react";
import { Activity } from "lucide-react";

export interface WaveChartPoint {
  date: string;
  primaryValue: number;
  secondaryValue?: number;
}

export interface WaveChartProps {
  data: WaveChartPoint[];
  primaryLabel?: string;
  secondaryLabel?: string;
  primaryColor?: string;
  height?: number;
}

export const WaveChart: React.FC<WaveChartProps> = ({
  data,
  primaryLabel = "Pageviews",
  secondaryLabel = "Unique Visitors",
  primaryColor = "#2563EB",
  height = 240,
}) => {
  if (data.length === 0) {
    return (
      <div className="h-64 flex flex-col items-center justify-center text-zinc-500 font-mono text-xs border border-dashed border-[#27272A] rounded-2xl bg-[#09090B]">
        <Activity size={24} className="mb-2 opacity-40 text-[#2563EB]" />
        <span>Collecting telemetry curves from GA4...</span>
      </div>
    );
  }

  const maxPrimary = Math.max(...data.map((d) => d.primaryValue), 1);
  const maxSecondary = Math.max(...data.map((d) => d.secondaryValue || 0), 1);
  const maxPeak = Math.max(maxPrimary, maxSecondary, 10);

  const width = 900;
  const paddingX = 12;
  const paddingY = 20;

  const pointsPrimary = data.map((d, idx) => {
    const x = paddingX + (idx / (data.length - 1 || 1)) * (width - 2 * paddingX);
    const y = height - paddingY - (d.primaryValue / maxPeak) * (height - 2 * paddingY);
    return { x, y, val: d.primaryValue, date: d.date };
  });

  const pointsSecondary = data.map((d, idx) => {
    const val = d.secondaryValue || 0;
    const x = paddingX + (idx / (data.length - 1 || 1)) * (width - 2 * paddingX);
    const y = height - paddingY - (val / maxPeak) * (height - 2 * paddingY);
    return { x, y, val, date: d.date };
  });

  const createPath = (pts: Array<{ x: number; y: number }>) => {
    return pts.reduce((acc, curr, idx, arr) => {
      if (idx === 0) return `M ${curr.x},${curr.y}`;
      const prev = arr[idx - 1];
      const cx = (prev.x + curr.x) / 2;
      return `${acc} C ${cx},${prev.y} ${cx},${curr.y} ${curr.x},${curr.y}`;
    }, "");
  };

  const pathPrimary = createPath(pointsPrimary);
  const areaPrimary = `${pathPrimary} L ${pointsPrimary[pointsPrimary.length - 1].x},${height - paddingY} L ${pointsPrimary[0].x},${height - paddingY} Z`;
  const pathSecondary = createPath(pointsSecondary);

  const firstDate = data[0]?.date
    ? new Date(data[0].date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "Start";
  const lastDate = data[data.length - 1]?.date
    ? new Date(data[data.length - 1].date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "Today";

  return (
    <div className="relative w-full h-[280px] flex flex-col justify-between select-none">
      {/* Peak Indicator */}
      <div className="absolute top-0 left-0 text-xs font-mono text-zinc-500 font-medium z-10">
        {maxPeak}
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full flex-1 overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="yrdsPrimaryGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={primaryColor} stopOpacity="0.32" />
              <stop offset="100%" stopColor={primaryColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Area Fill */}
          <path d={areaPrimary} fill="url(#yrdsPrimaryGradient)" />

          {/* Secondary Line */}
          <path
            d={pathSecondary}
            fill="none"
            stroke="#71717A"
            strokeWidth="1.5"
            strokeDasharray="3 3"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Primary Line */}
          <path
            d={pathPrimary}
            fill="none"
            stroke={primaryColor}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Axis Labels */}
      <div className="flex justify-between items-center text-xs font-mono text-zinc-500 pt-2">
        <span>{firstDate}</span>
        <div className="flex items-center gap-4 text-[11px] font-mono">
          <span className="flex items-center gap-1.5 text-white">
            <span className="w-2 h-0.5 bg-[#2563EB] rounded-full inline-block" /> {primaryLabel}
          </span>
          <span className="flex items-center gap-1.5 text-zinc-400">
            <span className="w-2 h-0.5 bg-[#71717A] rounded-full inline-block" /> {secondaryLabel}
          </span>
        </div>
        <span>{lastDate}</span>
      </div>
    </div>
  );
};
