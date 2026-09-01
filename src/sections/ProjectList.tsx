import React from "react";
import { Project } from "../types/portfolio";
import { ProjectCard } from "./ProjectCard";
import { FolderGit2 } from "lucide-react";

interface ProjectListProps {
  projects: Project[];
  onInspectProject: (project: Project) => void;
}

export const ProjectList: React.FC<ProjectListProps> = ({ projects, onInspectProject }) => {
  return (
    <section id="work" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto select-none">
      {/* Section Header (Matching 3 Pillars Design Language) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-slate-200/80 gap-4 relative">


        <div>
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
            <span className="px-3 py-1 bg-blue-50 border border-blue-100 text-[#2563EB] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5">
              <FolderGit2 size={12} className="text-[#2563EB]" />
              <span>PRODUCTION CASE STUDIES</span>
            </span>
            <span className="text-slate-400">· {projects.length} SHIPPED SYSTEMS</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-[#0F172A] tracking-tight">
            Production 0➔1 Case Studies
          </h2>
        </div>
        <p className="font-sans text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed font-normal">
          Minimal dossiers on real user friction, systems architecture, and quantified outcomes.
        </p>
      </div>

      {/* Clean Card Grid */}
      <div className="space-y-6">
        {projects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onInspect={onInspectProject}
          />
        ))}
      </div>
    </section>
  );
};
