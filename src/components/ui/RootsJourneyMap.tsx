import React from "react";
import { Navigation } from "lucide-react";
import { WashiTape } from "./WashiTape";

export const RootsJourneyMap: React.FC = () => {
  const waypoints = [
    {
      id: "kerala",
      label: "ROOTS",
      city: "Kerala",
      subtext: "God's Own Country",
      icon: "🌴",
      desc: "Family roots — where the calm aesthetics & patience come from.",
      tapeColor: "pink" as const,
      tapeRotation: -10,
    },
    {
      id: "chhattisgarh",
      label: "RAISED",
      city: "Chhattisgarh",
      subtext: "Steel City & B.E. Telecom",
      icon: "🏔️",
      desc: "Engineering mindset, system logic & product grit.",
      tapeColor: "yellow" as const,
      tapeRotation: 12,
    },
    {
      id: "hyderabad",
      label: "CURRENT BASE",
      city: "Hyderabad",
      subtext: "Cyberabad / Tech Hub",
      icon: "🚀",
      desc: "Designing enterprise AI platforms & high-density SaaS.",
      tapeColor: "blue" as const,
      tapeRotation: -8,
      isCurrent: true,
    },
  ];

  return (
    <div className="relative w-full p-5 sm:p-6 bg-slate-50/60 border border-slate-200/80 rounded-[8px] select-none text-left">
      {/* Mini Header */}
      <div className="flex items-center justify-between gap-2 mb-5 border-b border-slate-200/60 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#0F172A] uppercase tracking-wider">
          <span className="px-2 py-0.5 bg-blue-50 border border-blue-200 text-[#2563EB] rounded font-mono text-[10px]">
            MY ROOTS // यात्रा
          </span>
          <span className="text-slate-400 font-semibold">GEOGRAPHIC STORY</span>
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
          <Navigation size={11} className="text-blue-600 animate-spin" style={{ animationDuration: "12s" }} />
          <span>KERALA ➔ CHHATTISGARH ➔ HYDERABAD</span>
        </div>
      </div>

      {/* 3 Compact Waypoints */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {waypoints.map((wp) => (
          <div
            key={wp.id}
            className="relative p-4 bg-white border border-slate-200/80 rounded-[6px] shadow-xs flex flex-col justify-between space-y-2"
          >
            <WashiTape
              rotation={wp.tapeRotation}
              color={wp.tapeColor}
              className="absolute -top-2.5 right-4 z-10"
            />

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[9px] font-mono font-bold uppercase tracking-wider">
                  {wp.label}
                </span>
                <span className="text-lg">{wp.icon}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <h4 className="font-sans font-bold text-lg text-[#0F172A] tracking-tight">
                  {wp.city}
                </h4>
                {wp.isCurrent && (
                  <span className="flex items-center gap-1 px-1.5 py-0.2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full font-mono text-[8px] font-bold">
                    <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                    BASE
                  </span>
                )}
              </div>

              <span className="font-handwriting text-sm text-slate-500 block">
                {wp.subtext}
              </span>

              <p className="mt-2 text-xs text-slate-600 leading-snug font-sans">
                {wp.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
