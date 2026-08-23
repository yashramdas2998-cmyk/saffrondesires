import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import { experiences } from "../data/experiences";
import { HandDrawnUnderline, HandDrawnScribbleKnot } from "../components/ui/HandDoodles";
import { ChevronDown, Sparkles, CheckCircle2, FileDown, ArrowUpRight } from "lucide-react";
import { CanvasElement } from "../components/canvas/InteractiveCanvasProvider";

export const ExperienceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  // Track scroll progress strictly within the experience container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.6,
    restDelta: 0.001,
  });

  const toggleExp = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id="experience"
      ref={containerRef}
      className="pt-6 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto select-none overflow-visible"
    >
      {/* Hand-sketched Curved Dividing Section Line */}
      <div className="w-full mb-6 flex justify-center">
        <svg className="w-full max-w-4xl h-6 text-slate-300" viewBox="0 0 800 24" fill="none">
          <path d="M0 12C250 2 550 22 800 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4 }}
        className="mb-10 border-b border-slate-100 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-3"
      >
        <div>
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
            <span className="px-3 py-0.5 bg-white border border-slate-200 text-[#2563EB] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
              <Sparkles size={12} className="text-[#2563EB]" />
              <span>EXPERIENCE // 4+ YEARS</span>
            </span>
          </div>
          <h2 className="text-knockout font-handwriting font-bold text-4xl sm:text-5xl text-[#0F172A] tracking-normal relative inline-block">
            where i&apos;ve built &amp; scaled 💼
            <HandDrawnUnderline color="#2563EB" className="absolute -bottom-2 left-0 w-44 opacity-80" />
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/resume.pdf"
            download="Yash_Ramdas_Product_Designer_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
            className="px-4 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 hover:text-[#2563EB] hover:border-slate-300 text-xs font-mono font-bold flex items-center gap-1.5 shadow-2xs hover:shadow-xs transition-all cursor-pointer whitespace-nowrap active:scale-95 group"
          >
            <FileDown size={14} className="text-[#2563EB] group-hover:translate-y-0.5 transition-transform" />
            <span>Download My Resume</span>
          </a>
        </div>
      </motion.div>

      {/* ─────────────────────────────────────────────────────────────
          UNBOXED SEAMLESS CONNECTED TIMELINE WITH HAND-DRAWN PENCIL SCRIBBLE SPINE
          ───────────────────────────────────────────────────────────── */}
      <div className="relative pl-7 sm:pl-9 space-y-6 sm:space-y-8">
        {/* Hand-Drawn Wobbly Pencil Scribble Timeline Track & Scroll Animator */}
        <div className="absolute left-3.5 sm:left-4.5 top-3 bottom-4 -translate-x-1/2 w-6 pointer-events-none z-0 overflow-visible">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 24 1200"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* 1. Base Slate Pencil Scribble Track */}
            <path
              d="M 12,0 C 19,25 5,50 12,75 C 20,100 4,125 12,150 C 18,175 6,200 12,225 C 20,250 4,275 12,300 C 19,325 5,350 12,375 C 20,400 4,425 12,450 C 18,475 6,500 12,525 C 20,550 4,575 12,600 C 19,625 5,650 12,675 C 20,700 4,725 12,750 C 18,775 6,800 12,825 C 20,850 4,875 12,900 C 19,925 5,950 12,975 C 20,1000 4,1025 12,1050 C 18,1075 6,1100 12,1125 C 20,1150 5,1175 12,1200"
              stroke="#CBD5E1"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="4 3"
            />

            {/* 2. Secondary Hand-Drawn Graphite Jitter Layer */}
            <path
              d="M 12,0 C 6,30 18,60 12,90 C 5,120 19,150 12,180 C 7,210 17,240 12,270 C 5,300 19,330 12,360 C 6,390 18,420 12,450 C 5,480 19,510 12,540 C 7,570 17,600 12,630 C 5,660 19,690 12,720 C 6,750 18,780 12,810 C 5,840 19,870 12,900 C 7,930 17,960 12,990 C 5,1020 19,1050 12,1080 C 6,1110 18,1140 12,1170 C 7,1185 16,1195 12,1200"
              stroke="#94A3B8"
              strokeWidth="1.2"
              strokeOpacity="0.45"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* 3. Dynamic Scroll-Driven Hand-Drawn Blue Scribble Stroke */}
            <motion.path
              d="M 12,0 C 19,25 5,50 12,75 C 20,100 4,125 12,150 C 18,175 6,200 12,225 C 20,250 4,275 12,300 C 19,325 5,350 12,375 C 20,400 4,425 12,450 C 18,475 6,500 12,525 C 20,550 4,575 12,600 C 19,625 5,650 12,675 C 20,700 4,725 12,750 C 18,775 6,800 12,825 C 20,850 4,875 12,900 C 19,925 5,950 12,975 C 20,1000 4,1025 12,1050 C 18,1075 6,1100 12,1125 C 20,1150 5,1175 12,1200"
              stroke="#2563EB"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
        </div>

        {experiences.map((exp, idx) => (
          <MilestoneRow
            key={exp.id}
            exp={exp}
            idx={idx}
            isOpen={expandedIds.has(exp.id)}
            onToggle={() => toggleExp(exp.id)}
          />
        ))}
      </div>
    </section>
  );
};

