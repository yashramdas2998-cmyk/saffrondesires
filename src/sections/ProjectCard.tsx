import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Lock, ArrowUpRight } from "lucide-react";
import { Project } from "../types/portfolio";
import { ProjectSlideshow } from "../components/ui/ProjectSlideshow";
import { AnimatedMetricValue } from "../components/ui/AnimatedMetricValue";
import { WashiTape } from "../components/ui/WashiTape";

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
          {/* 1. Quiet Header Metadata */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
            <span className="font-bold tracking-wider text-[#2563EB]">
              {project.number}
            </span>
            <span className="text-slate-300">/</span>
            <span className="font-semibold uppercase tracking-wider text-slate-500">
              {project.client || project.category}
            </span>
            {project.id === "cms-dita" && (
              <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[9.5px] font-semibold text-amber-700">
                2026
              </span>
            )}
            {(project.id === "mobius-canvas" || project.id === "unified-canvas") && (
              <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[9.5px] font-semibold text-slate-500">
                <Lock size={9} />
                <span>NDA</span>
              </span>
            )}
          </div>

          {/* 2. Clear Outcome Headline */}
          <h3 className="flex items-start gap-2 font-sans text-xl font-extrabold leading-snug tracking-tight text-[#0F172A] transition-colors group-hover:text-[#2563EB] sm:text-2xl">
            <span>{project.title}</span>
            <ArrowUpRight
              size={19}
              className="mt-1 shrink-0 text-[#2563EB] opacity-65 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
            />
          </h3>

          {/* 3. Unboxed, Non-Wrapping Numbers Row */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.065 } } }}
            className="flex flex-wrap items-baseline gap-x-7 gap-y-3 border-y border-slate-200/80 py-4"
          >
            {project.metrics.slice(0, 3).map((metric) => (
              <motion.div
                key={`${metric.value}-${metric.label}`}
                variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0"
              >
                <div className="whitespace-nowrap font-sans text-xl font-black leading-none tracking-[-0.03em] text-[#0F172A] tabular-nums sm:text-[22px]">
                  <AnimatedMetricValue value={metric.value} />
                </div>
                <div className="mt-1.5 font-sans text-[11px] font-medium text-slate-500">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* 4. Concise 2-Line Summary + Clean Action Link */}
          <p className="line-clamp-2 max-w-[46ch] font-sans text-sm leading-relaxed text-slate-500">
            {project.howISolved || project.solution}
          </p>

          <div className="pt-0.5 font-mono text-[11px] font-semibold text-[#2563EB] group-hover:underline">
            Read case study →
          </div>
        </motion.div>

        {/* ─────────────────────────────────────────────────────────────
            RIGHT COLUMN: PARALLAX POLAROID ARTIFACT FRAME (WITH 3D TILT)
            ───────────────────────────────────────────────────────────── */}
        <motion.div
          style={{ y: yPolaroid, rotate: rotatePolaroid }}
          className={["lg:col-span-7 relative w-full max-w-[760px] justify-self-center", isEven ? "lg:order-2" : "lg:order-1"].join(" ")}
        >
          {/* Main Polaroid Photo Frame Container */}
          <motion.div
            whileHover={{ scale: 1.018, y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative overflow-visible rounded-xl border border-slate-200/80 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.08)] transition-shadow duration-300 group-hover:shadow-[0_20px_55px_rgba(15,23,42,0.14)]"
          >
            <WashiTape
              color={isEven ? "yellow" : "pink"}
              size="lg"
              rotation={isEven ? -14 : -10}
              className="absolute -left-4 -top-2.5"
            />
            <WashiTape
              color={isEven ? "pink" : "yellow"}
              size="lg"
              rotation={isEven ? 12 : 16}
              className="absolute -right-4 -top-2.5"
            />
            <div className="overflow-hidden rounded-xl">
              {/* Real project screens with restrained, user-controlled motion */}
              <ProjectSlideshow project={project} isHovered={isHovered} onOpen={() => onInspect(project)} />
            </div>

          </motion.div>
        </motion.div>
      </motion.div>
    </article>
  );
};
