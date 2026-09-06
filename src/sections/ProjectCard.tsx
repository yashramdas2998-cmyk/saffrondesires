import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { Lock, ArrowUpRight } from "lucide-react";
import { Project } from "../types/portfolio";
import { WashiTape } from "../components/ui/WashiTape";
import { ProjectVisualMockup } from "../components/ui/ProjectVisualMockup";

interface ProjectCardProps {
  project: Project;
  index: number;
  onInspect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onInspect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isEven = index % 2 === 0;
  const cardRef = useRef<HTMLElement | null>(null);

  // 3D Tilt Physics State
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const cardRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 25 });
  const cardRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 350,
    damping: 30,
    restDelta: 0.001,
  });

  // Multi-Plane Scroll Parallax Transforms
  const yLeft = useTransform(smoothProgress, [0, 1], [30, -30]);
  const yPolaroid = useTransform(smoothProgress, [0, 1], [-40, 40]);
  const rotatePolaroid = useTransform(
    smoothProgress,
    [0, 1],
    isEven ? [3.5, -2.5] : [-3.5, 2.5]
  );
  const yTape = useTransform(smoothProgress, [0, 1], [-20, 20]);

  const ySticky0 = useTransform(smoothProgress, [0, 1], [-16, 16]);
  const ySticky1 = useTransform(smoothProgress, [0, 1], [20, -20]);
  const ySticky2 = useTransform(smoothProgress, [0, 1], [-14, 14]);

  const stickyParallaxes = [ySticky0, ySticky1, ySticky2];

  const tapeColors: ("pink" | "yellow" | "blue" | "cream")[] = ["blue", "pink", "yellow", "cream"];
  const tapeColor = tapeColors[index % tapeColors.length];

  const stickyStyles = [
    { bg: "bg-[#FEF08A]", border: "border-yellow-300/90", text: "text-[#713F12]", val: "text-[#422006]", tape: "blue" as const, rotate: "-rotate-2" },
    { bg: "bg-[#FBCFE8]", border: "border-pink-300/90", text: "text-[#831843]", val: "text-[#701A75]", tape: "yellow" as const, rotate: "rotate-2" },
    { bg: "bg-[#BAE6FD]", border: "border-sky-300/90", text: "text-[#0C4A6E]", val: "text-[#0369A1]", tape: "cream" as const, rotate: "-rotate-1" },
  ];

  const displayProjectName = project.client || project.title;

  return (
    <article
      id={`project-${project.id}`}
      ref={cardRef}
      onClick={() => onInspect(project)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="inspect"
      data-cursor-project={displayProjectName}
      className="py-12 sm:py-16 border-b border-slate-200/60 last:border-b-0 select-none cursor-pointer group relative overflow-visible"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* ─────────────────────────────────────────────────────────────
            LEFT COLUMN: PARALLAX TEXT & TACTILE KPI STICKIES
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          style={{ y: yLeft }}
          className={["lg:col-span-6 space-y-4", isEven ? "lg:order-1" : "lg:order-2"].join(" ")}
        >
          
          {/* 1. Header Meta Line */}
          <div className="flex items-center gap-2 font-mono text-xs flex-wrap">
            <span className="font-bold text-[#2563EB] tracking-wider text-sm">
              {project.number}
            </span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold uppercase tracking-wider text-[11px] text-slate-500">
              {project.client ? `${project.client} // ` : ""}{project.category}
            </span>
            {project.id === "cms-dita" && (
              <span className="text-[10px] font-mono font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/80">
                COMING SOON
              </span>
            )}
            {project.id === "unified-canvas" && (
              <span className="text-[10px] font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/80 inline-flex items-center gap-1">
                <Lock size={10} />
                <span>NDA</span>
              </span>
            )}
          </div>

          {/* 2. Bold Title & Core Principle + Hover Arrow */}
          <div className="space-y-1.5">
            <h3 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#0F172A] tracking-tight leading-tight flex items-center gap-2">
              <span>{project.title}</span>
              <ArrowUpRight
                size={24}
                className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all text-[#0F172A] shrink-0"
              />
            </h3>
            {project.id === "paisapop" ? (
              <p className="font-handwriting font-bold text-xl sm:text-2xl text-slate-600">
                Deal before data.
              </p>
            ) : (
              <p className="font-handwriting text-lg sm:text-xl text-slate-500">
                “{project.subtitle}”
              </p>
            )}
          </div>

          {/* 3. TACTILE PAPER STICKY NOTES WITH INDIVIDUAL PARALLAX */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {project.metrics.slice(0, 3).map((metric, i) => {
              const style = stickyStyles[i % stickyStyles.length];
              const ySticky = stickyParallaxes[i % stickyParallaxes.length];

              return (
                <motion.div
                  key={i}
                  style={{ y: ySticky }}
                  whileHover={{ scale: 1.05, rotateZ: 0, zIndex: 30 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`relative p-3 ${style.bg} border ${style.border} ${style.rotate} rounded-2xl shadow-md space-y-1 transition-transform cursor-pointer`}
                >
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 pointer-events-none">
                    <WashiTape color={style.tape} rotation={i % 2 === 0 ? -12 : 10} className="w-8 h-3" />
                  </div>
                  <div className={`font-mono font-black text-sm sm:text-base ${style.val} tracking-tight`}>
                    {metric.value}
                  </div>
                  <div className={`font-sans text-[11px] font-bold ${style.text} leading-tight`}>
                    {metric.label}
                  </div>
                  {metric.context && (
                    <div className="font-sans text-[10px] text-slate-600 leading-snug pt-0.5 line-clamp-2">
                      {metric.context}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* 4. Skill Tag Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {project.tags.slice(0, 4).map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 bg-slate-100/80 text-slate-600 text-[11px] font-sans font-medium rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>

        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            RIGHT COLUMN: PARALLAX POLAROID ARTIFACT FRAME (WITH 3D TILT)
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          style={{
            y: yPolaroid,
            rotate: rotatePolaroid,
            rotateX: cardRotateX,
            rotateY: cardRotateY,
            perspective: 1000,
          }}
          className={[
            "lg:col-span-6 relative",
            isEven ? "lg:order-2" : "lg:order-1",
          ].join(" ")}
        >
          {/* Top Washi Tape with Independent Parallax */}
          <motion.div style={{ y: yTape }} className="absolute -top-4 -right-2 sm:-right-4 z-30 pointer-events-none">
            <WashiTape rotation={isEven ? 16 : -14} color={tapeColor} />
          </motion.div>

          {/* Main Polaroid Photo Frame Container */}
          <motion.div
            whileHover={{ scale: 1.025, y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="relative bg-white p-3 sm:p-4 pb-6 rounded-xl border border-slate-200/80 shadow-2xs group-hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            {/* Visual Mockup Surface */}
            <div className="relative rounded-lg overflow-hidden bg-slate-950 border border-slate-100 shadow-inner">
              <ProjectVisualMockup type={project.visualType} isHovered={isHovered} />
            </div>

            {/* Handwritten Script Caption at Bottom Center */}
            <div className="mt-3.5 text-center">
              <span className="font-handwriting text-2xl text-slate-500 lowercase tracking-wide block">
                {(project.client || project.id).toLowerCase().replace("-", " ")}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </article>
  );
};
