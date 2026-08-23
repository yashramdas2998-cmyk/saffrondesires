import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Layers,
  Workflow,
  GitBranch,
  Palette,
} from "lucide-react";
import { Project } from "../types/portfolio";
import { ProjectVisualMockup } from "../components/ui/ProjectVisualMockup";

interface ProjectModalProps {
  project: Project | null;
  isOpen?: boolean;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
  allProjects?: Project[];
  onNavigateNext?: () => void;
  onNavigatePrev?: () => void;
}

type TabType = "overview" | "journey" | "decisions" | "tokens";

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
  onSelectProject,
  allProjects = [],
  onNavigateNext,
  onNavigatePrev,
}) => {
  const isModalOpen = isOpen !== undefined ? isOpen : Boolean(project);
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  // Navigation handlers
  const handlePrev = () => {
    if (onNavigatePrev) return onNavigatePrev();
    if (onSelectProject && allProjects.length && project) {
      const idx = allProjects.findIndex((p) => p.id === project.id);
      const prevIdx = (idx - 1 + allProjects.length) % allProjects.length;
      onSelectProject(allProjects[prevIdx]);
    }
  };

  const handleNext = () => {
    if (onNavigateNext) return onNavigateNext();
    if (onSelectProject && allProjects.length && project) {
      const idx = allProjects.findIndex((p) => p.id === project.id);
      const nextIdx = (idx + 1) % allProjects.length;
      onSelectProject(allProjects[nextIdx]);
    }
  };

  // Keyboard navigation & ESC handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isModalOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen, onClose, project, allProjects]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  if (!isModalOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ type: "spring", damping: 25, stiffness: 280 }}
          className="relative w-full max-w-5xl max-h-[92vh] bg-white border border-slate-200 rounded-lg shadow-2xl flex flex-col overflow-hidden z-10"
        >
          {/* Top Bar Navigation */}
          <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shrink-0 font-mono text-xs">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5722] animate-pulse" />
              <span className="font-bold text-[#0F172A]">
                CASE STUDY // {project.number} — {project.title}
              </span>
              <span className="hidden sm:inline text-slate-400">[{project.category}]</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                data-cursor="link"
                className="px-3 py-1.5 bg-white hover:bg-slate-900 hover:text-white rounded-full border border-slate-200 transition-all flex items-center gap-1 font-semibold shadow-2xs cursor-pointer active:scale-95"
              >
                <span className="text-[10px] uppercase pr-1 hidden sm:inline">Close</span>
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Tab Navigation Pill Bar */}
          <div className="flex items-center gap-2 px-6 py-2.5 bg-slate-50 border-b border-slate-200 overflow-x-auto shrink-0 font-mono text-xs">
            {[
              { id: "overview", label: "01. Executive Overview & Prototype", icon: <Layers size={13} /> },
              { id: "journey", label: "02. The Problem Story", icon: <Workflow size={13} /> },
              { id: "decisions", label: "03. Strategic Pivots & Decisions", icon: <GitBranch size={13} /> },
              { id: "tokens", label: "04. System Tokens & Architecture", icon: <Palette size={13} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                data-cursor="link"
                className={[
                  "px-3.5 py-1.5 rounded-full font-semibold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer",
                  activeTab === tab.id
                    ? "bg-[#0F172A] text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 hover:text-[#0F172A] border border-slate-200 shadow-2xs",
                ].join(" ")}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
            {/* TAB 1: EXECUTIVE OVERVIEW & PROTOTYPE */}
            {activeTab === "overview" && (
              <div className="space-y-8 animate-fadeIn">
                {/* Headline & Problem Framing */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-0.5 bg-white text-[#1E40AF] border border-slate-200 rounded-full font-mono text-[11px] font-bold uppercase shadow-2xs flex items-center gap-1">
                      <Sparkles size={11} className="text-[#2563EB]" />
                      <span>{project.client || "ENTERPRISE SAAS"}</span>
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {project.role} · {project.year}
                    </span>
                  </div>
                  <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
                    {project.title}
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
                    {project.subtitle}
                  </p>
                </div>

                {/* 4 Quantified Outcome Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.metrics.map((m, i) => (
                    <div key={i} className="p-4 bg-white border border-slate-200 rounded-md shadow-sm font-mono space-y-1">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">{m.label}</span>
                      <span className="text-xl sm:text-2xl font-extrabold text-[#0F172A] block">{m.value}</span>
                      {m.context && (
                        <div className="pt-2 mt-2 border-t border-slate-100 text-[10px] text-slate-500 font-sans italic">
                          {m.context}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Interactive Prototype */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-500">
                    <span className="font-bold uppercase tracking-wider">[ INTERACTIVE SYSTEM PROTOTYPE ]</span>
                    <span>(Click interactive elements inside)</span>
                  </div>
                  <ProjectVisualMockup type={project.visualType} isHovered={true} />
                </div>

                {/* The Problem Story */}
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-md space-y-3 font-sans text-xs">
                  <span className="font-mono text-xs font-bold text-[#0F172A] uppercase tracking-wider block">
                    THE PROBLEM STORY
                  </span>
                  <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                    {project.problem || project.problemSummary}
                  </p>
                </div>
              </div>
            )}

            {/* TAB 2: PROBLEM STORY & WORKFLOW */}
            {activeTab === "journey" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-bold text-[#2563EB] uppercase tracking-wider block">
                    [ WORKFLOW RE-ARCHITECTURE ]
                  </span>
                  <h3 className="font-sans font-extrabold text-2xl text-[#0F172A]">
                    The Friction &amp; How I Solved It
                  </h3>
                  <p className="font-sans text-xs text-slate-500">
                    Root-cause analysis and systemic interface redesign.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-5 bg-rose-50/50 border border-rose-200 rounded-md font-sans text-xs space-y-2">
                    <span className="font-mono text-xs font-bold text-rose-800 uppercase block">Legacy Friction:</span>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      {project.problem || project.problemSummary}
                    </p>
                  </div>

                  <div className="p-5 bg-emerald-50/50 border border-emerald-200 rounded-md font-sans text-xs space-y-2">
                    <span className="font-mono text-xs font-bold text-emerald-800 uppercase block">Redesigned Solution:</span>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      {project.solution || project.howISolved}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: THE MESSY MIDDLE & PIVOTS */}
            {activeTab === "decisions" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-bold text-[#EA580C] uppercase tracking-wider block">
                    [ DECISION QUALITY &amp; TRADE-OFFS ]
                  </span>
                  <h3 className="font-sans font-extrabold text-2xl text-[#0F172A]">
                    The Messy Middle &amp; Strategic Pivots
                  </h3>
                  <p className="font-sans text-xs text-slate-500">
                    Real-world decision logs showing how user constraints and technical complexity shaped the shipped product.
                  </p>
                </div>

                <div className="p-5 bg-white border border-slate-200 rounded-md shadow-sm space-y-3 font-sans text-xs">
                  <span className="font-mono text-xs font-bold text-[#0F172A] uppercase block">
                    Trade-offs &amp; Technical Constraints:
                  </span>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {project.story?.messyMiddle || "Designed around technical limitations, strict validation schemas, and real-time state synchronization."}
                  </p>

                  {project.story?.pivots?.map((p, idx) => (
                    <div key={idx} className="mt-3 pt-3 border-t border-slate-100 space-y-1">
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="line-through text-slate-400">{p.from}</span>
                        <ArrowRight size={12} className="text-emerald-600" />
                        <span className="font-bold text-emerald-700">{p.to}</span>
                      </div>
                      <p className="text-slate-500 text-xs italic">{p.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: SYSTEM TOKENS & ARCHITECTURE */}
            {activeTab === "tokens" && (
              <div className="space-y-6 animate-fadeIn">
                <div className="space-y-1">
                  <span className="font-mono text-xs font-bold text-[#10B981] uppercase tracking-wider block">
                    [ SYSTEM ARCHITECTURE ]
                  </span>
                  <h3 className="font-sans font-extrabold text-2xl text-[#0F172A]">
                    Design Tokens &amp; Semantic System Tokens
                  </h3>
                  <p className="font-sans text-xs text-slate-500">
                    Token modular scale, semantic contrast ratios, and WCAG 2.1 validation.
                  </p>
                </div>

                {/* Token Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(project.tokens || project.story?.tokens || [
                    { name: "Canvas Base", value: "#0F172A", type: "surface", description: "Deep dark neutral surface" },
                    { name: "Active Trace", value: "#2563EB", type: "state", description: "Real-time active state highlight" },
                    { name: "Alert Node", value: "#EF4444", type: "alert", description: "SLA diagnostic indicator" },
                  ]).map((token, i) => (
                    <div key={i} className="p-4 bg-white border border-slate-200 rounded-md font-mono text-xs space-y-1.5 shadow-sm">
                      <span className="text-[10px] text-slate-500 uppercase block font-bold">{token.name}</span>
                      <span className="font-bold text-[#0F172A] text-sm block">{token.value}</span>
                      {token.description && (
                        <p className="text-[11px] text-slate-600 font-sans leading-snug pt-1">
                          {token.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Navigation */}
          <div className="flex items-center justify-between px-6 py-4 bg-white border-t border-slate-200 shrink-0 font-mono text-xs">
            <button
              onClick={handlePrev}
              data-cursor="link"
              className="flex items-center gap-1 text-slate-500 hover:text-[#0F172A] transition-colors font-semibold"
            >
              <ChevronLeft size={16} />
              <span>PREVIOUS CASE STUDY</span>
            </button>

            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded flex items-center gap-1.5 transition-colors font-bold"
                >
                  <span>View Live on Site</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>

            <button
              onClick={handleNext}
              data-cursor="link"
              className="flex items-center gap-1 text-slate-500 hover:text-[#0F172A] transition-colors font-semibold"
            >
              <span>NEXT CASE STUDY</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
