import React from "react";
import { motion } from "framer-motion";
import { Project } from "../types/portfolio";
import { ProjectCard } from "./ProjectCard";
import { FolderGit2 } from "lucide-react";

interface ProjectListProps {
  projects: Project[];
  onInspectProject: (project: Project) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({ projects, onInspectProject }) => {
  return (
    <section id="work" className="relative mx-auto max-w-7xl select-none px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* Blue Vector Handoff Connector Line from Hero */}

      {/* Section Header with Vertical Mask Transition */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mb-8 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 md:flex-row md:items-end"
      >
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
            <span className="flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[#2563EB] shadow-2xs">
              <FolderGit2 size={12} className="text-[#2563EB]" />
              <span>SELECTED PRODUCT WORK</span>
            </span>
            <span className="text-slate-400">· {projects.length} CASE STUDIES</span>
          </div>
          <h2 className="font-sans text-3xl font-black tracking-tight text-[#0F172A] sm:text-4xl">
            Measurable outcomes across complex systems.
          </h2>
        </div>
        <p className="max-w-sm font-mono text-[11px] font-medium leading-relaxed text-slate-500">
          ₹100Cr+ deal value · 180+ design system components · 18 sprint cycles
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-5xl min-w-0">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} onInspect={onInspectProject} />
          ))}
      </div>
    </section>
  );
};
