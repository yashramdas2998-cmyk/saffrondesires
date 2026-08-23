import React from "react";
import { motion } from "framer-motion";
import { Zap, Sparkles, Terminal } from "lucide-react";

export const StackSection: React.FC = () => {
  return (
    <section id="stack" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto select-none bg-white overflow-hidden">
      {/* Interactive Network Node Stage */}
      <div className="relative w-full min-h-[520px] flex items-center justify-center">
        {/* 1. PRECISE SVG CONNECTOR NETWORK (Anchored exactly to node centers) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-0"
          viewBox="0 0 1000 500"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Top Arc: Figma -> Sprints -> Slack -> Claude */}
          <path
            d="M 120 120 C 190 70, 240 60, 290 60"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 290 60 C 420 50, 480 65, 590 65"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 590 65 C 700 65, 780 90, 860 120"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Left Vertical Curve: Figma -> Google Drive */}
          <path
            d="M 120 120 C 90 240, 110 330, 170 420"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Bottom Arc: Drive -> Cursor -> Notion */}
          <path
            d="M 170 420 C 290 440, 390 430, 500 430"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M 500 430 C 620 430, 720 440, 830 420"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Right Vertical Curve: Claude -> Notion */}
          <path
            d="M 860 120 C 890 240, 880 330, 830 420"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        {/* 2. FLOATING TOOL NODES (Positioned precisely at the SVG anchor points) */}

        {/* Node 1: Figma (at 12%, 24%) */}
        <motion.div
          animate={{ y: [-4, 4] }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 3.8, ease: "easeInOut" }}
          whileHover={{ scale: 1.1, y: -6 }}
          className="absolute left-[8%] top-[18%] z-10 cursor-pointer"
        >
          <div className="relative p-3.5 bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center">
            <div className="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-rose-500 text-white shadow-xs">
              99+
            </div>
            <svg className="w-9 h-9" viewBox="0 0 38 57" fill="none">
              <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
              <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
              <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
              <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
              <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
            </svg>
          </div>
        </motion.div>

        {/* Node 2: Sprints (at 29%, 12%) */}
        <motion.div
          animate={{ y: [4, -4] }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 4.2, ease: "easeInOut" }}
          whileHover={{ scale: 1.1, y: -6 }}
          className="absolute left-[26%] top-[6%] z-10 cursor-pointer hidden sm:block"
        >
          <div className="relative p-3 bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center">
            <div className="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-rose-500 text-white shadow-xs">
              99+ ON
            </div>
            <div className="w-9 h-9 bg-white border border-slate-200 rounded flex flex-col items-center justify-center font-mono">
              <span className="text-[7px] bg-rose-500 text-white w-full text-center font-bold">AUG</span>
              <span className="text-sm font-extrabold text-[#0F172A]">31</span>
            </div>
          </div>
        </motion.div>

        {/* Node 3: Slack / Linear (at 59%, 13%) */}
        <motion.div
          animate={{ y: [-5, 5] }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 3.5, ease: "easeInOut" }}
          whileHover={{ scale: 1.1, y: -6 }}
          className="absolute left-[56%] top-[7%] z-10 cursor-pointer hidden sm:block"
        >
          <div className="relative p-3 bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center">
            <div className="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-rose-500 text-white shadow-xs">
              1M+
            </div>
            <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none">
              <path d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 1 1 2 2v-5H7v3zm2-8a2 2 0 1 1-2-2v2h2zm0 1a2 2 0 1 1 2-2H9v5h3zm8 2a2 2 0 1 1 2 2h-2v-2zm-1 0a2 2 0 1 1-2-2v5h2v-3zm-2 8a2 2 0 1 1 2 2v-2h-2zm0-1a2 2 0 1 1-2 2h2v-5h-3z" fill="#E01E5A"/>
            </svg>
          </div>
        </motion.div>

        {/* Node 4: Claude 3.5 Sonnet & Figma MCP (at 86%, 24%) */}
        <motion.div
          animate={{ y: [5, -5] }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 4.0, ease: "easeInOut" }}
          whileHover={{ scale: 1.1, y: -6 }}
          className="absolute right-[8%] top-[18%] z-10 cursor-pointer"
        >
          <div className="relative p-3.5 bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center">
            <div className="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-amber-500 text-white shadow-xs">
              ⚡ Live
            </div>
            <svg className="w-9 h-9" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L13.8 8.2L20 10L13.8 11.8L12 18L10.2 11.8L4 10L10.2 8.2L12 2Z" fill="#D97706"/>
              <path d="M18 16L19 19L22 20L19 21L18 24L17 21L14 20L17 19L18 16Z" fill="#CC5A36"/>
            </svg>
          </div>
        </motion.div>

        {/* Node 5: Google Drive (at 17%, 84%) */}
        <motion.div
          animate={{ y: [4, -4] }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 3.6, ease: "easeInOut" }}
          whileHover={{ scale: 1.1, y: -6 }}
          className="absolute left-[13%] bottom-[8%] z-10 cursor-pointer hidden sm:block"
        >
          <div className="relative p-3.5 bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center">
            <div className="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[8px] font-mono font-bold bg-blue-600 text-white shadow-xs">
              Offline
            </div>
            <svg className="w-8 h-8" viewBox="0 0 87.3 78" fill="none">
              <path d="M6.6 66.85l3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8H0c0 1.55.4 3.1 1.2 4.5l5.4 9.35z" fill="#0066DA"/>
              <path d="M43.65 25l13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2H34.4c-1.6 0-3.15.4-4.5 1.2L16.15 25h27.5z" fill="#00AC47"/>
              <path d="M73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.5l5.85 10.15 7.9 13.65z" fill="#EA4335"/>
              <path d="M43.65 25L30 48.75h43.65L87.3 25H43.65z" fill="#FFBA00"/>
              <path d="M30 48.75L16.25 25 2.5 48.75h27.5z" fill="#00832D"/>
              <path d="M73.65 48.75H30L43.65 25l43.65 23.75z" fill="#2684FC"/>
            </svg>
          </div>
        </motion.div>

        {/* Node 6: Cursor IDE (at 50%, 86%) */}
        <motion.div
          animate={{ y: [-5, 5] }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 4.4, ease: "easeInOut" }}
          whileHover={{ scale: 1.1, y: -6 }}
          className="absolute left-[47%] bottom-[8%] z-10 cursor-pointer"
        >
          <div className="relative p-3.5 bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center">
            <div className="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[8px] font-mono font-bold bg-emerald-500 text-white shadow-xs">
              420
            </div>
            <div className="w-8 h-8 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-mono text-sm font-bold shadow-inner">
              &gt;_
            </div>
          </div>
        </motion.div>

        {/* Node 7: Notion (at 83%, 84%) */}
        <motion.div
          animate={{ y: [4, -4] }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 3.9, ease: "easeInOut" }}
          whileHover={{ scale: 1.1, y: -6 }}
          className="absolute right-[13%] bottom-[8%] z-10 cursor-pointer hidden sm:block"
        >
          <div className="relative p-3.5 bg-white rounded-2xl border border-slate-200 shadow-md flex items-center justify-center">
            <div className="absolute -top-2.5 -right-2 px-2 py-0.5 rounded-full text-[8px] font-mono font-bold bg-black text-white shadow-xs">
              100 ▲
            </div>
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center font-serif text-2xl font-bold text-black">
              N
            </div>
          </div>
        </motion.div>

        {/* 3. CENTER HEADLINE & 3 VALUE PILLARS */}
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
