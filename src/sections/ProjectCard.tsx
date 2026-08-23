import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, Asterisk, Lock } from "lucide-react";
import { Project } from "../types/portfolio";
import { WashiTape } from "../components/ui/WashiTape";
import { ProjectVisualMockup } from "../components/ui/ProjectVisualMockup";
import { HandDrawnCircle } from "../components/ui/HandDoodles";

interface ProjectCardProps {
  project: Project;
  index: number;
  onInspect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onInspect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const isEven = index % 2 === 0;
  const cardRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
    mass: 0.15,
  });

  // Deep Multi-Plane Parallax transforms during scrolling
  const yPolaroid = useTransform(smoothProgress, [0, 1], [70, -70]);
  const rotatePolaroid = useTransform(
    smoothProgress,
    [0, 1],
    isEven ? [4, -3] : [-4, 3]
  );
  const yText = useTransform(smoothProgress, [0, 1], [-25, 25]);
  const yTape = useTransform(smoothProgress, [0, 1], [-30, 30]);

  // Unique Dynamic Parallax & Floating Rotations for each Scattered Tool Logo
  const yFigma = useTransform(smoothProgress, [0, 1], [-45, 45]);
  const rotateFigma = useTransform(smoothProgress, [0, 1], [-14, 2]);

  const yChatGpt = useTransform(smoothProgress, [0, 1], [35, -45]);
  const rotateChatGpt = useTransform(smoothProgress, [0, 1], [14, -4]);

  const yClaude = useTransform(smoothProgress, [0, 1], [50, -50]);
  const rotateClaude = useTransform(smoothProgress, [0, 1], [-16, 6]);

  const yNotebookLm = useTransform(smoothProgress, [0, 1], [-35, 45]);
  const rotateNotebookLm = useTransform(smoothProgress, [0, 1], [18, -6]);

  const yJira = useTransform(smoothProgress, [0, 1], [45, -45]);
  const rotateJira = useTransform(smoothProgress, [0, 1], [-12, 6]);

  const yCraftBadge = useTransform(smoothProgress, [0, 1], [40, -40]);
  const rotateCraftBadge = useTransform(smoothProgress, [0, 1], [-10, 8]);

  // Interactive 3D tilt on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -10, y: x * 10 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  // Domain-specific washi tape colors
  const tapeColors: ("pink" | "yellow" | "blue" | "cream")[] = ["blue", "pink", "yellow", "cream"];
  const tapeColor = tapeColors[index % tapeColors.length];

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="py-8 sm:py-12 select-none border-b border-slate-100 last:border-b-0 overflow-visible"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        {/* ─────────────────────────────────────────────────────────────
            LEFT COLUMN: 100% FOCUS ON REAL PROBLEM SOLVED & OUTCOMES
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          style={{ y: yText }}
          className={["lg:col-span-5 space-y-4", isEven ? "lg:order-1" : "lg:order-2"].join(" ")}
        >
          {/* Step Number + Category / Client Tag */}
          <div className="flex items-center gap-2 font-mono text-xs flex-wrap">
            <span
              className="font-bold tracking-wider text-sm"
              style={{ color: project.accentColor }}
            >
              {project.number}
            </span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
              {project.client} // {project.category}
            </span>
            {project.id === "cms-dita" && (
              <span className="ml-1 px-2.5 py-0.5 bg-[#EA580C] text-white text-[10px] font-mono font-bold rounded-full uppercase tracking-wider shadow-2xs">
                COMING SOON
              </span>
            )}
            {project.id === "unified-canvas" && (
              <span className="ml-1 px-2.5 py-0.5 bg-blue-50 border border-blue-200 text-[#2563EB] text-[10px] font-mono font-bold rounded-full uppercase tracking-wider shadow-2xs inline-flex items-center gap-1">
                <Lock size={10} />
                <span>NDA / PASSWORD</span>
              </span>
            )}
          </div>

          {/* Big Bold Headline: Real Title & Subtitle from yashramdas.site */}
          <div className="space-y-1">
            <h3 className="text-knockout font-sans font-bold text-2xl sm:text-3xl text-[#0F172A] tracking-tight leading-tight">
              {project.title}
            </h3>
            <p className="text-knockout text-xs font-mono text-slate-500">
              {project.subtitle} · {project.role} · {project.timeline}
            </p>
          </div>

          {/* Context & Problem/Solution Micro-Dossier */}
          <div className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed font-sans">
            <p className="text-knockout">
              <strong className="text-slate-900 font-semibold">The Friction &amp; Root Cause: </strong>
              {project.problem}
            </p>
            <p className="text-knockout">
              <strong className="text-slate-900 font-semibold">Product &amp; Systems Resolution: </strong>
              {project.solution}
            </p>
          </div>

          {/* Real Quantified Business Outcome Chips with Hand-drawn Sketch Ring on First Metric */}
          <div className="pt-2 flex flex-wrap items-center gap-2 relative">
            {project.metrics.slice(0, 3).map((metric, i) => (
              <div
                key={i}
                className={[
                  "px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs font-mono flex items-center gap-1.5 shadow-sm relative",
                  i === 0 ? "border-blue-300/80 bg-blue-50/40" : "",
                ].join(" ")}
              >
                {i === 0 && (
                  <HandDrawnCircle color={project.accentColor} className="scale-110 opacity-70" />
                )}
                <span className="font-bold text-[#0F172A]">{metric.value}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 text-[11px]">{metric.label}</span>
              </div>
            ))}
          </div>

          {/* View Full Case Study Link & Hand-sketched Prototype Indicator */}
          <div className="pt-3 flex items-center gap-4">
            <button
              onClick={() => onInspect(project)}
              data-cursor="inspect"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors group"
              style={{ color: project.accentColor }}
            >
              <span>
                {project.id === "cms-dita"
                  ? "Preview Draft & Architecture"
                  : project.id === "unified-canvas"
                  ? "Unlock ML Architecture 🔒"
                  : "Inspect Architecture & Decisions"}
              </span>
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </button>

            <span className="hidden sm:inline font-handwriting text-base text-slate-400">
              {project.id === "cms-dita" ? "(coming soon · click to preview V2 architecture ↗)" : "(click card to inspect user journeys & tokens ↗)"}
            </span>
          </div>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            RIGHT COLUMN: POLAROID FRAME WITH HIGH-DENSITY SYSTEM MOCKUP & SCATTERED TOOL LOGOS
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          style={{ y: yPolaroid, rotate: rotatePolaroid }}
          onMouseMove={handleMouseMove}
          onClick={() => onInspect(project)}
          data-cursor="inspect"
          className={["lg:col-span-7 cursor-pointer perspective-1000", isEven ? "lg:order-2" : "lg:order-1"].join(" ")}
        >
          <motion.div
            animate={{
              rotateX: tilt.x,
              rotateY: tilt.y,
              scale: isHovered ? 1.02 : 1,
            }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative bg-white p-3 sm:p-4 pb-6 rounded-[8px] shadow-polaroid border border-slate-200 transition-shadow duration-300 hover:shadow-2xl"
          >
            {/* Top-Right Domain Washi Tape with Parallax */}
            <motion.div style={{ y: yTape }} className="absolute -top-3 -right-2 sm:-right-4 z-20">
              <WashiTape
                rotation={isEven ? 16 : -14}
                color={tapeColor}
              />
            </motion.div>

            {/* ─── SCATTERED TOOL LOGO STICKERS WITH UNIQUE PARALLAX + ROTATIONAL SWAY ─── */}

            {/* 1. FIGMA (Constant Everywhere - Top Left) */}
            <motion.div
              style={{ y: yFigma, rotate: rotateFigma }}
              title="Designed in Figma"
              className="absolute -top-4 sm:-top-5 left-4 sm:left-8 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1E1E1E] p-3 shadow-lg border border-slate-200/80 flex items-center justify-center hover:scale-110 transition-transform"
            >
              <svg className="w-full h-full drop-shadow-sm" viewBox="0 0 38 57" fill="none">
                <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
              </svg>
            </motion.div>

            {/* 2. CHATGPT (Constant Everywhere - Top Right) */}
            <motion.div
              style={{ y: yChatGpt, rotate: rotateChatGpt }}
              title="Augmented with ChatGPT"
              className="absolute -top-4 sm:-top-5 right-8 sm:right-16 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#10A37F] p-1.5 shadow-lg border border-emerald-600/40 flex items-center justify-center hover:scale-110 transition-transform overflow-hidden"
            >
              <img src="/logos/chatgpt.jpg" alt="ChatGPT" className="w-full h-full object-cover rounded-xl" />
            </motion.div>

            {/* 3. CLAUDE (on FinovaERP and PaisaPop) */}
            {(project.id === "finova" || project.id === "paisapop") && (
              <motion.div
                style={{ y: yClaude, rotate: rotateClaude }}
                title="Reasoned with Claude AI"
                className="absolute -bottom-4 sm:-bottom-5 -left-3 sm:-left-5 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1.5 shadow-lg border border-slate-200/80 flex items-center justify-center hover:scale-110 transition-transform overflow-hidden"
              >
                <img src="/logos/claude.png" alt="Claude AI" className="w-full h-full object-cover rounded-xl" />
              </motion.div>
            )}

            {/* 4. NOTEBOOKLM (on FinovaERP and PaisaPop) */}
            {(project.id === "finova" || project.id === "paisapop") && (
              <motion.div
                style={{ y: yNotebookLm, rotate: rotateNotebookLm }}
                title="Synthesized with NotebookLM"
                className="absolute -bottom-5 sm:-bottom-6 left-12 sm:left-16 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1.5 shadow-lg border border-slate-200/80 flex items-center justify-center hover:scale-110 transition-transform overflow-hidden"
              >
                <img src="/logos/notebooklm.jpg" alt="NotebookLM" className="w-full h-full object-cover rounded-xl" />
              </motion.div>
            )}

            {/* 5. JIRA (on CMS DITA and ML Pipeline) */}
            {(project.id === "cms-dita" || project.id === "mobius-canvas" || project.id === "paisapop-v2") && (
              <motion.div
                style={{ y: yJira, rotate: rotateJira }}
                title="Tracked in Jira"
                className="absolute -bottom-4 sm:-bottom-5 -left-3 sm:-left-5 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1.5 shadow-lg border border-slate-200/80 flex items-center justify-center hover:scale-110 transition-transform overflow-hidden"
              >
                <img src="/logos/jira.png" alt="Jira" className="w-full h-full object-cover rounded-xl" />
              </motion.div>
            )}

            {/* 6. YR Craft Badge (on other projects) */}
            {project.id === "lucio-legal" && (
              <motion.div
                style={{ y: yCraftBadge, rotate: rotateCraftBadge }}
                className="absolute -bottom-4 sm:-bottom-5 -left-3 sm:-left-5 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#0F172A] text-white shadow-lg flex items-center justify-center border border-slate-700 hover:scale-110 transition-transform"
              >
                <span className="font-pixel font-bold text-sm">YR</span>
              </motion.div>
            )}

            {/* Inner Mockup Canvas */}
            <div className="w-full aspect-[16/10] sm:aspect-[16/9] bg-white rounded-[4px] overflow-hidden border border-slate-100 shadow-inner">
              <ProjectVisualMockup type={project.visualType} isHovered={isHovered} />
            </div>

            {/* Handwritten Script Caption at Bottom Center */}
            <div className="mt-3 text-center">
              <span className="font-handwriting text-2xl text-slate-500 lowercase tracking-wide block">
                {project.id.replace("-", " ")}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </article>
  );
};
