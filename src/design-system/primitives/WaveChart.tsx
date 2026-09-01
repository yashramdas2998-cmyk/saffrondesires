import React, { useState, useRef, useCallback } from "react";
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
  primaryColor = "#0A84FF",
  height = 240,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  if (!data || data.length === 0) {
    return (
      <div className="h-56 sm:h-64 flex flex-col items-center justify-center text-[#8E8E93] font-mono text-xs border border-dashed border-white/[0.1] rounded-2xl bg-[#1C1C1E]">
        <Activity size={24} className="mb-2 opacity-40 text-[#0A84FF]" />
        <span>Collecting telemetry curves from GA4...</span>
      </div>
    );
  }

  // Ensure data has at least 2 points to draw a span across the x-axis
  let chartData = [...data];
  if (chartData.length === 1) {
    const single = chartData[0];
    const prevDate = new Date(single.date || Date.now());
    prevDate.setDate(prevDate.getDate() - 1);
    chartData = [
      { date: prevDate.toISOString().split("T")[0], primaryValue: 0, secondaryValue: 0 },
      single,
    ];
  }

  const maxPrimary = Math.max(...chartData.map((d) => d.primaryValue || 0), 0);
  const maxSecondary = Math.max(...chartData.map((d) => d.secondaryValue || 0), 0);
  const maxPeak = Math.max(maxPrimary, maxSecondary, 5);

  const width = 900;
  const paddingX = 16;
  const paddingY = 24;

  const pointsPrimary = chartData.map((d, idx) => {
    const x = paddingX + (idx / Math.max(chartData.length - 1, 1)) * (width - 2 * paddingX);
    const y = height - paddingY - ((d.primaryValue || 0) / maxPeak) * (height - 2 * paddingY);
    return { x, y, val: d.primaryValue || 0, date: d.date };
  });

  const pointsSecondary = chartData.map((d, idx) => {
    const val = d.secondaryValue || 0;
    const x = paddingX + (idx / Math.max(chartData.length - 1, 1)) * (width - 2 * paddingX);
    const y = height - paddingY - (val / maxPeak) * (height - 2 * paddingY);
    return { x, y, val, date: d.date };
  });

  const createSmoothPath = (pts: Array<{ x: number; y: number }>) => {
    if (pts.length === 0) return "";
    if (pts.length === 1) return `M ${pts[0].x},${pts[0].y} L ${width - paddingX},${pts[0].y}`;
    if (pts.length === 2) return `M ${pts[0].x},${pts[0].y} L ${pts[1].x},${pts[1].y}`;

    return pts.reduce((acc, curr, idx, arr) => {
      if (idx === 0) return `M ${curr.x},${curr.y}`;
      const prev = arr[idx - 1];
      const cx1 = prev.x + (curr.x - prev.x) / 3;
      const cy1 = prev.y;
      const cx2 = curr.x - (curr.x - prev.x) / 3;
      const cy2 = curr.y;
      return `${acc} C ${cx1},${cy1} ${cx2},${cy2} ${curr.x},${curr.y}`;
    }, "");
  };

  const pathPrimary = createSmoothPath(pointsPrimary);
  const pathSecondary = createSmoothPath(pointsSecondary);

  const firstPrimary = pointsPrimary[0] || { x: paddingX, y: height - paddingY };
  const lastPrimary = pointsPrimary[pointsPrimary.length - 1] || { x: width - paddingX, y: height - paddingY };
  const areaPrimary = `${pathPrimary} L ${lastPrimary.x},${height - paddingY} L ${firstPrimary.x},${height - paddingY} Z`;

  // Handle Scrubbing (Mouse & Touch)
  const handlePointer = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const relativeX = clientX - rect.left;
      const normalizedRatio = Math.max(0, Math.min(1, relativeX / rect.width));
      const targetIndex = Math.round(normalizedRatio * (chartData.length - 1));
      setActiveIndex(targetIndex);
    },
    [chartData.length]
  );

  const onMouseMove = (e: React.MouseEvent) => handlePointer(e.clientX);
  const onTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handlePointer(e.touches[0].clientX);
    }
  };
  const onMouseLeave = () => setActiveIndex(null);
  const onTouchEnd = () => setActiveIndex(null);

  const activePoint = activeIndex !== null ? chartData[activeIndex] : null;
  const activePointCoord = activeIndex !== null ? pointsPrimary[activeIndex] : null;
  const activeSecondaryCoord = activeIndex !== null ? pointsSecondary[activeIndex] : null;

  const firstDate = chartData[0]?.date
    ? new Date(chartData[0].date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "Start";
  const midIndex = Math.floor(chartData.length / 2);
  const midDate = chartData[midIndex]?.date
    ? new Date(chartData[midIndex].date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "";
  const lastDate = chartData[chartData.length - 1]?.date
    ? new Date(chartData[chartData.length - 1].date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "Today";

  const formattedActiveDate = activePoint?.date
    ? new Date(activePoint.date).toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <div className="relative w-full flex flex-col justify-between select-none">
      {/* Peak Indicator & Active Scrubbing HUD */}
      <div className="flex items-center justify-between text-xs font-mono text-[#8E8E93] font-medium pb-2 min-h-[28px]">
        <div className="flex items-center gap-2">
          <span>Peak: <strong className="text-white">{maxPeak}</strong></span>
        </div>

        {activePoint ? (
          <div className="flex items-center gap-2 px-3 py-1 bg-[#2C2C2E] ring-1 ring-white/[0.12] rounded-full text-white text-xs font-mono shadow-xl animate-in fade-in zoom-in-95 duration-100">
            <span className="text-[#8E8E93]">{formattedActiveDate}</span>
            <span>·</span>
            <span className="text-[#0A84FF] font-bold">
              {activePoint.primaryValue} {primaryLabel.toLowerCase()}
            </span>
            {activePoint.secondaryValue !== undefined && (
              <>
                <span>·</span>
                <span className="text-zinc-300">
                  {activePoint.secondaryValue} {secondaryLabel.toLowerCase()}
                </span>
              </>
            )}
          </div>
        ) : (
          <span className="text-[11px] text-[#8E8E93] hidden sm:inline">
            Drag or touch to scrub timeline
          </span>
        )}
      </div>

      {/* SVG Canvas Container */}
      <div
        ref={containerRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onTouchStart={onTouchMove}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className="relative w-full h-[190px] sm:h-[240px] overflow-visible cursor-crosshair touch-none my-1"
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="yrdsPrimaryGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={primaryColor} stopOpacity="0.38" />
              <stop offset="60%" stopColor={primaryColor} stopOpacity="0.08" />
              <stop offset="100%" stopColor={primaryColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Subtle Horizontal Grid Guides */}
          <line
            x1={paddingX}
            y1={paddingY}
            x2={width - paddingX}
            y2={paddingY}
            stroke="#FFFFFF"
            strokeOpacity="0.05"
            strokeDasharray="4 4"
          />
          <line
            x1={paddingX}
            y1={height / 2}
            x2={width - paddingX}
            y2={height / 2}
            stroke="#FFFFFF"
            strokeOpacity="0.05"
            strokeDasharray="4 4"
          />
          <line
            x1={paddingX}
            y1={height - paddingY}
            x2={width - paddingX}
            y2={height - paddingY}
            stroke="#FFFFFF"
            strokeOpacity="0.1"
          />

          {/* Area Fill */}
          <path d={areaPrimary} fill="url(#yrdsPrimaryGradient)" />

          {/* Secondary Line (Unique Visitors) */}
          <path
            d={pathSecondary}
            fill="none"
            stroke="#8E8E93"
            strokeWidth="1.75"
            strokeDasharray="3 3"
            strokeLinecap="round"
            opacity="0.6"
          />

          {/* Primary Line (Pageviews) */}
          <path
            d={pathPrimary}
            fill="none"
            stroke={primaryColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Persistent Peak / Latest Node Highlight */}
          {pointsPrimary.length > 0 && (
            <circle
              cx={pointsPrimary[pointsPrimary.length - 1].x}
              cy={pointsPrimary[pointsPrimary.length - 1].y}
              r="4"
              fill={primaryColor}
              stroke="#FFFFFF"
              strokeWidth="1.5"
              className="filter drop-shadow-[0_0_8px_rgba(10,132,255,0.9)]"
            />
          )}

          {/* Interactive Scrubbing Cursor Line & Dots */}
          {activePointCoord && (
            <g className="transition-all duration-75">
              <line
                x1={activePointCoord.x}
                y1={paddingY}
                x2={activePointCoord.x}
                y2={height - paddingY}
                stroke="#0A84FF"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                opacity="0.9"
              />
              {activeSecondaryCoord && (
                <circle
                  cx={activeSecondaryCoord.x}
                  cy={activeSecondaryCoord.y}
                  r="4"
                  fill="#8E8E93"
                  stroke="#1C1C1E"
                  strokeWidth="2"
                />
              )}
              <circle
                cx={activePointCoord.x}
                cy={activePointCoord.y}
                r="5.5"
                fill={primaryColor}
                stroke="#FFFFFF"
                strokeWidth="2"
                className="filter drop-shadow-[0_0_10px_rgba(10,132,255,1)]"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Axis Labels & Legend */}
      <div className="flex justify-between items-center text-xs font-mono text-[#8E8E93] pt-2 border-t border-white/[0.06]">
        <span>{firstDate}</span>
        {midDate && <span className="hidden sm:inline opacity-70">{midDate}</span>}
        <div className="flex items-center gap-3 sm:gap-4 text-[11px] font-mono">
          <span className="flex items-center gap-1.5 text-white font-medium">
            <span className="w-2.5 h-1 bg-[#0A84FF] rounded-full inline-block" /> {primaryLabel}
          </span>
          <span className="flex items-center gap-1.5 text-[#8E8E93]">
            <span className="w-2.5 h-1 bg-[#8E8E93] rounded-full inline-block" /> {secondaryLabel}
          </span>
        </div>
        <span>{lastDate}</span>
      </div>
    </div>
  );
};
