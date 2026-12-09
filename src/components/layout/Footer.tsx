import React from "react";
import { ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-slate-100 bg-white py-12 select-none">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-100 items-baseline">
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0F172A]">
              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
              <span>YASH RAMDAS // SENIOR PRODUCT DESIGNER</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm font-sans">
              Enterprise Admin &amp; SaaS Experiences · AI-Native / Copilot Design · Claude AI &amp; Figma MCP Workflows.
            </p>
          </div>

          <div className="md:col-span-4 font-mono text-[11px] text-slate-500 space-y-1">
            <div>[STATUS: AVAILABLE IMMEDIATELY · REMOTE]</div>
            <div>[EMAIL: Yash.ramdas2998@gmail.com]</div>
            <div>[PHONE: +91 72250 82998]</div>
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-[4px] shadow-sm font-mono text-xs font-semibold text-[#0F172A] hover:border-slate-400 hover:text-[#0F172A] transition-all"
              data-cursor="link"
            >
              <span>BACK TO TOP</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-slate-400 gap-4">
          <div>
            © {new Date().getFullYear()} YASH RAMDAS · yashramdas.website · HYDERABAD, INDIA
          </div>
          <div className="flex items-center gap-4">
            <span>FIGMA MCP × CLAUDE AI × LIVING CANVAS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
