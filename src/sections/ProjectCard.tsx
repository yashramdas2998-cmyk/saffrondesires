import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Lock, ArrowUpRight } from "lucide-react";
import { Project } from "../types/portfolio";
import { ProjectSlideshow } from "../components/ui/ProjectSlideshow";
import { AnimatedMetricValue } from "../components/ui/AnimatedMetricValue";

interface ProjectCardProps {
  project: Project;
  index: number;
  onInspect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onInspect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isEven = index % 2 === 0;
  const cardRef = useRef<HTMLElement | null>(null);

  const handleMouseLeave = () => {
    setIsHovered(false);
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
  const yLeft = useTransform(smoothProgress, [0, 1], [20, -20]);
  const yPolaroid = useTransform(smoothProgress, [0, 1], [56, -56]);
  const rotatePolaroid = useTransform(
    smoothProgress,
    [0, 0.5, 1],
    isEven ? [1.25, 0, -0.75] : [-1.25, 0, 0.75]
  );

  const displayProjectName = project.client || project.title;

  return (
    <article
      id={`project-${project.id}`}
      ref={cardRef}
      onClick={() => onInspect(project)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onKeyDown={(event) => {
        if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onInspect(project);
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`Open ${displayProjectName} case study`}
      data-cursor="inspect"
      data-cursor-action="READ CASE STUDY"
      data-cursor-project={displayProjectName}
      className="group relative flex scroll-mt-24 cursor-pointer select-none items-center overflow-visible border-b border-slate-200/70 py-14 last:border-b-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-8 sm:py-20 lg:min-h-[72vh]"
    >
      <motion.div
        initial={{ opacity: 0, y: 44, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.32 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12"
      >
        {/* ─────────────────────────────────────────────────────────────
            LEFT COLUMN: PARALLAX TEXT & TACTILE KPI STICKIES
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          style={{ y: yLeft }}
          className={["space-y-5 lg:col-span-5", isEven ? "lg:order-1" : "lg:order-2"].join(" ")}
        >
          
          {/* 1. Header Meta Line */}
          <div className="flex items-center gap-2 font-mono text-xs flex-wrap">
            <span className="font-bold text-[#2563EB] tracking-wider text-xs">
              {project.number}
            </span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold uppercase tracking-wider text-[10px] text-slate-500">
              {project.client ? `${project.client} // ` : ""}{project.category}
            </span>
            {project.id === "cms-dita" && (
              <span className="text-[10px] font-mono font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/80">
                COMING SOON
              </span>
            )}
            {(project.id === "mobius-canvas" || project.id === "unified-canvas") && (
              <span className="text-[10px] font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/80 inline-flex items-center gap-1">
                <Lock size={10} />
                <span>NDA</span>
              </span>
            )}
          </div>

          {/* 2. Bold Title & Core Principle + Hover Arrow */}
          <div className="space-y-1.5">
            <h3 className="font-sans font-black text-2xl sm:text-3xl lg:text-4xl text-[#0F172A] group-hover:text-[#2563EB] tracking-tight leading-tight flex items-center gap-2 transition-colors">
              <span>{project.title}</span>
              <ArrowUpRight
                size={24}
                className="opacity-70 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all text-[#2563EB] shrink-0"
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

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.7 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.065 } } }}
            className="grid grid-cols-3 border-y border-slate-200 py-4"
          >
            {project.metrics.slice(0, 3).map((metric, i) => (
              <motion.div
                key={`${metric.value}-${metric.label}`}
                variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`min-w-0 px-3 first:pl-0 last:pr-0 ${i > 0 ? "border-l border-slate-200" : ""}`}
              >
                <div className="font-sans text-base font-black tracking-tight text-slate-950 sm:text-lg"><AnimatedMetricValue value={metric.value} /></div>
                <div className="mt-1 font-sans text-[10px] font-semibold leading-tight text-slate-500 sm:text-[11px]">{metric.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* 4. Skill Tag Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {project.tags.slice(0, 4).map((tag, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.055 }}
                className="px-2.5 py-1 bg-slate-100/80 text-slate-600 text-[11px] font-sans font-medium rounded-lg"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* 5. Direct Action CTA Button */}
          <div className="pt-2">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F172A] group-hover:bg-[#2563EB] text-white text-xs font-mono font-bold rounded-lg shadow-xs group-hover:shadow-md transition-all active:scale-95">
              <span>EXPLORE CASE STUDY</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </div>

        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            RIGHT COLUMN: PARALLAX POLAROID ARTIFACT FRAME (WITH 3D TILT)
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          style={{ y: yPolaroid, rotate: rotatePolaroid }}
          className={["lg:col-span-7 relative", isEven ? "lg:order-2" : "lg:order-1"].join(" ")}
        >
          {/* Main Polaroid Photo Frame Container */}
          <motion.div
            whileHover={{ scale: 1.018, y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative overflow-hidden rounded-xl border border-slate-200/80 bg-[#FCFCFA] p-2.5 pb-5 shadow-[0_12px_40px_rgba(15,23,42,0.08)] transition-shadow duration-300 group-hover:shadow-[0_20px_55px_rgba(15,23,42,0.14)] sm:p-3"
          >
            {/* Real project screens with restrained, user-controlled motion */}
            <ProjectSlideshow project={project} isHovered={isHovered} onOpen={() => onInspect(project)} />

            {/* Handwritten Script Caption at Bottom Center */}
            <div className="mt-3 text-center">
              <span className="block font-handwriting text-xl lowercase tracking-wide text-slate-500">
                {(project.client || project.id).toLowerCase().replace("-", " ")}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </article>
  );
};
