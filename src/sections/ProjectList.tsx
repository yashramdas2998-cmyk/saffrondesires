import React from "react";
import { motion } from "framer-motion";
import { Project } from "../types/portfolio";
import { ProjectCard } from "./ProjectCard";
import { CanvasElement } from "../components/canvas/InteractiveCanvasProvider";
import { Sparkles } from "lucide-react";

interface ProjectListProps {
  projects: Project[];
  onInspectProject: (project: Project) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({ projects, onInspectProject }) => {
  return (
    <section id="work" className="pt-6 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 border-b border-slate-100 pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
            <span className="px-3 py-0.5 bg-white border border-slate-200 text-[#2563EB] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
              <Sparkles size={12} className="text-[#2563EB]" />
              <span>PRODUCTION CASE STUDIES // 0 ➔ 1 SYSTEMS</span>
            </span>
            <span className="text-slate-400">· {projects.length} SHIPPED PRODUCTS</span>
          </div>
          <h2 className="text-knockout font-handwriting font-bold text-4xl sm:text-5xl text-[#0F172A] tracking-normal">
            selected enterprise &amp; AI case{" "}
            <span className="inline-flex items-center whitespace-nowrap">
              studies
              <motion.img
                src="/pixel-rocket-sticker.png"
                alt="Pixel Rocket"
                whileHover={{ scale: 1.22, rotate: -10 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block h-[1.1em] w-auto ml-1.5 align-middle object-contain cursor-pointer drop-shadow-xs select-none -mt-1"
              />
            </span>
          </h2>
        </div>
        <p className="text-knockout font-handwriting text-2xl text-slate-600 max-w-md">
          Click any card to inspect user friction, messy middle trade-offs, and measurable ROI.
        </p>
      </div>

      {/* Minimal Project List */}
      <div className="space-y-4">
        {projects.map((project, idx) => (
          <CanvasElement key={project.id} id={`project-${project.id}`}>
            <ProjectCard
              project={project}
              index={idx}
              onInspect={onInspectProject}
            />
          </CanvasElement>
        ))}
      </div>
    </section>
  );
};
