import React, { useState } from "react";
import { motion } from "framer-motion";

export const StackSection: React.FC = () => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const tools = [
    {
      id: "figma",
      name: "Figma & Auto Layout",
      role: "Design Systems & Token Architecture",
      badge: "99+",
      badgeColor: "bg-rose-500",
      position: "left-[8%] top-[18%]",
      icon: (
        <svg className="w-9 h-9" viewBox="0 0 38 57" fill="none">
          <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
          <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
          <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
          <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
          <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
        </svg>
      ),
    },
    {
      id: "sprints",
      name: "Linear / Sprints",
      role: "Agile Execution & Issue Tracking",
      badge: "99+ ON",
      badgeColor: "bg-rose-500",
      position: "left-[26%] top-[6%]",
      icon: (
        <div className="w-9 h-9 bg-white border border-slate-200 rounded flex flex-col items-center justify-center font-mono">
          <span className="text-[7px] bg-rose-500 text-white w-full text-center font-bold">AUG</span>
          <span className="text-sm font-extrabold text-[#0F172A]">31</span>
        </div>
      ),
    },
    {
      id: "slack",
      name: "Slack & Huddles",
      role: "Async Cross-Functional Alignment",
      badge: "1M+",
      badgeColor: "bg-rose-500",
      position: "left-[56%] top-[7%]",
      icon: (
        <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none">
          <path d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 1 1 2 2v-5H7v3zm2-8a2 2 0 1 1-2-2v2h2zm0 1a2 2 0 1 1 2-2H9v5h3zm8 2a2 2 0 1 1 2 2h-2v-2zm-1 0a2 2 0 1 1-2-2v5h2v-3zm-2 8a2 2 0 1 1 2 2v-2h-2zm0-1a2 2 0 1 1-2 2h2v-5h-3z" fill="#E01E5A"/>
        </svg>
      ),
    },
    {
      id: "claude",
      name: "Claude AI & MCP",
      role: "AI Co-pilot Prototyping & Code Handoff",
      badge: "⚡ Live",
      badgeColor: "bg-amber-500",
      position: "right-[8%] top-[18%]",
      icon: (
        <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z" fill="#D97706"/>
          <path d="M18 16L19 19L22 20L19 21L18 24L17 21L14 20L17 19L18 16Z" fill="#CC5A36"/>
        </svg>
      ),
    },
    {
      id: "cursor",
      name: "Cursor IDE & Tailwind",
      role: "Full-Stack Design Engineering",
      badge: "420",
      badgeColor: "bg-emerald-500",
      position: "left-[47%] bottom-[8%]",
      icon: (
        <div className="w-8 h-8 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-mono text-sm font-bold shadow-inner">
          &gt;_
        </div>
      ),
    },
  ];

  return (
    <section id="stack" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto select-none bg-white overflow-hidden">
      {/* Interactive Network Node Stage */}
      <div className="relative w-full min-h-[520px] flex items-center justify-center">
        {/* SVG Connector Network */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M 120 120 C 190 70, 240 60, 290 60 M 290 60 C 420 50, 480 65, 590 65 M 590 65 C 700 65, 780 90, 860 120"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Floating Tool Nodes with 60ms Stagger & Focus Tooltips */}
        {tools.map((tool, idx) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            whileHover={{ scale: 1.1, y: -6 }}
            onMouseEnter={() => setActiveTooltip(tool.id)}
            onMouseLeave={() => setActiveTooltip(null)}
            onFocus={() => setActiveTooltip(tool.id)}
            onBlur={() => setActiveTooltip(null)}
            tabIndex={0}
            className={`absolute ${tool.position} z-10 cursor-pointer focus:outline-none`}
          >
            <div className="relative p-3.5 bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center">
              <div className={`absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold text-white shadow-xs ${tool.badgeColor}`}>
                {tool.badge}
              </div>
              {tool.icon}
            </div>

            {/* Contextual Role Tooltip */}
            {activeTooltip === tool.id && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute left-1/2 -translate-x-1/2 top-full mt-2 bg-slate-900 text-white px-3 py-1.5 rounded-lg text-center font-sans text-[11px] whitespace-nowrap shadow-xl z-30 pointer-events-none"
              >
                <div className="font-bold text-white">{tool.name}</div>
                <div className="text-[10px] text-slate-300">{tool.role}</div>
              </motion.div>
            )}
          </motion.div>
        ))}

        {/* Center Headline & Value Pillars */}
        <div className="relative z-20 max-w-2xl mx-auto text-center space-y-6 px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-50 border border-slate-200 rounded-full font-mono text-xs text-slate-600 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
            <span className="font-bold text-[#0F172A]">MY DESIGN &amp; AI STACK</span>
            <span className="text-slate-300">·</span>
            <span>AUTONOMOUS TOOLING</span>
          </div>

          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight leading-[1.15]">
            The modern way we design software is shifting.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-left font-mono text-xs text-slate-600">
            <div className="p-3.5 bg-white border border-slate-200/80 rounded-lg shadow-sm space-y-1">
              <div className="text-xs font-bold text-[#2563EB]">3 Days ➔ 4 Hours</div>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Claude AI + Figma MCP pipelines compress prototyping cycles by 70%.
              </p>
            </div>

            <div className="p-3.5 bg-white border border-slate-200/80 rounded-lg shadow-sm space-y-1">
              <div className="text-xs font-bold text-emerald-600">0 Regressions</div>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Across 18 sprint cycles with synchronized token architecture.
              </p>
            </div>

            <div className="p-3.5 bg-white border border-slate-200/80 rounded-lg shadow-sm space-y-1">
              <div className="text-xs font-bold text-amber-600">INR 100Cr+ Value</div>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Unlocked by unifying fragmented tools into 1 low-code canvas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
