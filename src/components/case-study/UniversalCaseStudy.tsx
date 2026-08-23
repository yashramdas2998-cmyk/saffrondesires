import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Clock,
  Smartphone,
  Check,
  X,
  RefreshCw,
  Image as ImageIcon,
  Workflow,
  Calendar,
  Network,
  Activity,
  Sparkles,
  Layers,
  FileText,
  Shield,
  Cpu,
} from "lucide-react";
import { Project } from "../../types/portfolio";
import { StickyNote } from "../ui/StickyNote";
import { WashiTape } from "../ui/WashiTape";
import { StampBadge } from "../ui/StampBadge";
import { GridBackground } from "../canvas/GridBackground";

interface UniversalCaseStudyProps {
  project: Project;
  onBack?: () => void;
}

// Fluid motion reveal variants
const fadeUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

export const UniversalCaseStudy: React.FC<UniversalCaseStudyProps> = ({ project, onBack }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState("cover");
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set(["cover"]));
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [screenViewMode, setScreenViewMode] = useState<"interactive" | "placeholder">("interactive");
  const [selectedEdgeCaseCategory, setSelectedEdgeCaseCategory] = useState<"all" | "core" | "edge" | "recovery">("all");
  const [activeEdgeCaseId, setActiveEdgeCaseId] = useState<string>("case-1");
  const [selectedTimelineWeek, setSelectedTimelineWeek] = useState<number>(3);
  const [selectedFunnelStep, setSelectedFunnelStep] = useState<number>(3);
  const [activeDecisionPath, setActiveDecisionPath] = useState<"path-a" | "path-b" | "path-c">("path-a");

  // Interactive Prototype Simulator State
  const [simSliderValue, setSimSliderValue] = useState(75);
  const [simStepDone, setSimStepDone] = useState(false);
  const [simLoading, setSimLoading] = useState(false);

  // Right scrollable container ref
  const rightPaneRef = useRef<HTMLDivElement | null>(null);

  // 20 Sections across 5 Chapters
  const chapters = [
    {
      title: "The Work",
      items: [
        { id: "cover", num: "01", title: "Overview & Story" },
        { id: "context", num: "02", title: "Persona & Market Context" },
        { id: "current-journey", num: "03", title: "Legacy Workflow Audit" },
        { id: "the-numbers", num: "04", title: "Key Metrics & Data Viz" },
        { id: "scope", num: "05", title: "6-Week Timeline Track" },
      ],
    },
    {
      title: "The Evidence",
      items: [
        { id: "research", num: "06", title: "Competitor Research" },
        { id: "competitive", num: "07", title: "Feature Matrix" },
        { id: "insights", num: "08", title: "The Core Thesis" },
        { id: "problem-restatement", num: "09", title: "HMW Questions" },
      ],
    },
    {
      title: "The Direction",
      items: [
        { id: "verification-strategy", num: "10", title: "Decision Tree Architecture" },
        { id: "design-principles", num: "11", title: "5 Design Principles" },
        { id: "moscow", num: "12", title: "MoSCoW Prioritization" },
        { id: "initial-exploration", num: "13", title: "3 Structural Explorations" },
      ],
    },
    {
      title: "The Craft & System",
      items: [
        { id: "design-system", num: "14", title: "Color Tokens & UI Components" },
        { id: "critique", num: "15", title: "Critique Logs" },
        { id: "iterations", num: "16", title: "3 Iteration Rounds" },
        { id: "final-experience", num: "17", title: "IA Tree & Multi-Phase Flow" },
        { id: "key-screens", num: "18", title: "Final Screens Showcase" },
      ],
    },
    {
      title: "The Result",
      items: [
        { id: "edge-cases", num: "19", title: "12 Edge Cases State Matrix" },
        { id: "reflection", num: "20", title: "Reflection & AI Stack" },
      ],
    },
  ];

  const allNavItems = chapters.flatMap((c) => c.items);

  // 6-Week Timeline Track
  const timelineWeeks = [
    { week: "Week 01", title: "Discovery & Audit", desc: "User interviews, workflow bottleneck mapping, baseline drop-off data synthesis" },
    { week: "Week 02", title: "Competitor Teardowns", desc: "Benchmarked 5 industry solutions & formulated the core design thesis" },
    { week: "Week 03", title: "Architecture & IA", desc: "Defined multi-phase information hierarchy & wireframed 3 structural directions" },
    { week: "Week 04", title: "Core Integrations", desc: "Designed automated data pipelines, error boundaries, and telemetry fallbacks" },
    { week: "Week 05", title: "Lead Critiques", desc: "Tested with Engineering, Risk/Compliance, and Product Leads; solved edge cases" },
    { week: "Week 06", title: "UI Polish & Handoff", desc: "Finalized high-craft screens, 12-state machine matrix, and design tokens" },
  ];

  // 5 Redesigned Screens for this Project
  const projectScreens = [
    {
      step: "01",
      title: "Entry & Pre-Flight Check",
      url: `${project.id}.domain/app/entry`,
      timeline: "Instant (< 30s)",
      headline: `Intelligent Pre-Check for ${project.client}`,
      description: project.solution || "Streamlined initial entry point removing cognitive overload and validating prerequisites upfront.",
      whatItAvoids: "Lengthy multi-step forms before knowing eligibility or system status.",
      tags: ["Instant Lookup", "Zero Data Waste", "Pre-Flight Validation"],
    },
    {
      step: "02",
      title: "Core Workspace & Transparency",
      url: `${project.id}.domain/app/workspace`,
      timeline: "Real-Time",
      headline: "The Core Interface Revealed",
      description: project.subtitle || "The breakthrough turning point: clear parameters, transparent outputs, and visible status without jumping across multiple tools.",
      whatItAvoids: "Fragmented contexts and hidden assumptions in expandable drawers.",
      tags: ["Spatial Overview", "Polymorphic Primitives", "Live Telemetry"],
    },
    {
      step: "03",
      title: "Automated Ingestion & Sync",
      url: `${project.id}.domain/app/pipeline`,
      timeline: "Automated",
      headline: "Frictionless Data & Execution Engine",
      description: "Replaces manual copy-paste overhead with automated API integrations and real-time schema validation.",
      whatItAvoids: "Silent failures and human error during data formatting.",
      tags: ["Schema Validation", "Automated Fetch", "Error Boundaries"],
    },
    {
      step: "04",
      title: "Diagnostics & Fallbacks",
      url: `${project.id}.domain/app/diagnostics`,
      timeline: "Instant Recovery",
      headline: "Graceful Fallbacks & Deep Traces",
      description: "When third-party endpoints or complex operations stall, provides immediate root-cause diagnostics and secondary fallback pathways.",
      whatItAvoids: "Dead ends that strand users with generic error screens.",
      tags: ["Telemetry Tracing", "Graceful Fallback", "Inline Fixes"],
    },
    {
      step: "05",
      title: "Verification, Deploy & Handoff",
      url: `${project.id}.domain/app/deploy`,
      timeline: "Production SLA",
      headline: "Zero-Surprise Handoff & Governance",
      description: "One-click deployment with cryptographic audit logs, itemized confirmation, and verifiable outcomes.",
      whatItAvoids: "Unverifiable changes and undocumented production deployments.",
      tags: ["Audit Logs", "1-Click Verify", "Production SLA"],
    },
  ];

  // 12 Edge Cases
  const projectEdgeCases = [
    { id: "case-1", cat: "core", title: "OPTIMAL_PRIMARY_PATH", dot: "bg-emerald-500", desc: "All prerequisites met. Instant automated execution with 0 friction." },
    { id: "case-2", cat: "core", title: "MODERATE_PREREQUISITE_TIER", dot: "bg-amber-500", desc: "Secondary parameters required. Displays estimated range with progressive disclosure." },
    { id: "case-3", cat: "core", title: "FAST_DECLINE_RECOVERY", dot: "bg-red-500", desc: "Threshold unmet. Clear actionable recovery checklist provided in under 30 seconds." },
    { id: "case-4", cat: "edge", title: "THIRD_PARTY_API_TIMEOUT", dot: "bg-amber-500", desc: "External connection times out. Gracefully falls back to cached state or manual upload." },
    { id: "case-5", cat: "edge", title: "SCHEMA_MISMATCH_RESOLUTION", dot: "bg-red-500", desc: "Identifies mismatched payload schema with visual inline redline guidance." },
    { id: "case-6", cat: "edge", title: "ASYNC_LONG_RUNNING_POLL", dot: "bg-blue-500", desc: "Background job exceeds 10s. Shows non-blocking progress with SMS/WhatsApp alerts." },
    { id: "case-7", cat: "recovery", title: "STATE_PERSISTENCE_RESUME", dot: "bg-blue-500", desc: "User exits mid-workflow. Progress auto-saved with deep link to resume seamlessly." },
    { id: "case-8", cat: "recovery", title: "OFFLINE_OP_QUEUE", dot: "bg-purple-500", desc: "Network dropped during mutation. Queues actions locally and syncs automatically." },
    { id: "case-9", cat: "recovery", title: "PERMISSION_SCOPES_GATE", dot: "bg-purple-500", desc: "Role-based restriction encountered. Allows 1-click elevation request to team lead." },
    { id: "case-10", cat: "core", title: "BATCH_PAYLOAD_CONCURRENCY", dot: "bg-emerald-500", desc: "High-volume simultaneous requests load-balanced with visual telemetry trace." },
    { id: "case-11", cat: "edge", title: "CIRCUIT_BREAKER_TRIPPED", dot: "bg-amber-500", desc: "Downstream service degraded. Switches to read-only replica with status notice." },
    { id: "case-12", cat: "recovery", title: "VERIFIED_PRODUCTION_DISBURSAL", dot: "bg-emerald-500", desc: "Audit trail validated. Final state executed with instant confirmation receipt." },
  ];

  const filteredEdgeCases = projectEdgeCases.filter((ec) =>
    selectedEdgeCaseCategory === "all" ? true : ec.cat === selectedEdgeCaseCategory
  );

  // Scroll listener strictly attached to the Right Pane
  const handleRightPaneScroll = () => {
    if (!rightPaneRef.current) return;
    const container = rightPaneRef.current;
    const totalScroll = container.scrollHeight - container.clientHeight;
    const currentScroll = container.scrollTop;
    const progress = totalScroll > 0 ? Math.min(100, Math.round((currentScroll / totalScroll) * 100)) : 0;
    setScrollProgress(progress);

    // Detect active section
    const sectionElements = allNavItems
      .map((item) => ({ id: item.id, el: document.getElementById(item.id) }))
      .filter((item) => item.el !== null);

    const containerTop = container.getBoundingClientRect().top;

    for (let i = sectionElements.length - 1; i >= 0; i--) {
      const rect = sectionElements[i].el!.getBoundingClientRect();
      if (rect.top - containerTop <= 160) {
        const newSecId = sectionElements[i].id;
        if (newSecId !== activeSectionId) {
          setActiveSectionId(newSecId);
          setVisitedSections((prev) => new Set([...prev, newSecId]));
          window.dispatchEvent(
            new CustomEvent("case_study_section_change", {
              detail: { sectionId: newSecId },
            })
          );
        }
        break;
      }
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el && rightPaneRef.current) {
      const container = rightPaneRef.current;
      const elementPosition = el.offsetTop - container.offsetTop;
      container.scrollTo({
        top: elementPosition - 30,
        behavior: "smooth",
      });
      window.dispatchEvent(
        new CustomEvent("case_study_section_change", {
          detail: { sectionId: id },
        })
      );
    }
  };

  const handleSimulateAction = () => {
    setSimLoading(true);
    setTimeout(() => {
      setSimLoading(false);
      setSimStepDone(true);
    }, 1000);
  };

  return (
    <div className="relative h-screen w-screen bg-[#FAFAFA] text-[#0F172A] font-sans antialiased overflow-hidden flex flex-col selection:bg-blue-100 selection:text-blue-900">
      {/* ─── GLOBAL STICKY TOP BAR (ACCESSIBLE & INTENTIONAL) ─── */}
      <header className="h-14 border-b border-slate-200/80 bg-white/95 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between z-30 shrink-0 select-none">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              aria-label="Back to Work"
              className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono font-bold transition-all flex items-center gap-1.5 shadow-2xs hover:shadow-xs active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Work</span>
            </button>
          )}

          <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-slate-500">
            <span className="font-bold text-slate-900">{project.client}</span>
            <span>/</span>
            <span>{project.title}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <span className="text-slate-400 font-bold hidden md:inline">{project.year} · {project.role}</span>
          <span className="px-3.5 py-1 rounded-full bg-blue-50 text-[#2563EB] font-bold border border-blue-100 shadow-2xs">
            {project.category}
          </span>
        </div>
      </header>

      {/* ─── TWO COLUMN MASTER-DETAIL LAYOUT ─── */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* ─────────────────────────────────────────────────────────────
            LEFT RAIL — FLOATING TACTILE INDEX PANEL
            ───────────────────────────────────────────────────────────── */}
        <aside
          role="navigation"
          aria-label="Case Study Table of Contents"
          className="hidden lg:flex w-72 xl:w-80 shrink-0 my-3 ml-4 mr-2 h-[calc(100%-1.5rem)] overflow-hidden select-none p-5 flex-col justify-between z-20 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-900/5 ring-1 ring-slate-900/5"
        >
          <div className="space-y-3.5">
            {/* Minimal Accessible Index Header */}
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 font-mono">
              <span className="font-bold text-xs text-slate-900">{project.client}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">19 SECTIONS</span>
            </div>

            {/* 5 Distinct Chapters with Strong Typographic Hierarchy */}
            <div className="space-y-3">
              {chapters.map((chap, cIdx) => (
                <div key={cIdx} className="space-y-1">
                  {/* Chapter Header */}
                  <div className="flex items-center gap-1.5 px-2">
                    <span className="font-mono text-[10px] font-bold text-[#2563EB] uppercase">
                      0{cIdx + 1}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-900 tracking-wider">
                      // {chap.title}
                    </span>
                  </div>

                  {/* Chapter Section Items */}
                  <div className="space-y-0.5">
                    {chap.items.map((item) => {
                      const isActive = activeSectionId === item.id;
                      const isVisited = visitedSections.has(item.id);

                      return (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          aria-current={isActive ? "location" : undefined}
                          className={`w-full text-left py-1 px-2.5 rounded-md text-xs transition-all flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                            isActive
                              ? "bg-blue-50/80 text-[#1E40AF] font-bold border-l-2 border-[#2563EB]"
                              : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 font-medium"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-all shrink-0 ${
                              isActive
                                ? "bg-[#2563EB] ring-2 ring-blue-200"
                                : isVisited
                                ? "bg-emerald-500"
                                : "bg-slate-300 group-hover:bg-slate-400"
                            }`}
                          />
                          <span
                            className={`font-mono text-[11px] shrink-0 ${
                              isActive ? "text-[#2563EB] font-bold" : "text-slate-400 font-normal"
                            }`}
                          >
                            {item.num}
                          </span>
                          <span className="truncate">{item.title}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Accessible Footer Indicator */}
          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>{project.client}</span>
            <span className="text-emerald-700 font-bold">● V2 PRODUCTION READY</span>
          </div>
        </aside>

        {/* ─────────────────────────────────────────────────────────────
            RIGHT SECTION — THE ONLY SCROLLABLE PANE (OPEN & NON-BOXY)
            ───────────────────────────────────────────────────────────── */}
        <main
          ref={rightPaneRef}
          onScroll={handleRightPaneScroll}
          className="flex-1 h-full overflow-y-auto px-6 sm:px-12 lg:px-16 py-10 space-y-32 scroll-smooth"
        >
          {/* ─── 01. COVER & RIGHT-SIDE HERO THUMBNAIL ─── */}
          <motion.section
            id="cover"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-2"
          >
            {/* Header Metadata */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                <span className="px-3 py-0.5 bg-white border border-slate-200 text-[#1E40AF] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
                  <Sparkles size={12} className="text-[#2563EB]" />
                  <span>{project.category.toUpperCase()} // {project.year}</span>
                </span>
                <span className="text-slate-400">· {project.role.toUpperCase()} · {project.client}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.06]">
                {project.title}
              </h1>

              <p className="text-xs font-mono text-slate-400">
                Impact: {project.impact} · Tags: {project.tags.join(" · ")}
              </p>
            </div>

            {/* ─── RIGHT-SIDE HERO THUMBNAIL & COVER PREVIEW FRAME ─── */}
            <div className="relative pt-2">
              <div className="absolute -top-4 right-6 pointer-events-none z-20 hidden sm:block">
                <WashiTape color="blue" rotation={-8} className="w-28 h-7" />
              </div>

              {/* High-Craft Visual Thumbnail Container */}
              <div className="relative aspect-[16/9] bg-gradient-to-br from-[#0D0F2C] via-[#151945] to-[#1E255E] rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between p-6 sm:p-8 group shadow-xl">
                {/* Figma Canvas Coordinates & Frame Tag */}
                <div className="flex items-center justify-between font-mono text-[11px] text-slate-400 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-white font-bold">#FRAME // {project.id.toUpperCase()}_HERO_V2</span>
                  </div>
                  <span className="text-slate-300 font-mono">HIGH FIDELITY · PRODUCTION ARCHITECTURE</span>
                </div>

                {/* Center Hero Stage with Live Badges */}
                <div className="flex flex-col items-center justify-center text-center space-y-3.5 py-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 font-black text-2xl shadow-inner group-hover:scale-105 transition-transform">
                    ⚡
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-emerald-300">
                      {project.client} · {project.category} · {project.impact}
                    </p>
                  </div>
                </div>

                {/* Bottom Telemetry Bar */}
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-300 border-t border-white/10 pt-3">
                  <span className="text-slate-400">FIGTREE GEOMETRIC TYPE SYSTEM</span>
                  <span className="text-emerald-400 font-bold">{project.impact}</span>
                </div>
              </div>
            </div>

            {/* Editorial Opening Statement */}
            <div className="border-l-4 border-[#2563EB] pl-6 py-2 space-y-2">
              <p className="text-xl sm:text-2xl font-serif text-slate-900 leading-relaxed italic">
                &ldquo;{project.subtitle}&rdquo;
              </p>
            </div>

            {/* ─── FIGMA PROTOTYPE & FIGJAM DUAL CTA BAR ─── */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={project.figmaLink || "https://www.figma.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-[#0F172A] hover:bg-slate-800 text-white rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-sm group"
              >
                <span className="w-2 h-2 rounded-full bg-[#10B981] group-hover:animate-ping" />
                <span>OPEN FIGMA PROTOTYPE</span>
                <ArrowUpRight className="w-4 h-4 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://www.figma.com/figjam"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-2xs group"
              >
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>EXPLORE FIGJAM BOARD</span>
                <ArrowUpRight className="w-4 h-4 text-purple-500 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.section>

          {/* ─── 02. CONTEXT & PERSONA ─── */}
          <motion.section
            id="context"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 pt-2"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-slate-400 font-bold uppercase tracking-wider">
                02 // Context &amp; User Persona Archetype
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Context &amp; User Persona Archetype
              </h2>
            </div>

            <div className="space-y-4 text-base text-slate-700 leading-relaxed">
              <p>{project.problem}</p>
              <p>{project.solution}</p>
            </div>

            {/* Persona Callout */}
            <div className="pt-2 border-l-2 border-slate-300 pl-6 space-y-2">
              <h3 className="font-bold text-lg text-slate-900">Primary Operator Profile · {project.client}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {project.problemSummary}
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-mono text-slate-500">
                <span>Role: {project.role}</span>
                <span>•</span>
                <span>Impact: {project.impact}</span>
                <span>•</span>
                <span>Year: {project.year}</span>
              </div>
            </div>
          </motion.section>

          {/* ─── 03. LEGACY WORKFLOW AUDIT & FUNNEL DATA VIZ ─── */}
          <motion.section
            id="current-journey"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 pt-2"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-slate-400 font-bold uppercase tracking-wider">
                03 // Legacy Workflow Audit
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Legacy Workflow Audit &amp; Bottleneck Analysis
              </h2>
            </div>

            <p className="text-base text-slate-700 leading-relaxed">
              {project.howISolved}
            </p>

            {/* Data Viz Funnel */}
            <div className="py-2 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-slate-900 uppercase">Workflow Drop-Off &amp; Latency Cliff</span>
                <span className="font-bold" style={{ color: project.accentColor }}>Impact: {project.impact}</span>
              </div>

              <div className="space-y-2">
                {[
                  { step: "01", name: "Initial Request / Trigger", retention: 95, risk: "Low" },
                  { step: "02", name: "Authentication & Prerequisites", retention: 82, risk: "Medium" },
                  { step: "03", name: "Parameter Configuration", retention: 68, risk: "Medium" },
                  { step: "04", name: "Multi-Tool Context Switching", retention: 42, risk: "Critical" },
                  { step: "05", name: "Verification & Production Output", retention: 34, risk: "High" },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedFunnelStep(idx)}
                    className={`cursor-pointer transition-all py-1.5 px-3 rounded-lg flex items-center justify-between gap-4 ${
                      selectedFunnelStep === idx ? "bg-slate-100 text-slate-900 font-bold" : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-3 w-44 shrink-0">
                      <span className="font-mono text-[10px] text-slate-400 font-bold">{s.step}</span>
                      <span className="text-xs truncate">{s.name}</span>
                    </div>

                    <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.retention}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: idx * 0.05 }}
                        className="h-full rounded-full bg-slate-900"
                        style={{ backgroundColor: s.retention < 50 ? "#0F172A" : project.accentColor }}
                      />
                    </div>

                    <div className="w-24 text-right text-xs font-mono font-bold text-slate-900">
                      {s.retention}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FigJam Board Sticky Notes */}
            <div className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  FigJam Board · User Friction Synthesis
                </span>
                <span className="font-handwriting text-sm text-slate-400">
                  (Whiteboard synthesis) ✨
                </span>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2"
              >
                <StickyNote color="yellow" rotation={-2} title="Friction Point 1" content="Fragmented toolchains caused operators to lose context during live operations." />
                <StickyNote color="pink" rotation={3} title="Friction Point 2" content="Lack of live telemetry created mistrust in automated generative recommendations." />
                <StickyNote color="blue" rotation={-3} title="Friction Point 3" content="Silent schema failures led to hours of manual debugging during incident triage." />
              </motion.div>
            </div>
          </motion.section>

          {/* ─── 04. THE NUMBERS & DATA VIZ 2 ─── */}
          <motion.section
            id="the-numbers"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#EF4444] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                04 // Key Metrics &amp; Quantitative Reality
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-8">
              {project.metrics.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-[11px] font-mono font-bold text-blue-600 uppercase block">{m.label}</span>
                  <div className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">{m.value}</div>
                  <p className="text-xs text-slate-500">{m.context}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 05. 6-WEEK CONTINUOUS TIMELINE TRACK ─── */}
          <motion.section
            id="scope"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#2563EB] rounded-full" />
                <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  05 // 6-Week Sprint Milestone Timeline
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">Interactive Track</span>
            </div>

            <div className="py-4 space-y-6">
              <div className="relative flex justify-between items-center py-6">
                <div className="absolute top-1/2 left-4 right-4 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />

                {timelineWeeks.map((tw, idx) => {
                  const isSelected = selectedTimelineWeek === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => setSelectedTimelineWeek(idx)}
                      className="relative z-10 flex flex-col items-center cursor-pointer group"
                    >
                      <span className="font-mono text-[10px] text-slate-400 font-bold mb-2 group-hover:text-slate-900 transition-colors">
                        {tw.week}
                      </span>
                      <div
                        className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                          isSelected
                            ? "bg-[#2563EB] border-white ring-4 ring-blue-100 scale-125"
                            : "bg-white border-slate-400 group-hover:border-[#2563EB]"
                        }`}
                      />
                      <span className="text-[11px] font-bold text-slate-800 mt-2 text-center max-w-[80px] truncate">
                        {tw.title}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 text-xs font-mono">
                <span className="text-[10px] text-[#2563EB] font-bold uppercase block">
                  {timelineWeeks[selectedTimelineWeek].week} Milestone:
                </span>
                <strong className="text-sm text-slate-900 font-sans block mt-0.5">
                  {timelineWeeks[selectedTimelineWeek].title}
                </strong>
                <p className="text-slate-600 font-sans text-xs mt-1">
                  {timelineWeeks[selectedTimelineWeek].desc}
                </p>
              </div>
            </div>
          </motion.section>

          {/* ─── 06. COMPETITOR RESEARCH ─── */}
          <motion.section
            id="research"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#7C3AED] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                06 // Competitor Research &amp; Teardowns
              </h2>
            </div>

            <p className="text-base text-slate-700 leading-relaxed">
              Benchmarked legacy enterprise platforms and modern AI interfaces to identify usability dead ends and structural design gaps.
            </p>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2"
            >
              <StickyNote color="yellow" rotation={-2} title="Legacy Systems" content="Overwhelming parameter grids and cryptic error codes with zero inline recovery guidance." />
              <StickyNote color="pink" rotation={3} title="Black-Box AI" content="Opaque generation without verifiable citations or telemetry anchors." />
              <StickyNote color="blue" rotation={-3} title="Our Architecture" content="Single spatial surface with real-time telemetry, clear tokens, and deterministic validation." />
            </motion.div>
          </motion.section>

          {/* ─── 07. FEATURE COMPARISON MATRIX ─── */}
          <motion.section
            id="competitive"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#7C3AED] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                07 // Feature Matrix &amp; Gap Analysis
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="font-mono text-slate-400 uppercase border-b border-slate-200">
                  <tr>
                    <th className="pb-3">Capability</th>
                    <th className="pb-3">Legacy Tooling</th>
                    <th className="pb-3">Point Solutions</th>
                    <th className="pb-3 text-emerald-700 font-bold">{project.client} (Redesign)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {[
                    { cap: "End-to-End Visual Workflow", a: "Missing", b: "Partial", c: "Full" },
                    { cap: "Real-Time Telemetry Traces", a: "Missing", b: "Missing", c: "Full" },
                    { cap: "Deterministic Schema Pre-Check", a: "Partial", b: "Missing", c: "Full" },
                    { cap: "Graceful Fallbacks & Offline Queue", a: "Missing", b: "Partial", c: "Full" },
                  ].map((row, i) => (
                    <tr key={i} className="py-2.5">
                      <td className="py-3 font-semibold text-slate-900">{row.cap}</td>
                      <td className="py-3 text-red-600">{row.a}</td>
                      <td className="py-3">{row.b}</td>
                      <td className="py-3 font-bold text-emerald-700">{row.c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>

          {/* ─── 08. INSIGHTS: THE CORE THESIS ─── */}
          <motion.section
            id="insights"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#F59E0B] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                08 // The Breakthrough Thesis
              </h2>
            </div>

            <div className="space-y-4 py-4">
              <h3 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                &ldquo;{project.businessHeadline || project.subtitle}&rdquo;
              </h3>
            </div>
          </motion.section>

          {/* ─── 09. HMW DESIGN QUESTIONS ─── */}
          <motion.section
            id="problem-restatement"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#EF4444] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                09 // How Might We (HMW) Design Questions
              </h2>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2"
            >
              <StickyNote color="yellow" rotation={-2} title="HMW #1: Spatial Simplicity" content="How might we eliminate context switching and unify fragmented tools into one cohesive canvas?" />
              <StickyNote color="pink" rotation={3} title="HMW #2: High Trust" content="How might we provide instant, verifiable feedback so operators trust automated recommendations?" />
              <StickyNote color="blue" rotation={-3} title="HMW #3: Resilient Architecture" content="How might we design robust recovery states for when downstream APIs degrade?" />
            </motion.div>
          </motion.section>

          {/* ─── 10. DECISION TREE ARCHITECTURE & FLOWCHART ─── */}
          <motion.section
            id="verification-strategy"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#10B981] rounded-full" />
                <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  10 // Decision Tree Architecture &amp; Fallbacks
                </h2>
              </div>
              <span className="font-mono text-xs text-blue-600 font-bold flex items-center gap-1">
                <Workflow className="w-3.5 h-3.5" />
                <span>Interactive Flow Chart</span>
              </span>
            </div>

            <div className="py-4 space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Branching Logic Simulator
                </span>
                <div className="flex items-center gap-2 font-mono text-xs">
                  <button
                    onClick={() => setActiveDecisionPath("path-a")}
                    className={`px-3 py-1 rounded-full transition-all ${
                      activeDecisionPath === "path-a" ? "bg-emerald-600 text-white font-bold" : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    Primary Fast-Path
                  </button>
                  <button
                    onClick={() => setActiveDecisionPath("path-b")}
                    className={`px-3 py-1 rounded-full transition-all ${
                      activeDecisionPath === "path-b" ? "bg-amber-600 text-white font-bold" : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    Fallback Track
                  </button>
                  <button
                    onClick={() => setActiveDecisionPath("path-c")}
                    className={`px-3 py-1 rounded-full transition-all ${
                      activeDecisionPath === "path-c" ? "bg-red-600 text-white font-bold" : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    Graceful Recovery
                  </button>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <strong className="text-slate-900">Step 1: Input Ingestion &amp; Pre-Flight Validation</strong>
                  <span className="text-slate-400">Instant Automated Check</span>
                </div>

                {activeDecisionPath === "path-a" && (
                  <div className="pl-4 border-l-2 border-emerald-500 space-y-1 text-emerald-950 font-sans text-xs">
                    <strong className="font-bold font-mono text-emerald-800 uppercase block">Primary Fast-Path:</strong>
                    <p>All automated checks succeed. Direct execution and real-time telemetry confirmation in under 30 seconds.</p>
                  </div>
                )}

                {activeDecisionPath === "path-b" && (
                  <div className="pl-4 border-l-2 border-amber-500 space-y-1 text-amber-950 font-sans text-xs">
                    <strong className="font-bold font-mono text-amber-800 uppercase block">Fallback Track:</strong>
                    <p>Secondary verification triggers. Prompts operator for targeted parameter input without discarding state.</p>
                  </div>
                )}

                {activeDecisionPath === "path-c" && (
                  <div className="pl-4 border-l-2 border-red-500 space-y-1 text-red-950 font-sans text-xs">
                    <strong className="font-bold font-mono text-red-800 uppercase block">Graceful Recovery:</strong>
                    <p>Downstream dependency offline. Queues operation with non-blocking status and deep-link resumption token.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.section>

          {/* ─── 11. 5 DESIGN PRINCIPLES ─── */}
          <motion.section
            id="design-principles"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#0F172A] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                11 // 5 Traceable Design Principles
              </h2>
            </div>

            <div className="space-y-6">
              {[
                { id: "P01", title: "Transparency over Black-Box Magic", trace: "Unverifiable automation causes operator abandonment" },
                { id: "P02", title: "Single Surface, Zero Context Switching", trace: "Jumping across 4 tools wasted 45+ minutes" },
                { id: "P03", title: "Deterministic Validation Before Execution", trace: "Silent runtime crashes blocked production" },
                { id: "P04", title: "Progressive Disclosure for Complexity", trace: "Raw parameters overwhelmed non-technical stakeholders" },
                { id: "P05", title: "Graceful Fallbacks for Every Dependency", trace: "Single point of failure broke critical workflows" },
              ].map((p, idx) => (
                <div key={idx} className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-start gap-4">
                    <span className="font-mono font-bold text-xs text-[#2563EB] shrink-0 mt-0.5">
                      {p.id}
                    </span>
                    <div>
                      <strong className="text-base text-slate-900 block">{p.title}</strong>
                      <span className="text-xs text-slate-500 font-mono mt-1 block">
                        Traces to: {p.trace}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 12. MOSCOW PRIORITIZATION ─── */}
          <motion.section
            id="moscow"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#2563EB] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                12 // MoSCoW Prioritization
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs">
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold text-emerald-800 uppercase block">Must Have (Shipped)</span>
                <p className="text-slate-600 leading-relaxed">Core visual orchestration surface, telemetry trace inspector, pre-flight validation rules.</p>
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold text-blue-800 uppercase block">Should Have (Shipped)</span>
                <p className="text-slate-600 leading-relaxed">Multi-provider comparison matrix, automated fallback queues, deep-link state resumption.</p>
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold text-amber-800 uppercase block">Could Have (Roadmap)</span>
                <p className="text-slate-600 leading-relaxed">Custom theme extensions, multi-tenant permission delegates, automated cost forecasting.</p>
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold text-red-800 uppercase block">Won&apos;t Have (This Sprint)</span>
                <p className="text-slate-600 leading-relaxed">Unverified autonomous self-modifying agents without human sign-off.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 13. 3 STRUCTURAL FLOWS ─── */}
          <motion.section
            id="initial-exploration"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#2563EB] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                13 // 3 Structural Directions Explored
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              <StickyNote color="yellow" rotation={-2} title="Direction A: Form-Based" content="Standard linear wizard. Easy to build, but high cognitive fatigue and zero spatial awareness." />
              <StickyNote color="pink" rotation={3} title="Direction B: Modular Tabs" content="Multi-tab console. High flexibility, but fragmented context during live incidents." />
              <StickyNote color="blue" rotation={-3} title="Direction C: Unified Canvas" content="Spatial surface with live telemetry and polymorphic node primitives (Winner)." />
            </div>
          </motion.section>

          {/* ─── 14. COLOR TOKENS & UI COMPONENTS ─── */}
          <motion.section
            id="design-system"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#2563EB] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                14 // Color Tokens &amp; Design System
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
                <div className="w-full h-8 rounded-lg bg-emerald-500" />
                <div className="font-bold text-slate-900">Brand Primary</div>
                <div className="text-slate-500">{project.accentColor || "#10B981"} · Surface Token</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
                <div className="w-full h-8 rounded-lg bg-[#2563EB]" />
                <div className="font-bold text-slate-900">Telemetry Blue</div>
                <div className="text-slate-500">#2563EB · Active State Trace</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
                <div className="w-full h-8 rounded-lg bg-[#0F172A]" />
                <div className="font-bold text-slate-900">Deep Neutral</div>
                <div className="text-slate-500">#0F172A · High-Contrast Type</div>
              </div>
            </div>
          </motion.section>

          {/* ─── 15. CRITIQUE LOGS ─── */}
          <motion.section
            id="critique"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#F59E0B] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                15 // Critique Logs &amp; Stakeholder Stress-Testing
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
              <div className="space-y-1.5">
                <span className="font-mono text-[11px] font-bold text-amber-800 uppercase block">#1 · Engineering Lead</span>
                <h4 className="font-bold text-slate-900">Performance on 100+ Nodes</h4>
                <p className="text-slate-600 leading-relaxed"><strong>Fix:</strong> Implemented canvas virtualization and debounced telemetry rendering.</p>
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-[11px] font-bold text-amber-800 uppercase block">#2 · Product &amp; Risk</span>
                <h4 className="font-bold text-slate-900">Audit Compliance &amp; Ground Truth</h4>
                <p className="text-slate-600 leading-relaxed"><strong>Fix:</strong> Added immutable cryptographic execution receipts.</p>
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-[11px] font-bold text-amber-800 uppercase block">#3 · Operator Feedback</span>
                <h4 className="font-bold text-slate-900">Error Localization Speed</h4>
                <p className="text-slate-600 leading-relaxed"><strong>Fix:</strong> Direct 1-click jump to failing node with inline remediation actions.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 16. ITERATIONS ─── */}
          <motion.section
            id="iterations"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#2563EB] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                16 // 3 Iteration Rounds
              </h2>
            </div>

            <div className="space-y-4 font-mono text-xs text-slate-700">
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-400">Round 1:</span>
                <span className="font-bold text-slate-900">Static Form ➔ Spatial Canvas with Live Nodes</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-400">Round 2:</span>
                <span className="font-bold text-slate-900">Opaque Black-Box ➔ Verifiable Telemetry Anchors</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-400">Round 3:</span>
                <span className="font-bold text-emerald-700">Single API Path ➔ Automated Fallback Engine</span>
              </div>
            </div>
          </motion.section>

          {/* ─── 17. IA TREE & MULTI-PHASE FLOW ─── */}
          <motion.section
            id="final-experience"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#10B981] rounded-full" />
                <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  16 // Information Architecture &amp; System Flow
                </h2>
              </div>
              <span className="font-mono text-xs text-emerald-700 font-bold flex items-center gap-1">
                <Network className="w-3.5 h-3.5" />
                <span>IA Component Tree</span>
              </span>
            </div>

            <div className="space-y-3 font-mono text-xs text-slate-700">
              <div className="font-bold text-slate-900">{project.client} Application Architecture</div>
              <div className="pl-4 border-l-2 border-slate-200 space-y-2">
                <div>
                  <strong className="text-emerald-700 block">Phase 1: Ingestion &amp; Pre-Flight Validation</strong>
                  <div className="text-[11px] text-slate-500 pl-3">
                    ├── Screen 01: Entry &amp; Pre-Flight Check<br />
                    └── Screen 02: Core Spatial Workspace &amp; Telemetry
                  </div>
                </div>
                <div>
                  <strong className="text-blue-700 block">Phase 2: Execution, Diagnostics &amp; Production Deploy</strong>
                  <div className="text-[11px] text-slate-500 pl-3">
                    ├── Screen 03: Automated Data Pipeline &amp; Ingestion<br />
                    ├── Screen 04: Root-Cause Diagnostics &amp; Fallbacks<br />
                    └── Screen 05: Verification, Audit Log &amp; 1-Click Deploy
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 18. FINAL SCREENS SHOWCASE ─── */}
          <motion.section
            id="key-screens"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#2563EB] rounded-full" />
                <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  18 // Redesigned Screens Showcase
                </h2>
              </div>

              {/* Interactive View Mode Switcher */}
              <div className="flex items-center gap-2 font-mono text-xs">
                <button
                  onClick={() => setScreenViewMode("interactive")}
                  className={`px-3 py-1 rounded-full transition-all ${
                    screenViewMode === "interactive"
                      ? "bg-blue-50 text-[#1E40AF] font-bold border border-blue-200"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  ⚡ Interactive View
                </button>
                <button
                  onClick={() => setScreenViewMode("placeholder")}
                  className={`px-3 py-1 rounded-full transition-all ${
                    screenViewMode === "placeholder"
                      ? "bg-slate-900 text-white font-bold"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  🖼️ Mockup View
                </button>
              </div>
            </div>

            {/* Screen Step Navigation Pills */}
            <div className="flex items-center gap-4 border-b border-slate-100 overflow-x-auto pb-1">
              {projectScreens.map((s, idx) => (
                <button
                  key={s.step}
                  onClick={() => setActiveScreenIndex(idx)}
                  className={`pb-2 text-xs font-mono whitespace-nowrap transition-all border-b-2 ${
                    activeScreenIndex === idx ? "border-[#2563EB] text-[#2563EB] font-bold" : "border-transparent text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Screen {s.step}: {s.title}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-emerald-700 font-bold">Screen {projectScreens[activeScreenIndex].step} of 05</span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-500">{projectScreens[activeScreenIndex].timeline}</span>
                </div>

                <h3 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
                  {projectScreens[activeScreenIndex].headline}
                </h3>

                <p className="text-xs font-mono text-blue-700">
                  {projectScreens[activeScreenIndex].url}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {projectScreens[activeScreenIndex].description}
                </p>

                <div className="border-l-2 border-emerald-500 pl-4 space-y-1">
                  <span className="font-mono text-xs font-bold text-emerald-800 uppercase block">What this avoids:</span>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {projectScreens[activeScreenIndex].whatItAvoids}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                {screenViewMode === "placeholder" ? (
                  <div className="relative aspect-[9/14] bg-slate-50 rounded-2xl border border-slate-200 p-8 flex flex-col items-center justify-center text-center group hover:bg-slate-100/70 transition-colors">
                    <ImageIcon className="w-8 h-8 text-slate-400 mb-2" />
                    <span className="text-xs font-mono font-bold text-slate-800 uppercase block">
                      {projectScreens[activeScreenIndex].title} UI Mockup
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 mt-1 block">
                      [Drop Final Figma Screen {projectScreens[activeScreenIndex].step} PNG here]
                    </span>
                  </div>
                ) : (
                  <div className="bg-[#0A101D] p-6 rounded-2xl text-white font-sans border border-slate-800 space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-mono text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                      </div>
                      <span className="text-emerald-400 font-bold truncate max-w-[180px] bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
                        {projectScreens[activeScreenIndex].url}
                      </span>
                      <span>100% ⚡</span>
                    </div>

                    <div className="space-y-4 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-white">{projectScreens[activeScreenIndex].headline}</span>
                        <span className="text-[10px] font-mono text-emerald-400">● Live Preview</span>
                      </div>

                      <div className="p-4 bg-slate-900 border border-slate-700 rounded-2xl space-y-3 font-mono">
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-slate-400">Dynamic Parameter:</span>
                            <span className="text-emerald-400 font-black text-sm">{simSliderValue}% Active</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            step="5"
                            value={simSliderValue}
                            onChange={(e) => setSimSliderValue(Number(e.target.value))}
                            className="w-full accent-emerald-500 cursor-pointer"
                          />
                        </div>

                        <div className="pt-2 border-t border-slate-800 text-slate-300 text-xs">
                          {projectScreens[activeScreenIndex].tags.map((t, ti) => (
                            <span key={ti} className="inline-block mr-2 text-[10px] text-blue-400">
                              #{t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={handleSimulateAction}
                        disabled={simLoading}
                        className="w-full py-2.5 bg-[#2563EB] hover:bg-blue-600 text-white font-bold text-xs rounded-full transition-all flex items-center justify-center gap-2"
                      >
                        {simLoading ? (
                          <>
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span>Simulating Action...</span>
                          </>
                        ) : simStepDone ? (
                          <span>✓ Verified Action Completed</span>
                        ) : (
                          <span>Trigger Interactive Step ➔</span>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.section>

          {/* ─── 19. 12 EDGE CASES STATE MACHINE ─── */}
          <motion.section
            id="edge-cases"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#7C3AED] rounded-full" />
                <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  19 // 12 Edge Cases State Machine
                </h2>
              </div>

              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {(["all", "core", "edge", "recovery"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedEdgeCaseCategory(cat)}
                    className={`px-3 py-1 rounded-full capitalize transition-all ${
                      selectedEdgeCaseCategory === cat ? "bg-slate-900 text-white font-bold" : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              {filteredEdgeCases.map((ec) => (
                <div
                  key={ec.id}
                  onClick={() => setActiveEdgeCaseId(ec.id)}
                  className={`py-2 border-b transition-all cursor-pointer space-y-0.5 ${
                    activeEdgeCaseId === ec.id ? "border-[#2563EB]" : "border-slate-100 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${ec.dot}`} />
                    <span className="font-bold text-slate-900 text-[11px] truncate">{ec.title}</span>
                  </div>
                  <p className="text-slate-500 font-sans text-xs pl-4 leading-relaxed">{ec.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 20. REFLECTION & AI STACK ─── */}
          <motion.section
            id="reflection"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#10B981] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                19 // Reflection &amp; AI Stack
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-6 border-b border-slate-100">
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-400 block uppercase">Project Domain</span>
                <strong className="text-2xl sm:text-3xl font-black text-emerald-600 block truncate">{project.category}</strong>
                <span className="text-xs text-slate-500">{project.year}</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-400 block uppercase">Measured Impact</span>
                <strong className="text-2xl sm:text-3xl font-black text-blue-600 block truncate">{project.impact}</strong>
                <span className="text-xs text-slate-500">Shipped in Production</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-400 block uppercase">Role &amp; Ownership</span>
                <strong className="text-2xl sm:text-3xl font-black text-purple-600 block truncate">{project.role}</strong>
                <span className="text-xs text-slate-500">{project.client}</span>
              </div>
            </div>

            <div className="space-y-4 text-base text-slate-700 leading-relaxed max-w-2xl">
              <p>
                <span className="float-left text-5xl font-black text-slate-900 font-serif pr-3 leading-none -mt-1">
                  T
                </span>
                his project demonstrated the impact of treating complex software not as a sequence of fragmented forms, but as a continuous, transparent operational canvas. By aligning information architecture with genuine user mental models and engineering resilient fallback states, we delivered measurable ROI while preserving high craft.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-3">
                <img
                  src="/yash-logo.png"
                  alt="Yash Ramdas Signature"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
                <div className="space-y-0.5">
                  <strong className="text-slate-900 font-bold block">Yash Ramdas</strong>
                  <span className="text-slate-400 text-[11px]">Senior Product Designer · {project.client} Case Study</span>
                </div>
              </div>
              <StampBadge name="SHIPPED V2" color="green" />
            </div>

            {/* AI Tools Stack */}
            <div className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  FigJam Board · AI Pair Programming Stack
                </span>
                <span className="font-handwriting text-sm text-slate-400">
                  (AI Stack) ✨
                </span>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2"
              >
                <StickyNote color="blue" rotation={-2} title="NotebookLM" content="Synthesized user interviews, technical specs, and competitor benchmarks." />
                <StickyNote color="purple" rotation={3} title="Claude AI" content="Explored edge case state matrices and design token generation." />
                <StickyNote color="green" rotation={-3} title="ChatGPT" content="Stress-tested value proposition and market positioning." />
              </motion.div>
            </div>

            {/* Closing CTAs */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider block">
                  Inspect Design Artifacts
                </span>
                <p className="text-xs text-slate-500">
                  Explore full components, auto-layouts, tokens, and whiteboard sketches.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.figmaLink || "https://www.figma.com"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#0F172A] hover:bg-slate-800 text-white rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-2xs group"
                >
                  <span className="w-2 h-2 rounded-full bg-[#10B981] group-hover:animate-ping" />
                  <span>OPEN FIGMA FILE</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                </a>

                <a
                  href="https://www.figma.com/figjam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-2xs group"
                >
                  <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                  <span>OPEN FIGJAM</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-purple-500 opacity-80" />
                </a>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-mono text-slate-400">
                Product Designer, {project.client} — {project.title}
              </span>
              {onBack && (
                <button
                  onClick={onBack}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs font-bold rounded-lg transition-all self-start sm:self-auto"
                >
                  Back to All Projects ➔
                </button>
              )}
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  );
};
