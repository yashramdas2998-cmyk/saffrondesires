import React, { useRef } from "react";
import { Video, Sparkles, Wand2, Asterisk, Layers } from "lucide-react";

interface StepData {
  stepNumber: string;
  stepTotal: string;
  title: string;
  subtitle: string;
  tabColor: string;
  tabFill: string;
  titleColor: string;
  borderColor: string;
  annotation: string;
  tools: string[];
  visualContent: React.ReactNode;
}

export const ProcessSection: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  const steps: StepData[] = [
    // Step 01: Discovery
    {
      stepNumber: "01",
      stepTotal: "04",
      title: "Discovery & Problem Diagnosis",
      subtitle: "Unpacking user workflows, legacy friction, backend data topology, and revenue goals through deep contextual inquiry.",
      tabColor: "#FFF4ED",
      tabFill: "#FFF4ED",
      titleColor: "#EA580C",
      borderColor: "#FED7AA",
      annotation: "Getting to know each other ➔",
      tools: ["Notion", "FigJam", "14 CXO Interviews", "Miro"],
      visualContent: (
        <div className="relative w-72 sm:w-80 h-36 bg-white rounded-2xl shadow-lg border border-slate-200/90 overflow-hidden flex items-center gap-4 p-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-pixel text-base font-bold text-[#0F172A] shrink-0">
            YR
          </div>
          <div className="space-y-1.5 font-mono text-xs text-left">
            <span className="font-bold text-[#0F172A] text-sm block">Analyst Inquiry</span>
            <span className="text-slate-500 text-[11px] block leading-none">14 DevOps &amp; CXO Sessions</span>
            <span className="text-emerald-600 font-bold text-[10px] block">● Live Inquiry Recording</span>
          </div>
          <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow">
            <Video size={14} />
          </div>
        </div>
      ),
    },

    // Step 02: Conceptualization
    {
      stepNumber: "02",
      stepTotal: "04",
      title: "Conceptualization & Architecture",
      subtitle: "Mapping state machines, information hierarchy, and low-code spatial canvas wireframes that unify fragmented backend engines.",
      tabColor: "#F0F8FF",
      tabFill: "#F0F8FF",
      titleColor: "#0284C7",
      borderColor: "#BAE6FD",
      annotation: "➔ multiple concepts for you",
      tools: ["Whimsical", "Figma Wireframes", "State Machines", "BPMN Engine"],
      visualContent: (
        <div className="relative w-80 h-36 flex items-center justify-center gap-5">
          {/* Post-it Note 1 */}
          <div className="w-28 h-28 bg-[#FEF08A] p-3 rounded-lg shadow-md border border-[#FACC15] -rotate-6 flex flex-col justify-between font-mono text-[9px] text-[#713F12]">
            <div className="flex justify-between items-center">
              <span className="font-bold text-[10px]">Topology Map</span>
              <Layers size={12} className="text-amber-700" />
            </div>
            <div className="space-y-1 my-auto">
              <div className="w-full h-1.5 bg-amber-400/80 rounded" />
              <div className="w-3/4 h-1.5 bg-amber-400/80 rounded" />
              <div className="w-1/2 h-1.5 bg-amber-400/80 rounded" />
            </div>
            <span className="text-[8px] text-amber-800 font-semibold">4 Tools ➔ 1 Canvas</span>
          </div>

          {/* Post-it Note 2 */}
          <div className="w-28 h-28 bg-[#FEF08A] p-3 rounded-lg shadow-md border border-[#FACC15] rotate-6 flex flex-col justify-between font-mono text-[9px] text-[#713F12]">
            <div className="flex justify-between items-center">
              <span className="font-bold text-[10px]">RBAC Permissions</span>
              <span className="text-emerald-700 font-bold">✓</span>
            </div>
            <div className="space-y-1 my-auto">
              <div className="w-full h-1.5 bg-amber-400/80 rounded" />
              <div className="w-2/3 h-1.5 bg-amber-400/80 rounded" />
              <div className="w-4/5 h-1.5 bg-amber-400/80 rounded" />
            </div>
            <span className="text-[8px] text-amber-800 font-semibold">Zero-Downtime Migration</span>
          </div>
        </div>
      ),
    },

    // Step 03: Refinement
    {
      stepNumber: "03",
      stepTotal: "04",
      title: "AI-Augmented Refinement",
      subtitle: "Pairing Claude 3.5 Sonnet & Figma MCP to compress concept-to-prototype from 3 days to 4 hours with interactive feedback loops.",
      tabColor: "#FAF5FF",
      tabFill: "#FAF5FF",
      titleColor: "#9333EA",
      borderColor: "#E9D5FF",
      annotation: "➔ until we hit the sweet spot",
      tools: ["Claude 3.5 Sonnet", "Figma MCP", "Cursor IDE", "React Prototype"],
      visualContent: (
        <div className="relative w-80 h-36 flex items-center justify-center gap-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-rose-500 to-red-500 shadow-xl flex flex-col items-center justify-center text-white -rotate-6">
            <div className="font-pixel text-2xl font-bold">YR</div>
            <span className="font-mono text-[9px] mt-1 opacity-90">Design Engine</span>
          </div>
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-700 shadow-xl flex flex-col items-center justify-center text-white rotate-6">
            <Sparkles size={32} />
            <span className="font-mono text-[9px] mt-1 opacity-90">Claude AI MCP</span>
          </div>
        </div>
      ),
    },

    // Step 04: Delivery
    {
      stepNumber: "04",
      stepTotal: "04",
      title: "Delivery & Design Systems",
      subtitle: "Providing a complete scalable design system with synchronized tokens and zero-regression dev handoff across 18 sprints.",
      tabColor: "#FFF4ED",
      tabFill: "#FFF4ED",
      titleColor: "#EA580C",
      borderColor: "#FED7AA",
      annotation: "➔ complete file with all formats",
      tools: ["Figma Variables", "React / TS Tokens", "Storybook", "Linear"],
      visualContent: (
        <div className="relative w-80 h-36 flex items-center justify-center gap-4">
          <div className="w-18 h-18 p-4 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-rose-400 shadow-md flex items-center justify-center text-white">
            <Wand2 size={28} />
          </div>
          <div className="w-18 h-18 p-4 rounded-2xl bg-gradient-to-br from-rose-500 via-orange-500 to-amber-400 shadow-md flex items-center justify-center text-white">
            <span className="font-pixel font-bold text-lg">YR</span>
          </div>
          <div className="w-18 h-18 p-4 rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-500 to-cyan-400 shadow-md flex items-center justify-center text-white">
            <Asterisk size={30} />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      ref={containerRef}
      id="how-i-work"
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto select-none bg-white"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
        <div className="inline-flex items-center gap-2 mb-2 font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
          <span className="px-3 py-0.5 bg-white border border-slate-200 text-[#1E40AF] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
            <Sparkles size={12} className="text-[#2563EB]" />
            <span>THE DESIGN PROCESS // 4-STAGE CANVAS</span>
          </span>
          <span className="text-slate-400">· CONTINUOUS WORKSPACE</span>
        </div>

        <h2 className="font-sans font-extrabold text-4xl sm:text-6xl text-[#0F172A] tracking-tight leading-[1.1]">
          How I Work: The 4-Stage Process
        </h2>
        <p className="font-sans text-base sm:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
          Scroll down as each stage of the design canvas stacks physically over the previous one.
        </p>
      </div>

      {/* CONTINUOUS SCROLL TRACK WITH DIRECT PHYSICAL OVERLAPPING STACK */}
      <div className="relative space-y-0">
        {steps.map((step, index) => (
          <div
            key={index}
            className="relative h-[85vh] sm:h-[90vh] flex items-start justify-center"
            style={{
              zIndex: (index + 1) * 10,
            }}
          >
            {/* STICKY WORKSPACE CANVAS PANEL */}
            <div
              className="sticky top-20 sm:top-24 w-full max-w-4xl h-[68vh] min-h-[520px] max-h-[620px] bg-white rounded-[28px] sm:rounded-[36px] border border-slate-200/90 shadow-[0_24px_60px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col justify-between"
            >
              {/* Upper Canvas Header Area */}
              <div className="p-6 sm:p-10 pb-4 flex flex-col justify-between flex-1">
                {/* Top Row: STEP INDICATOR & HANDWRITTEN EDITORIAL LABEL */}
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-700 font-bold uppercase tracking-wider bg-slate-100/90 px-3 py-1.5 rounded-full">
                    <span>STEP {step.stepNumber} / {step.stepTotal}</span>
                  </div>

                  <div className="font-handwriting text-xl sm:text-2xl text-slate-500 font-medium">
                    {step.annotation}
                  </div>
                </div>

                {/* Center: FLOATING VISUAL ARTIFACTS / CANVAS ASSETS */}
                <div className="w-full py-6 flex items-center justify-center">
                  {step.visualContent}
                </div>
              </div>

              {/* Lower Folder Cut-Out Area */}
              <div className="relative w-full">
                {/* SVG Folder Tab Shape */}
                <svg
                  className="w-full h-12 block"
                  viewBox="0 0 500 48"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    d="M 0,48 L 0,16 Q 0,0 20,0 L 220,0 C 245,0 255,28 280,28 L 480,28 Q 500,28 500,48 L 0,48 Z"
                    fill={step.tabFill}
                  />
                  <path
                    d="M 0,16 Q 0,0 20,0 L 220,0 C 245,0 255,28 280,28 L 480,28 Q 500,28 500,48"
                    stroke={step.borderColor}
                    strokeWidth="1"
                    fill="none"
                  />
                </svg>

                {/* Folder Content Body */}
                <div
                  style={{ backgroundColor: step.tabFill }}
                  className="px-6 sm:px-10 pb-8 pt-2 space-y-3 border-b border-l border-r rounded-b-[28px] sm:rounded-b-[36px]"
                >
                  <h3
                    style={{ color: step.titleColor }}
                    className="font-sans font-extrabold text-2xl sm:text-4xl tracking-tight"
                  >
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {step.subtitle}
                  </p>

                  {/* Tool Badges */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {step.tools.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 bg-white/90 border border-slate-200/70 rounded-md text-xs font-mono text-slate-700 font-semibold shadow-2xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