const MilestoneRow: React.FC<{
  exp: (typeof experiences)[0];
  idx: number;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ exp, idx, isOpen, onToggle }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  // Parallax subtle vertical offset linked to viewport entry
  const { scrollYProgress: rowScroll } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const rowY = useTransform(rowScroll, [0, 1], [10, -10]);

  // Curate top 2 most impactful metric chips to keep row super clean & uncluttered
  const primaryChips = exp.metricChips?.slice(0, 2) || [];

  return (
    <CanvasElement id={`exp-${exp.id}`}>
      <div ref={rowRef} className="relative z-10 group">
        {/* ─── Timeline Spine Milestone Node ─── */}
        <div className="absolute -left-7 sm:-left-9 top-1.5 w-7 sm:w-9 flex items-center justify-center z-20 pointer-events-none">
          {exp.current ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="relative flex items-center justify-center"
            >
              {/* Hand-Drawn Brainstorm Scribble Knot radiating around the top active node */}
              <motion.div
                animate={{ rotate: [0, 4, -3, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 w-15 h-15 pointer-events-none opacity-90 z-10"
              >
                <HandDrawnScribbleKnot color="#2563EB" className="w-full h-full" strokeWidth={2.4} />
              </motion.div>

              <span className="w-5 h-5 rounded-full bg-emerald-400/40 animate-ping absolute" />
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-md ring-2 ring-emerald-300/90 relative z-20" />
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, type: "spring", stiffness: 350, damping: 25 }}
              whileHover={{ scale: 1.3 }}
              className="w-3 h-3 rounded-full bg-slate-900 border-2 border-white shadow-xs ring-2 ring-slate-200 group-hover:ring-[#2563EB]/40 group-hover:bg-[#2563EB] transition-all"
            />
          )}
        </div>

        {/* ─── Open Milestone Content (Clean Minimal Editorial Hierarchy) ─── */}
        <motion.div
          style={{ y: rowY }}
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.25, 1, 0.5, 1] }}
          className="space-y-2 pb-6 border-b border-slate-100 last:border-b-0"
        >
          {/* Header Row: Company, Role & Quick Expand */}
          <div
            className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 cursor-pointer select-none group/title"
            onClick={onToggle}
          >
            <div className="flex flex-wrap items-center gap-2">
              {/* Company Name */}
              <h3 className="font-sans font-bold text-xl sm:text-2xl text-[#0F172A] tracking-tight group-hover/title:text-[#2563EB] transition-colors">
                {exp.company}
              </h3>

              {/* Role Pill */}
              <span className="px-2.5 py-0.5 bg-white text-slate-800 rounded-full font-sans text-xs font-semibold border border-slate-200 shadow-2xs">
                {exp.role}
              </span>

              {/* Year/Period Tag */}
              <span className="font-mono text-xs text-slate-400 font-medium">
                · {exp.period}
              </span>

              {/* Active Hiring CTA */}
              {exp.id === "seeking-opportunities" && (
                <a
                  href="#contact"
                  onClick={(e) => e.stopPropagation()}
                  data-cursor="link"
                  className="px-3 py-0.5 rounded-full bg-[#0F172A] hover:bg-[#2563EB] text-white font-mono text-[11px] font-bold inline-flex items-center gap-1 transition-all shadow-2xs hover:scale-105 active:scale-95 ml-auto sm:ml-0"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight size={11} />
                </a>
              )}
            </div>

            {/* Right Side: Subtle Expand Chevron */}
            <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-auto">
              <span className="font-mono text-[11px] text-slate-400 font-medium hidden sm:inline">
                {isOpen ? "Less" : "Details"}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="w-5 h-5 rounded-full bg-white border border-slate-200 group-hover/title:border-slate-300 flex items-center justify-center transition-colors shadow-2xs"
              >
                <ChevronDown size={13} className="text-slate-500" />
              </motion.div>
            </div>
          </div>

          {/* ─── Concise 1-Line Overview Description ─── */}
          <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            {exp.description}
          </p>

          {/* ─── Curated High-Signal Metric Pills (Max 2, Clean White Pills) ─── */}
          {primaryChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {primaryChips.map((chip, ci) => (
                <motion.span
                  key={ci}
                  whileHover={{ y: -1, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white border border-slate-200 text-slate-700 shadow-2xs flex items-center gap-1 cursor-default"
                >
                  <span className="font-bold text-slate-900">{chip.value}</span>
                  <span className="text-[10px] text-slate-400">({chip.label})</span>
                </motion.span>
              ))}
            </div>
          )}

          {/* ─── Expanded Clean Highlights & Skill Tags (Zero Clutter) ─── */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-2.5 space-y-3">
                  {/* Key Deliverables Bullet Points */}
                  <div className="space-y-1.5 pl-1">
                    {exp.highlights.slice(0, 3).map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04, duration: 0.2 }}
                        className="flex items-start gap-2 text-xs font-sans text-slate-600 leading-relaxed"
                      >
                        <CheckCircle2 size={13} className="text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Clean Skill Tags */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {exp.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 bg-white border border-slate-200/80 rounded-full text-[10px] font-mono text-slate-600 shadow-2xs cursor-default"
                      >
                        #{s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </CanvasElement>
  );
};
