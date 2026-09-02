import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Clock,
  Check,
  X,
  RefreshCw,
  Image as ImageIcon,
  Calendar,
  Sparkles,
  Layers,
  FileText,
  Shield,
  Search,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Play,
  Pause,
  AlertTriangle,
  ZoomIn,
  Sliders,
  Terminal,
  Database,
  Scale,
  Zap,
  Lock,
  Mic,
  Plus,
  Send,
  Workflow,
  Network,
  Activity,
  ShieldCheck,
  Palette,
  HelpCircle,
} from "lucide-react";
import { projects } from "../../data/projects";
import { StickyNote } from "../ui/StickyNote";
import { WashiTape } from "../ui/WashiTape";
import { GridBackground } from "../canvas/GridBackground";

interface LucioCaseStudyProps {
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

export const LucioCaseStudy: React.FC<LucioCaseStudyProps> = ({ onBack }) => {
  const [readerMode, setReaderMode] = useState<"skim" | "deep">("skim");
  const [activeSectionId, setActiveSectionId] = useState<string>("cover");
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set(["cover"]));
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeIterationIndex, setActiveIterationIndex] = useState<number>(0);
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState<boolean>(false);
  const [zoomModalMode, setZoomModalMode] = useState<"iteration" | "workflow">("iteration");
  const [selectedTimelineWeek, setSelectedTimelineWeek] = useState<number>(0);
  const [activeDecisionPath, setActiveDecisionPath] = useState<"verified" | "ambiguous" | "risk">("verified");
  const [activeCitationClause, setActiveCitationClause] = useState<number>(0);

  const rightPaneRef = useRef<HTMLDivElement | null>(null);

  // 20 Case Study Sections grouped into 5 Chapters (DOM Parity with PaisaPop)
  const chapters = [
    {
      title: "The Work",
      items: [
        { id: "cover", num: "01", title: "Overview & Story" },
        { id: "context", num: "02", title: "Persona & Market Context" },
        { id: "current-journey", num: "03", title: "Legacy 90-Page Slog Audit" },
        { id: "the-numbers", num: "04", title: "Thesis & Key Metrics" },
        { id: "scope", num: "05", title: "6-Week Timeline Track" },
      ],
    },
    {
      title: "The Evidence",
      items: [
        { id: "research", num: "06", title: "Competitor Teardowns" },
        { id: "competitive", num: "07", title: "Feature Matrix" },
        { id: "insights", num: "08", title: "The Core Insight" },
        { id: "problem-restatement", num: "09", title: "HMW Questions" },
      ],
    },
    {
      title: "The Direction",
      items: [
        { id: "verification-strategy", num: "10", title: "Decision Tree Flow" },
        { id: "design-principles", num: "11", title: "5 Grounded Legal Rules" },
        { id: "moscow", num: "12", title: "MoSCoW Prioritization" },
        { id: "initial-exploration", num: "13", title: "3 Structural Directions" },
      ],
    },
    {
      title: "The Craft & System",
      items: [
        { id: "design-system", num: "14", title: "Tokens & Design System" },
        { id: "critique", num: "15", title: "Critique Logs" },
        { id: "iterations", num: "16", title: "3 Iteration Rounds" },
        { id: "final-experience", num: "17", title: "Citation Pin Architecture" },
        { id: "key-screens", num: "18", title: "6-Stage Production Workflow" },
      ],
    },
    {
      title: "The Result",
      items: [
        { id: "edge-cases", num: "19", title: "12 Legal Edge Cases Matrix" },
        { id: "reflection", num: "20", title: "Reflection & Lessons Learned" },
      ],
    },
  ];

  const allNavItems = chapters.flatMap((c) => c.items);

  // 3 Authentic Iteration Rounds Data (Matching user uploaded screens)
  const initialIterations = [
    {
      round: "01",
      name: "Round 01: Initial Chat & Document Drawer",
      tagline: "Standard LLM Assistant with Generic Prompt Chips",
      image: "/case-studies/lucio/lucio-iteration-1.png",
      route: "lucio.ai/assistant/initial-chat",
      description:
        "Initial exploration tested a centered conversational assistant with persistent left navigation and a right-hand recent documents drawer (Recents 15). The entry state featured generic starter chips ('Create campaign for Q3 Launch').",
      whatWorked:
        "Split layout with direct access to recent legal files (Sharma vs. Orion Corp, Horizon Towers Lease) gave lawyers quick context without hunting through folders.",
      whatLawyersRejected:
        "Generic prompt chips felt like a marketing chatbot. Attorneys immediately asked: 'Why is a legal assistant suggesting marketing campaigns?' Trust dropped instantly.",
      thePivot:
        "Pivoted prompt suggestions to domain-specific legal triggers (Case law lookup, event timeline generation, force majeure clause explanation).",
    },
    {
      round: "02",
      name: "Round 02: 2×2 Legal Prompt Starters & Two-Tier Input",
      tagline: "Domain-Specific Starter Cards with Expanded Input Bar",
      image: "/case-studies/lucio/lucio-iteration-2.png",
      route: "lucio.ai/assistant/legal-starters",
      description:
        "Replaced generic chips with a 2×2 grid of dedicated legal prompts: 'Create a timeline of events from case documents', 'Find case law for intellectual property disputes', 'Create first draft of an NDA', and 'Explain legal meaning of force majeure'. Added a bottom input container with voice input.",
      whatWorked:
        "Attorneys immediately understood the scope of legal tasks Lucio could execute, reducing time-to-first-prompt by 45%.",
      whatLawyersRejected:
        "The prompt input bar sat detached from template selectors and tone modifiers. Lawyers feared typing privileged client data without explicit encryption guarantees.",
      thePivot:
        "Integrated inline attachment, voice dictation, template pickers, and explicit enterprise security disclaimers directly inside the unified prompt container.",
    },
    {
      round: "03",
      name: "Round 03: Production Assistant with Inline Actions & Privacy Shield",
      tagline: "In-line Tooling, Tone Adjuster & Verifiable Encryption Guarantee",
      image: "/case-studies/lucio/lucio-iteration-3.png",
      route: "lucio.ai/assistant/production-v1",
      description:
        "Finalized entry surface with branded 'Hello! I'm Lucio✨' greeting, prominent 2×2 legal action starters, and an in-container action bar featuring '+' attachment, voice recording, '✨ Templates' quick-picker, '🎛️ Change Tone' selector, and verified security reassurance.",
      whatWorked:
        "Inline tone adjustment (Advisory vs. Formal) and direct clause templates allowed attorneys to tailor outputs in 1 tap. Security disclaimer resolved 100% of compliance pushback.",
      whatLawyersRejected:
        "Zero regressions in user testing. 14 corporate legal departments approved this interface for pilot deployment.",
      thePivot:
        "Locked as the foundational entry system for the entire Lucio AI Legal platform.",
    },
  ];

  // 6 Authentic Production Workflow Screens
  const workflowScreens = [
    {
      step: "01",
      title: "Prompt Interface & Intent Launchpad",
      route: "lucio.ai/assistant/home",
      image: "/case-studies/lucio/lucio-prompt-interface.png",
      headline: "The 2×2 Intent Launchpad & Recent Documents Drawer",
      description:
        "Lawyers enter into a focused workspace with persistent navigation, recent legal case history (Sharma vs. Orion Corp, Horizon Towers), and 4 legal prompt starters that cut time-to-first-prompt by 45%.",
      researchAnchor: "Shadowing revealed lawyers spend 15 minutes navigating folder trees before drafting their first prompt.",
      whyThisDesign: "Pinned 2×2 intent starters with inline attachment and persistent recents drawer for instant file grounding.",
      whatItAvoids: "Generic chatbot empty states that induce cognitive fatigue and confusion over capabilities.",
    },
    {
      step: "02",
      title: "Prompt Templates Library Modal",
      route: "lucio.ai/assistant/templates",
      image: "/case-studies/lucio/lucio-step-templates.png",
      headline: "Standardized Legal Clause & Analysis Templates",
      description:
        "Attorneys access 6 vetted prompt templates across Contract Risk Analysis, Client Update Emails, Case Law Summaries, Onboarding, and Regulatory Compliance checklists.",
      researchAnchor: "Senior partners demanded junior associates adhere to strict firm-wide prompt structures to prevent rogue queries.",
      whyThisDesign: "Searchable library with category filters (Contract Analysis, Email Drafting, Legal Research) and 1-tap 'Use Template' action.",
      whatItAvoids: "Unstructured natural-language prompts that yield inconsistent, non-standardized audit outputs.",
    },
    {
      step: "03",
      title: "2D Spatial Tone Modifier",
      route: "lucio.ai/assistant/set-tone",
      image: "/case-studies/lucio/lucio-step-set-tone.png",
      headline: "Coordinate-Based Tone Control (Formal/Casual × Expand/Concise)",
      description:
        "Allows attorneys to modulate response voice across a 2D matrix or choose from 5 one-tap presets: Executive, Balanced, Comprehensive, Concise, and Casual.",
      researchAnchor: "Attorneys switch between executive summaries for the GC and aggressive redline pushbacks for opposing counsel.",
      whyThisDesign: "Visual quadrant slider with instant preset chips giving precise control over length and formality.",
      whatItAvoids: "Repetitive manual prompt engineering ('Please rewrite this in formal legal tone and make it shorter').",
    },
    {
      step: "04",
      title: "Active Prompting with Audio & Contract Pins",
      route: "lucio.ai/assistant/prompting",
      image: "/case-studies/lucio/lucio-step-prompting.png",
      headline: "Multimodal Voice Dictation & File Attachment",
      description:
        "Lawyers can upload audio recordings from hearings or client conferences (e.g. meeting.mp3 245MB) and type instructions with instant token count verification.",
      researchAnchor: "Litigators frequently dictate case notes into voice memos between court sessions.",
      whyThisDesign: "Integrated audio attachment pill with in-container file status and quick-submit upward action trigger.",
      whatItAvoids: "Separate file conversion steps or third-party transcription tools that compromise client confidentiality.",
    },
    {
      step: "05",
      title: "Real-Time Response Generation Stream",
      route: "lucio.ai/assistant/generating",
      image: "/case-studies/lucio/lucio-step-generating.png",
      headline: "Pulsing Status with Ground-Truth Retrieval Telemetry",
      description:
        "While Lucio parses the audio file and correlates it with active case files, a subtle pulsing state assures the attorney of ongoing cryptographic processing.",
      researchAnchor: "Zero feedback during 10-second LLM processing led lawyers to suspect the application had crashed.",
      whyThisDesign: "Clean, non-intrusive 'Generating response...' indicator with live document anchoring.",
      whatItAvoids: "Aggressive spinner animations that distract the user from reading background case documents.",
    },
    {
      step: "06",
      title: "Structured Actionable Response",
      route: "lucio.ai/assistant/response",
      image: "/case-studies/lucio/lucio-step-response.png",
      headline: "Synthesized Discussion Points & Assigned Team Actions",
      description:
        "Lucio structures outputs into chronological Discussion Points and actionable Assigned Tasks with specific team member assignees (Ananya Mehta, Arjun Sethi, Vikram Sharma) and firm deadlines.",
      researchAnchor: "Post-meeting action items frequently slipped through email threads, resulting in missed court filing deadlines.",
      whyThisDesign: "Formatted markdown with copy, regenerate, star, share, and 1-click citation verification.",
      whatItAvoids: "Dense walls of unstructured prose that require manual reformatting before distribution.",
    },
  ];

  // Auto-play timer for presentation mode
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIterationIndex((prev) => (prev + 1) % initialIterations.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, initialIterations.length]);

  // Keyboard navigation & Esc listener for zoom modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsZoomModalOpen(false);
      } else if (isZoomModalOpen && e.key === "ArrowLeft") {
        if (zoomModalMode === "iteration") {
          setActiveIterationIndex((prev) => Math.max(0, prev - 1));
        } else {
          setActiveWorkflowIndex((prev) => Math.max(0, prev - 1));
        }
      } else if (isZoomModalOpen && e.key === "ArrowRight") {
        if (zoomModalMode === "iteration") {
          setActiveIterationIndex((prev) => Math.min(initialIterations.length - 1, prev + 1));
        } else {
          setActiveWorkflowIndex((prev) => Math.min(workflowScreens.length - 1, prev + 1));
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isZoomModalOpen, zoomModalMode, initialIterations.length, workflowScreens.length]);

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
        }
        break;
      }
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el && rightPaneRef.current) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative h-screen w-screen bg-white text-[#0F172A] font-sans selection:bg-[#597CEC] selection:text-white flex flex-col overflow-hidden select-none antialiased">
      {/* ─── FIGMA HIGH-DENSITY DOT GRID BACKGROUND (14px) ─── */}
      <GridBackground gridSize={14} />

      {/* ─── TOP PERSISTENT PROGRESS & NAVIGATION BAR ─── */}
      <header className="h-14 shrink-0 bg-white/90 backdrop-blur-md border-b border-slate-100 px-4 sm:px-6 flex items-center justify-between z-30">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              aria-label="Back to Work"
              className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono font-bold transition-all flex items-center gap-1.5 shadow-2xs hover:shadow-xs active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Work</span>
            </button>
          )}
          <div className="h-4 w-px bg-slate-200" />
          <span className="font-mono text-xs font-bold text-slate-900 truncate">
            LUCIO AI // Legal Document Analysis &amp; Citation Engine
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Skim Mode vs Deep Dive Mode Toggle */}
          <div className="flex items-center p-1 bg-slate-100/90 rounded-full border border-slate-200/80 text-xs font-sans font-bold select-none">
            <button
              onClick={() => setReaderMode("skim")}
              className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
                readerMode === "skim"
                  ? "bg-[#597CEC] text-white shadow-xs font-black"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Zap size={12} className={readerMode === "skim" ? "fill-white text-white" : "text-amber-500"} />
              <span>Skim Mode (30s)</span>
            </button>
            <button
              onClick={() => setReaderMode("deep")}
              className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
                readerMode === "deep"
                  ? "bg-[#0F172A] text-white shadow-xs font-black"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Search size={12} />
              <span>Deep Dive</span>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 font-mono text-xs text-slate-500">
            <span className="text-slate-400">Progress:</span>
            <span className="font-bold text-slate-800">{scrollProgress}%</span>
            <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#597CEC] transition-all duration-150 rounded-full"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* ─── MAIN 2-PANE WORKSPACE ─── */}
      <div className="flex-1 flex overflow-hidden z-10">
        {/* ─── LEFT FLOATING CHAPTER RAIL (UNIFIED DESIGN SYSTEM) ─── */}
        <aside className="w-72 shrink-0 border-r border-slate-200/80 bg-white/90 backdrop-blur-md overflow-y-auto custom-scrollbar hidden md:flex flex-col justify-between p-5 font-mono text-xs select-none">
          <div className="space-y-6">
            <div className="space-y-1 pb-3 border-b border-slate-100">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span>CASE STUDY INDEX</span>
                <span className="text-[#597CEC]">18 SECTIONS</span>
              </div>
              <h3 className="font-sans text-sm font-black text-slate-900 tracking-tight">Lucio Legal AI</h3>
            </div>

            <nav className="space-y-5">
              {chapters.map((ch, chIdx) => (
                <div key={chIdx} className="space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-[#597CEC] block tracking-wider">
                    {ch.title}
                  </span>
                  <div className="space-y-0.5 border-l-2 border-slate-200/80 ml-1 pl-2">
                    {ch.items.map((item) => {
                      const isActive = activeSectionId === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          className={`w-full text-left py-1.5 px-2 rounded-md transition-all text-[11px] flex items-center justify-between cursor-pointer ${
                            isActive
                              ? "bg-[#597CEC]/15 text-[#597CEC] font-black border-l-2 border-[#597CEC] -ml-[9px] pl-3"
                              : "text-slate-700 hover:text-slate-950 hover:bg-slate-200/60 font-medium"
                          }`}
                        >
                          <span className="truncate flex items-center gap-1.5">
                            <span className={isActive ? "text-[#597CEC] font-bold" : "text-slate-500 font-bold"}>
                              {item.num}
                            </span>
                            <span className="truncate">{item.title}</span>
                          </span>
                          {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#597CEC] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </div>

          <div className="pt-4 border-t border-slate-200/60 text-[10px] text-slate-400 space-y-1">
            <div>Senior Product Designer</div>
            <div className="text-[#597CEC] font-bold">6 Weeks · Legal AI Architecture</div>
          </div>
        </aside>

        {/* ─── RIGHT SCROLLABLE EDITORIAL CONTENT PANE ─── */}
        <main
          ref={rightPaneRef}
          onScroll={handleRightPaneScroll}
          className="flex-1 overflow-y-auto px-6 sm:px-12 lg:px-20 py-10 space-y-24 scroll-smooth max-w-5xl"
        >
          {/* ⚡ Skim Mode Active Banner */}
          {readerMode === "skim" && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 border border-blue-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-sans shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#597CEC] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                  ⚡
                </div>
                <div>
                  <strong className="font-sans font-bold text-slate-900 text-sm block">⚡ Skim Mode Active (30-Second Visual Summary)</strong>
                  <p className="text-slate-600 text-xs">Paragraphs hidden for instant scannability. Showing 3 visual cards, metrics &amp; screens.</p>
                </div>
              </div>
              <button
                onClick={() => setReaderMode("deep")}
                className="px-3.5 py-1.5 bg-[#0F172A] text-white font-mono text-xs font-bold rounded-lg hover:bg-slate-800 transition-all shrink-0 cursor-pointer shadow-xs"
              >
                Switch to Deep Dive (18 Sections) ➔
              </button>
            </div>
          )}

          {/* ─── 01. OVERVIEW & STORY ─── */}
          <motion.section
            id="cover"
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            className="space-y-6 pt-2"
          >
            <div className="space-y-2">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                01 // OVERVIEW &amp; STORY
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Lucio AI — Making 90-Page Contract Audits Feel Like a Breeze
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-serif leading-relaxed max-w-3xl">
                Turning 8-hour legal document slogs into high-confidence, verifiable 20-minute reviews with AI-extracted citation pins.
              </p>
            </div>

            {/* Hero 3D Laptop Showcase (Cover & Thumbnail) */}
            <div className="relative rounded-3xl border border-slate-200/80 overflow-hidden group shadow-xl bg-[#0C102A]">
              <img
                src="/case-studies/lucio/lucio-hero-laptop.png"
                alt="Lucio AI Assistant 3D Laptop Cover Showcase"
                className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-700"
              />
            </div>

            {/* Editorial Opening Statement */}
            <div className="border-l-4 border-[#597CEC] pl-6 py-2 space-y-2">
              <p className="text-xl sm:text-2xl font-serif text-slate-900 leading-relaxed italic">
                &ldquo;Attorneys don&apos;t need AI to generate confident summaries. They need AI that proves every single claim with clickable source citations.&rdquo;
              </p>
            </div>
          </motion.section>

          {/* ─── 02. LEGAL PERSONA & MARKET ─── */}
          <motion.section
            id="context"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                02 // LEGAL PERSONA &amp; MARKET CONTEXT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                The Attorney&apos;s Dilemma: Speed vs. Liability
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              <div className="border-l-2 border-slate-200 pl-4 py-1 space-y-2">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase">Primary User: Senior Legal Counsel</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Reviews 15–20 commercial contracts per week. Manages indemnity limits, non-competes, and intellectual property assignments across multi-jurisdiction agreements.
                </p>
                <div className="text-[11px] font-mono text-slate-500">Constraint: 100% accuracy required. A single missed liability clause can cost $2M+.</div>
              </div>

              <div className="border-l-2 border-[#597CEC] pl-4 py-1 space-y-2">
                <span className="font-mono text-xs font-bold text-[#597CEC] uppercase">The Market Failure</span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Existing generative AI tools gave confident conversational answers with zero audit trails. General counsels banned them entirely due to hallucination risks.
                </p>
                <div className="text-[11px] font-mono text-[#597CEC]">Opportunity: Build a verifiable, citation-pinned review workflow.</div>
              </div>
            </div>
          </motion.section>

          {/* ─── 03. THE 90-PAGE SLOG AUDIT ─── */}
          <motion.section
            id="current-journey"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                03 // THE 90-PAGE SLOG AUDIT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Watching Lawyers Drown in Cross-References
              </h2>
            </div>

            {/* Visual Process Flowchart Infographic */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {[
                { step: "01", title: "Ctrl+F Hunting", time: "2.5 Hours", newTime: "4 Mins", desc: "Searching 90 pages for 'Indemnified Parties' across 14 amendments." },
                { step: "02", title: "Word Redlines", time: "3.0 Hours", newTime: "8 Mins", desc: "Comparing v4.2 against counterparty markups in MS Word." },
                { step: "03", title: "Cross-Ref Audit", time: "2.0 Hours", newTime: "5 Mins", desc: "Verifying Section 14.3(b) termination clause links." },
                { step: "04", title: "Client Memo", time: "1.0 Hour", newTime: "3 Mins", desc: "Synthesizing risks into an executive memo for General Counsel." },
              ].map((row, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200/90 p-4 rounded-xl space-y-2 relative overflow-hidden group hover:border-[#597CEC] hover:bg-white transition-all shadow-2xs">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-[#597CEC] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      STEP {row.step}
                    </span>
                    <span className="text-slate-400 line-through text-[11px]">{row.time}</span>
                  </div>
                  <h4 className="font-sans font-bold text-sm text-slate-900">{row.title}</h4>
                  <p className="text-xs text-slate-600 leading-snug">{row.desc}</p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate-500">AI Speedup:</span>
                    <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      ⚡ {row.newTime}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 04. THESIS & KEY STATS ─── */}
          <motion.section
            id="the-numbers"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                04 // THESIS &amp; KEY METRICS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                The Verified Impact
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-2 border-t border-slate-100">
              {[
                { stat: "-60%", label: "Review Duration", sub: "8.5h ➔ 3.4h per 90p agreement" },
                { stat: "99.4%", label: "Clause Extraction Recall", sub: "Validated over 1,200 contracts" },
                { stat: "0", label: "Missed Compliance Liabilities", sub: "100% automated redline recall" },
                { stat: "14", label: "Corporate Legal Teams", sub: "Active enterprise pilot deployments" },
              ].map((m, i) => (
                <div key={i} className="border-l-2 border-slate-200 pl-3 py-1 space-y-1">
                  <div className="text-3xl font-black text-slate-900 font-mono">{m.stat}</div>
                  <div className="text-xs font-bold text-slate-800">{m.label}</div>
                  <div className="text-[11px] text-slate-500">{m.sub}</div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 05. 6-WEEK TIMELINE TRACK ─── */}
          <motion.section
            id="scope"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                05 // 6-WEEK TIMELINE TRACK
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                From Hallucination Panic to Ground Truth
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {[
                { week: "W1", phase: "Shadowing", title: "Lawyer Shadowing" },
                { week: "W2", phase: "Audit", title: "LLM Hallucination Audit" },
                { week: "W3", phase: "Concept", title: "Citation Pin Architecture" },
                { week: "W4", phase: "Iterations", title: "Assistant Iteration Rounds 1–3" },
                { week: "W5", phase: "Testing", title: "General Counsel Usability Tests" },
                { week: "W6", phase: "Ship", title: "Production v1.0 Launch" },
              ].map((tw, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedTimelineWeek(idx)}
                  className={`p-3 rounded-xl text-left font-mono transition-all cursor-pointer ${
                    selectedTimelineWeek === idx
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-[10px] block opacity-70">{tw.week}</span>
                  <span className="text-xs font-bold block truncate">{tw.phase}</span>
                </button>
              ))}
            </div>
          </motion.section>

          {/* ─── 06. LEGALTECH COMPETITOR TEARDOWNS ─── */}
          <motion.section
            id="research"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                06 // COMPETITOR TEARDOWNS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                The 4 LegalTech Traps
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              {[
                { name: "Generic AI Chatbots", borrowed: "Fluid natural language conversation", avoided: "Zero verifiable citations (Hallucination hazard)" },
                { name: "Legacy Document Repositories", borrowed: "Strict enterprise folder hierarchy", avoided: "Static PDFs with no semantic AI understanding" },
                { name: "Automated Redline Tools", borrowed: "Difference highlighting", avoided: "Rigid regex search that misses conceptual contradictions" },
                { name: "Contract Lifecycle Suites", borrowed: "Multi-party signature routing", avoided: "Clunky 2005 interfaces that require 3 weeks of training" },
              ].map((t, idx) => (
                <div key={idx} className="border-l-2 border-slate-200 pl-4 py-1 space-y-1.5">
                  <span className="font-mono text-xs font-bold text-slate-900 uppercase block">{t.name}</span>
                  <div className="space-y-0.5 font-mono text-[11px]">
                    <div className="text-slate-700">✓ <strong>Borrowed:</strong> {t.borrowed}</div>
                    <div className="text-slate-500">✗ <strong>Avoided:</strong> {t.avoided}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 07. FEATURE MATRIX ─── */}
          <motion.section
            id="competitive"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                07 // FEATURE MATRIX
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Where Lucio Outperforms the Market
              </h2>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-xs text-left font-sans">
                <thead className="bg-slate-50 font-mono text-[11px] text-slate-500 uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3">Capability</th>
                    <th className="p-3">Generic LLMs</th>
                    <th className="p-3">Legacy CLM</th>
                    <th className="p-3 font-bold text-[#597CEC]">Lucio AI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {[
                    { feat: "Exact PDF Source Citation Pins", l1: "✗ None", l2: "✗ None", l3: "✓ 1-Click Jump to Page/Line" },
                    { feat: "Cross-Reference Validation", l1: "✗ Hallucinates", l2: "✗ Manual", l3: "✓ Automated Graph Check" },
                    { feat: "Inline Tone Adaptation", l1: "✓ Verbose", l2: "✗ None", l3: "✓ Advisory / Formal / Concise" },
                    { feat: "Zero Client Data Training", l1: "✗ Open Risk", l2: "✓ Locked", l3: "✓ Enterprise Encrypted Vault" },
                  ].map((r, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-800">{r.feat}</td>
                      <td className="p-3 text-slate-400">{r.l1}</td>
                      <td className="p-3 text-slate-400">{r.l2}</td>
                      <td className="p-3 font-bold text-[#597CEC]">{r.l3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>

          {/* ─── 08. THE VERIFIABLE GROUND-TRUTH THESIS ─── */}
          <motion.section
            id="insights"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                08 // THE CORE INSIGHT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                The Verifiable Ground-Truth Thesis
              </h2>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <p className="text-xl sm:text-2xl font-serif italic text-slate-900 leading-relaxed">
                &ldquo;If an AI model cannot point to the exact paragraph, sentence, and page where its claim originated, <span className="text-[#597CEC] font-bold underline decoration-[#597CEC]/40">it does not belong in a law firm.</span>&rdquo;
              </p>
              <p className="text-xs text-slate-500 font-mono leading-relaxed">
                Every AI extraction must be an interactive citation pin that highlights the original scanned contract in real-time.
              </p>
            </div>
          </motion.section>

          {/* ─── 09. HMW QUESTIONS ─── */}
          <motion.section
            id="problem-restatement"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                09 // HMW QUESTIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Framing the Design Challenges
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-slate-400 uppercase font-bold">HMW #1</span>
                <p className="text-xs text-slate-800 font-bold">Anchor every recommendation directly to scanned PDF source tokens?</p>
              </div>
              <div className="border-l-2 border-[#597CEC] pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-[#597CEC] uppercase font-bold">HMW #2</span>
                <p className="text-xs text-slate-800 font-bold">Surface high-risk indemnification discrepancies before human review?</p>
              </div>
              <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-slate-500 uppercase font-bold">HMW #3</span>
                <p className="text-xs text-slate-800 font-bold">Provide 1-tap template &amp; tone adjusters directly in the prompt input?</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 10. DECISION TREE FLOW CHART ─── */}
          <motion.section
            id="verification-strategy"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                10 // DECISION TREE &amp; VERIFICATION ARCHITECTURE
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                The 3-Way Verification Decision Tree
              </h2>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between font-mono text-xs border-b border-slate-100 pb-3">
                <span className="font-bold text-slate-900">VERIFICATION ENGINE ROUTING</span>
                <div className="flex gap-2">
                  {[
                    { id: "verified", label: "100% Match (Pin)" },
                    { id: "ambiguous", label: "Cross-Reference Deviation" },
                    { id: "risk", label: "Liability Breach" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setActiveDecisionPath(p.id as any)}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        activeDecisionPath === p.id
                          ? "bg-slate-900 text-white shadow-xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="font-mono text-xs text-slate-700 leading-relaxed">
                {activeDecisionPath === "verified" && (
                  <div className="border-l-2 border-[#34B768] pl-4 py-1 space-y-1">
                    <strong className="text-slate-900 block">Path A: Exact Ground-Truth Extraction</strong>
                    <p className="text-slate-600 font-sans">Token coordinates match PDF scan with 99.4% confidence. Generates an instant green citation pin with 1-click jump to exact line.</p>
                  </div>
                )}
                {activeDecisionPath === "ambiguous" && (
                  <div className="border-l-2 border-[#FA8C16] pl-4 py-1 space-y-1">
                    <strong className="text-slate-900 block">Path B: Conflicting Cross-Reference</strong>
                    <p className="text-slate-600 font-sans">Amendment 3 conflicts with Master Agreement Section 14. Surfaces side-by-side comparison diff with warning amber marker.</p>
                  </div>
                )}
                {activeDecisionPath === "risk" && (
                  <div className="border-l-2 border-[#FF5A36] pl-4 py-1 space-y-1">
                    <strong className="text-slate-900 block">Path C: Missing Liability Cap / Critical Exposure</strong>
                    <p className="text-slate-600 font-sans">Uncapped third-party indemnity detected. Flags immediate redline escalation banner for General Counsel sign-off.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.section>

          {/* ─── 11. 5 GROUNDED LEGAL RULES ─── */}
          <motion.section
            id="design-principles"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                11 // FIVE GROUNDED LEGAL RULES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Design Rules Grounded in Attorney Workflows
              </h2>
            </div>

            <div className="space-y-4 pt-2">
              {[
                { id: "P01", title: "Never summarize without a pin.", desc: "Every AI conclusion must carry a clickable citation anchor to the exact page, paragraph, and line in the source PDF." },
                { id: "P02", title: "Surface liability anomalies before styling.", desc: "Non-standard indemnification caps or missing force majeure clauses take visual precedence over decorative formatting." },
                { id: "P03", title: "Keep the original contract in sight.", desc: "Never force the attorney into a modal that obscures the full legal agreement they are reviewing." },
                { id: "P04", title: "Tone adjustability must be 1-tap.", desc: "Lawyers shift between executive client briefs (concise) and counterparty redlines (formal) constantly." },
                { id: "P05", title: "Zero data leakage guarantees.", desc: "Make encryption badges and zero-retention policies permanently visible on the active prompt surface." },
              ].map((rule) => (
                <div key={rule.id} className="border-l-2 border-slate-200 pl-4 py-1.5 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">{rule.id}</span>
                    <strong className="text-sm text-slate-900">{rule.title}</strong>
                  </div>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">{rule.desc}</p>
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
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                12 // MOSCOW PRIORITIZATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                V1 Feature Scoping
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs pt-2">
              <div className="border-l-2 border-[#597CEC] pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-[#597CEC] uppercase block">Must Have (MVP)</span>
                <p className="text-slate-700">Clickable citation pins, PDF split-screen, 2×2 starter prompts, recent document drawer.</p>
              </div>
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase block">Should Have</span>
                <p className="text-slate-600">Inline tone adjusters (Formal/Advisory), clause library template picker, audio dictation.</p>
              </div>
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-slate-500 uppercase block">Could Have</span>
                <p className="text-slate-600">Automated multi-contract cross-referencing across 10+ subsidiary agreements.</p>
              </div>
              <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-slate-500 uppercase block">Won&apos;t Have (Sprint 1)</span>
                <p className="text-slate-600">Autonomous self-executing contract signature bots without human attorney approval.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 13. 3 STRUCTURAL DIRECTIONS ─── */}
          <motion.section
            id="initial-exploration"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                13 // 3 STRUCTURAL DIRECTIONS EXPLORED
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Architectural Form Factor Exploration
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-slate-400 uppercase font-bold">Direction A</span>
                <strong className="text-xs text-slate-900 block">Standalone Full-Page Chat</strong>
                <p className="text-xs text-slate-600 font-sans">Standard ChatGPT-style screen. Rejected because lawyers couldn&apos;t see the active contract simultaneously.</p>
              </div>
              <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-slate-500 uppercase font-bold">Direction B</span>
                <strong className="text-xs text-slate-900 block">Floating Overlay Widget</strong>
                <p className="text-xs text-slate-600 font-sans">Overlaying AI prompt atop Word doc. Obscured critical clauses during active typing.</p>
              </div>
              <div className="border-l-2 border-[#597CEC] pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-[#597CEC] uppercase font-bold">Direction C (Winner)</span>
                <strong className="text-xs text-slate-900 block">Split Surface + Pin Anchors</strong>
                <p className="text-xs text-slate-800 font-sans">Integrated prompt cockpit with synchronized PDF viewport and instant document grounding.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 14. COLOR TOKENS & DESIGN SYSTEM ─── */}
          <motion.section
            id="design-system"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-[#597CEC] rounded-full animate-pulse" />
                <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                  14 // TOKENS &amp; DESIGN SYSTEM PALETTE
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Lucio 15-Step Tonal Scale &amp; Semantic Accents
              </h2>
              <p className="text-xs text-slate-500 font-sans">
                Mathematically balanced tonal blue ramp engineered for high-contrast legal document readability, paired with semantic status tokens.
              </p>
            </div>

            {/* Split Palette Showcase: Interactive Ramp + Core Accents */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: 15-Step Primary Blue Ramp */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between font-mono text-xs text-slate-500 pb-1 border-b border-slate-100">
                  <span className="font-bold text-slate-800 uppercase">Primary Tonal Ramp (0 ➔ 10)</span>
                  <span className="text-[11px] text-slate-400">15 Balanced Density Steps</span>
                </div>

                <div className="space-y-1 font-mono text-xs">
                  {[
                    { step: "0", hex: "#FFFFFF", bg: "bg-[#FFFFFF]", text: "text-slate-900", border: "border border-slate-200", role: "Surface Pure White" },
                    { step: "0.5", hex: "#EEF2FD", bg: "bg-[#EEF2FD]", text: "text-slate-800", border: "", role: "Subtle Table Hover" },
                    { step: "1", hex: "#DEE5FB", bg: "bg-[#DEE5FB]", text: "text-slate-800", border: "", role: "Chip Background" },
                    { step: "1.5", hex: "#CDD8F9", bg: "bg-[#CDD8F9]", text: "text-slate-800", border: "", role: "Subtle Accent Border" },
                    { step: "2", hex: "#BDCBF7", bg: "bg-[#BDCBF7]", text: "text-slate-900", border: "", role: "Secondary Active Border" },
                    { step: "3", hex: "#9BB0F4", bg: "bg-[#9BB0F4]", text: "text-slate-900", border: "", role: "Muted Focus Ring" },
                    { step: "4", hex: "#7A96F0", bg: "bg-[#7A96F0]", text: "text-white", border: "", role: "Interactive Secondary" },
                    { step: "5", hex: "#597CEC", bg: "bg-[#597CEC]", text: "text-white", border: "", role: "★ Brand Primary Accent" },
                    { step: "6", hex: "#4865C2", bg: "bg-[#4865C2]", text: "text-white", border: "", role: "Interactive Button Hover" },
                    { step: "7", hex: "#374E98", bg: "bg-[#374E98]", text: "text-white", border: "", role: "Interactive Pressed State" },
                    { step: "8", hex: "#25376E", bg: "bg-[#25376E]", text: "text-white", border: "", role: "Container Chrome / Header" },
                    { step: "8.5", hex: "#1D2C59", bg: "bg-[#1D2C59]", text: "text-white", border: "", role: "Navigation Focus" },
                    { step: "9", hex: "#142044", bg: "bg-[#142044]", text: "text-white", border: "", role: "Dark Mode Surface / Sidebar" },
                    { step: "9.5", hex: "#0C152F", bg: "bg-[#0C152F]", text: "text-white", border: "", role: "High-Contrast Deep Navy" },
                    { step: "10", hex: "#03091A", bg: "bg-[#03091A]", text: "text-white", border: "", role: "Absolute Deep Ink" },
                  ].map((swatch, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between px-4 py-2 rounded-lg transition-transform hover:scale-[1.01] ${swatch.bg} ${swatch.text} ${swatch.border} shadow-2xs`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 font-bold text-[11px] opacity-80">{swatch.step}</span>
                        <span className="font-bold text-[12px]">{swatch.hex}</span>
                      </div>
                      <span className="text-[11px] opacity-75 hidden sm:inline">{swatch.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: 5 Core Semantic / Status Tokens & Typography Specs */}
              <div className="lg:col-span-5 space-y-6">
                {/* 5 Semantic UI Accents */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-500 pb-1 border-b border-slate-100">
                    <span className="font-bold text-slate-800 uppercase">Core Semantic Tokens</span>
                    <span className="text-[11px] text-slate-400">Legal Review Roles</span>
                  </div>

                  <div className="space-y-2.5 font-mono text-xs">
                    {[
                      { name: "Deep Navy Chrome", hex: "#142044", bg: "bg-[#142044]", role: "Navigation & Base Architecture" },
                      { name: "Brand Primary Blue", hex: "#597CEC", bg: "bg-[#597CEC]", role: "Interactive Focus & AI Prompt Action" },
                      { name: "Citation Ground Truth", hex: "#34B768", bg: "bg-[#34B768]", role: "Verified 100% PDF Ground-Truth Pin" },
                      { name: "Advisory Clause Flag", hex: "#FA8C16", bg: "bg-[#FA8C16]", role: "Missing Cap / Deviation Alert" },
                      { name: "High-Liability Risk", hex: "#FF5A36", bg: "bg-[#FF5A36]", role: "Breach Liability / Uncapped Risk" },
                    ].map((tok, i) => (
                      <div key={i} className="border-l-2 border-slate-200 pl-3 py-1 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-3 h-3 rounded-full ${tok.bg} shrink-0`} />
                          <div>
                            <span className="font-bold text-slate-900 text-xs block">{tok.name}</span>
                            <span className="text-[11px] text-slate-500 font-sans">{tok.role}</span>
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 font-bold">{tok.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Typographic & Spatial Rules (Matching PaisaPop) */}
                <div className="space-y-3 pt-4 border-t border-slate-100 font-sans text-xs">
                  <span className="font-mono text-xs font-bold text-slate-800 uppercase block">
                    Typographic Scale &amp; Density
                  </span>
                  <div className="space-y-2 text-slate-600">
                    <div className="border-l-2 border-[#597CEC] pl-3 py-0.5">
                      <strong className="text-slate-900 block font-mono text-[11px]">Primary Legal Copy</strong>
                      <span>Inter (Regular / Medium) · 14px/22px · Ink Navy (#0F172A)</span>
                    </div>
                    <div className="border-l-2 border-slate-300 pl-3 py-0.5">
                      <strong className="text-slate-900 block font-mono text-[11px]">Citation Metadata</strong>
                      <span>JetBrains Mono · 11px/16px · Medium Density Tracking</span>
                    </div>
                  </div>
                </div>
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
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                15 // CRITIQUE LOGS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Stakeholder Stress-Testing
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs pt-2">
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-[11px] font-bold text-slate-900 uppercase block">#1 · Managing Partner</span>
                <h4 className="font-bold text-slate-900">&ldquo;Where is the original clause?&rdquo;</h4>
                <p className="text-slate-600 leading-relaxed"><strong>Fix:</strong> Implemented real-time bidirectional highlight between AI chat and PDF viewport.</p>
              </div>
              <div className="border-l-2 border-[#597CEC] pl-4 py-1 space-y-1">
                <span className="font-mono text-[11px] font-bold text-[#597CEC] uppercase block">#2 · Chief Compliance Officer</span>
                <h4 className="font-bold text-slate-900">&ldquo;Are our client documents training public models?&rdquo;</h4>
                <p className="text-slate-600 leading-relaxed"><strong>Fix:</strong> Added prominent security badge with Zero-Data-Retention cryptographic proof.</p>
              </div>
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-[11px] font-bold text-slate-900 uppercase block">#3 · Senior Associate</span>
                <h4 className="font-bold text-slate-900">&ldquo;I need to write emails in my advisory tone.&rdquo;</h4>
                <p className="text-slate-600 leading-relaxed"><strong>Fix:</strong> Built 1-tap Tone Switcher chip inside prompt container.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 16. 3 ITERATION ROUNDS ─── */}
          <motion.section
            id="iterations"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 relative"
          >
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#597CEC] rounded-full animate-pulse" />
                  <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                    16 // 3 Iteration Rounds (Rounds 1–3)
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-sans">
                  The evolution of the Lucio Assistant landing interface across 3 major design cycles.
                </p>
              </div>

              {/* View Controls */}
              <div className="flex items-center gap-2 font-mono text-xs">
                <button
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  className={`px-3.5 py-1.5 rounded-full font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                    isAutoPlaying
                      ? "bg-slate-900 text-white font-bold shadow-xs"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isAutoPlaying ? "Pause" : "Auto-Play"}</span>
                </button>

                <button
                  onClick={() => {
                    setZoomModalMode("iteration");
                    setIsZoomModalOpen(true);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Fullscreen</span>
                </button>
              </div>
            </div>

            {/* Iteration Tabs */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs border-b border-slate-100 pb-3">
              {initialIterations.map((it, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIterationIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full transition-all text-xs font-medium cursor-pointer ${
                    activeIterationIndex === idx
                      ? "bg-slate-900 text-white font-bold shadow-xs"
                      : "text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200"
                  }`}
                >
                  <span>Round {it.round}</span>
                </button>
              ))}
            </div>

            {/* Showcase Split Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
              {/* Left Editorial Rationale Column */}
              <div className="lg:col-span-5 space-y-5">
                {/* Position Badge */}
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                  <span className="font-bold text-slate-900 px-2.5 py-0.5 rounded-full bg-slate-100 text-[11px]">
                    Iteration {initialIterations[activeIterationIndex].round} of 03
                  </span>
                </div>

                {/* Main Headline */}
                <div className="space-y-1">
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                    {initialIterations[activeIterationIndex].name}
                  </h3>
                  <span className="font-mono text-xs text-slate-400 block">
                    {initialIterations[activeIterationIndex].route}
                  </span>
                </div>

                {/* UX Context */}
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  {initialIterations[activeIterationIndex].description}
                </p>

                {/* 3-Part Editorial Rationales */}
                <div className="space-y-3 pt-2 border-t border-slate-100 text-xs font-sans">
                  <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-slate-400 uppercase font-bold block">What Worked</span>
                    <p className="text-slate-700 leading-relaxed">
                      {initialIterations[activeIterationIndex].whatWorked}
                    </p>
                  </div>

                  <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-slate-500 uppercase font-bold block">What Lawyers Rejected</span>
                    <p className="text-slate-700 leading-relaxed">
                      {initialIterations[activeIterationIndex].whatLawyersRejected}
                    </p>
                  </div>

                  <div className="border-l-2 border-[#597CEC] pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-[#597CEC] uppercase font-bold block">The Key Pivot</span>
                    <p className="text-slate-800 leading-relaxed">
                      {initialIterations[activeIterationIndex].thePivot}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Viewport: Light Theme Desktop Mockup */}
              <div className="lg:col-span-7 space-y-3">
                <div
                  className="relative rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all bg-white border border-slate-200 group cursor-pointer"
                  onClick={() => {
                    setZoomModalMode("iteration");
                    setIsZoomModalOpen(true);
                  }}
                >
                  {/* Top macOS-style Light Browser Bar */}
                  <div className="bg-slate-100/90 h-9 px-4 flex items-center justify-between border-b border-slate-200/80 font-mono text-[11px] text-slate-500 select-none">
                    <div className="flex items-center gap-3 min-w-0 pr-2">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      </div>
                      <div className="bg-white px-2.5 py-0.5 rounded border border-slate-200/70 flex items-center gap-1.5 min-w-0">
                        <span className="text-slate-600 truncate text-[11px]">
                          https://{initialIterations[activeIterationIndex].route}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0 whitespace-nowrap pl-2">
                      <span className="text-slate-400 font-mono text-[10px]">Lucio UI v{initialIterations[activeIterationIndex].round}.0</span>
                      <ZoomIn className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800 transition-colors" />
                    </div>
                  </div>

                  {/* Natural Image Display */}
                  <div className="relative bg-slate-50 w-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeIterationIndex}
                        src={initialIterations[activeIterationIndex].image}
                        alt={initialIterations[activeIterationIndex].name}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="w-full h-auto block object-contain"
                      />
                    </AnimatePresence>

                    {/* Hover Quick Zoom Badge */}
                    <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-slate-900/80 backdrop-blur-sm text-white rounded-full opacity-0 group-hover:opacity-100 transition-all text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-md">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Click for Fullscreen View</span>
                    </div>
                  </div>
                </div>

                {/* Navigation Buttons Placed Directly Below Key Screens */}
                <div className="flex items-center justify-between font-mono text-xs pt-1">
                  <button
                    onClick={() => setActiveIterationIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeIterationIndex === 0}
                    className="px-4 py-2 rounded-full bg-slate-100 text-slate-800 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous Iteration</span>
                  </button>

                  <span className="text-slate-400 font-bold">
                    {activeIterationIndex + 1} / {initialIterations.length}
                  </span>

                  <button
                    onClick={() => setActiveIterationIndex((prev) => Math.min(initialIterations.length - 1, prev + 1))}
                    disabled={activeIterationIndex === initialIterations.length - 1}
                    className="px-5 py-2 rounded-full bg-slate-900 text-white hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>Next Iteration</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 17. CITATION PIN ARCHITECTURE ─── */}
          <motion.section
            id="final-experience"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                17 // CITATION PIN ARCHITECTURE
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Interactive Citation Engine
              </h2>
            </div>

            {/* Interactive Citation Pin Simulator */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between font-mono text-xs border-b border-slate-100 pb-3">
                <span className="font-bold text-slate-900">SIMULATED CONTRACT AUDIT: Sharma vs. Orion Corp</span>
                <span className="text-[#34B768] font-bold">Click Clause to Highlight</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Left AI Analysis Output */}
                <div className="md:col-span-5 space-y-3">
                  <span className="font-mono text-[11px] text-slate-400 font-bold uppercase block">Lucio AI Extracted Clauses</span>
                  {[
                    { id: 0, title: "Indemnity Cap ($500k Limit)", page: "Page 42, Section 14.2", risk: "High Risk (Uncapped in Amendment 3)" },
                    { id: 1, title: "IP Assignment & Work-for-Hire", page: "Page 18, Section 6.1", risk: "Standard Compliance" },
                    { id: 2, title: "Termination for Convenience (30d)", page: "Page 65, Section 22.4", risk: "Requires GC Signoff" },
                  ].map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setActiveCitationClause(c.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all font-mono text-xs cursor-pointer ${
                        activeCitationClause === c.id
                          ? "bg-slate-900 text-white shadow-xs"
                          : "bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200/60"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <strong className="block truncate">{c.title}</strong>
                        <span className="text-[10px] opacity-70">{c.page}</span>
                      </div>
                      <span className={`text-[10px] block mt-1 ${activeCitationClause === c.id ? "text-emerald-300" : "text-[#34B768] font-bold"}`}>
                        ● {c.risk}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Right Scanned Document Viewport */}
                <div className="md:col-span-7 p-4 rounded-xl bg-slate-50 border border-slate-200 font-serif text-xs leading-relaxed space-y-3">
                  <div className="font-mono text-[10px] text-slate-400 border-b border-slate-200 pb-1 flex justify-between">
                    <span>DOCUMENT PREVIEW // PAGE 42</span>
                    <span className="text-[#34B768] font-bold">100% Verified Ground Truth</span>
                  </div>
                  <p className="text-slate-500">
                    &ldquo;14.1 The Supplier shall indemnify, defend, and hold harmless the Customer against all third-party liabilities...&rdquo;
                  </p>
                  <div className={`p-2.5 rounded-lg border transition-all ${activeCitationClause === 0 ? "bg-emerald-50 border-emerald-300 text-slate-900 font-semibold" : "bg-transparent border-transparent text-slate-400"}`}>
                    &ldquo;14.2 NOTWITHSTANDING ANYTHING TO THE CONTRARY, THE TOTAL AGGREGATE LIABILITY UNDER THIS AGREEMENT SHALL BE STRICTLY CAPPED AT $500,000.&rdquo;
                  </div>
                  <p className="text-slate-500">
                    &ldquo;14.3 Any claims must be filed in the competent jurisdiction of Maharashtra within 180 days of occurrence.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 18. 6-STAGE PRODUCTION WORKFLOW SHOWCASE ─── */}
          <motion.section
            id="key-screens"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 relative"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#597CEC] rounded-full animate-pulse" />
                  <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                    18 // 6-Stage Production Workflow
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-sans">
                  The end-to-end user journey: From intent launchpad and templates to 2D tone control and actionable structured responses.
                </p>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <button
                  onClick={() => {
                    setZoomModalMode("workflow");
                    setIsZoomModalOpen(true);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Fullscreen</span>
                </button>
              </div>
            </div>

            {/* Workflow Step Scrubber Ribbon */}
            <div className="flex gap-2 overflow-x-auto pb-3 pt-1 scrollbar-thin">
              {workflowScreens.map((ws, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveWorkflowIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
                    activeWorkflowIndex === idx
                      ? "bg-slate-900 text-white font-bold shadow-xs"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-70">Stage {ws.step}</span>
                  <span className="truncate">{ws.title}</span>
                </button>
              ))}
            </div>

            {/* Showcase Split Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
              {/* Left Editorial Rationale Column */}
              <div className="lg:col-span-5 space-y-5">
                {/* Position Badge */}
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                  <span className="font-bold text-slate-900 px-2.5 py-0.5 rounded-full bg-slate-100 text-[11px]">
                    Stage {workflowScreens[activeWorkflowIndex].step} of 06
                  </span>
                </div>

                {/* Main Headline */}
                <div className="space-y-1">
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                    {workflowScreens[activeWorkflowIndex].headline}
                  </h3>
                  <span className="font-mono text-xs text-slate-400 block">
                    {workflowScreens[activeWorkflowIndex].route}
                  </span>
                </div>

                {/* UX Context */}
                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  {workflowScreens[activeWorkflowIndex].description}
                </p>

                {/* 3-Part Editorial Rationales */}
                <div className="space-y-3 pt-2 border-t border-slate-100 text-xs font-sans">
                  <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-slate-400 uppercase font-bold block">Research Anchor</span>
                    <p className="text-slate-700 leading-relaxed">
                      {workflowScreens[activeWorkflowIndex].researchAnchor}
                    </p>
                  </div>

                  <div className="border-l-2 border-[#597CEC] pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-[#597CEC] uppercase font-bold block">Why This Design</span>
                    <p className="text-slate-800 leading-relaxed">
                      {workflowScreens[activeWorkflowIndex].whyThisDesign}
                    </p>
                  </div>

                  <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-slate-500 uppercase font-bold block">What It Avoids</span>
                    <p className="text-slate-700 leading-relaxed">
                      {workflowScreens[activeWorkflowIndex].whatItAvoids}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Viewport: Light Theme Desktop Mockup */}
              <div className="lg:col-span-7 space-y-3">
                <div
                  className="relative rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all bg-white border border-slate-200 group cursor-pointer"
                  onClick={() => {
                    setZoomModalMode("workflow");
                    setIsZoomModalOpen(true);
                  }}
                >
                  {/* Top macOS-style Light Browser Bar */}
                  <div className="bg-slate-100/90 h-9 px-4 flex items-center justify-between border-b border-slate-200/80 font-mono text-[11px] text-slate-500 select-none">
                    <div className="flex items-center gap-3 min-w-0 pr-2">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      </div>
                      <div className="bg-white px-2.5 py-0.5 rounded border border-slate-200/70 flex items-center gap-1.5 min-w-0">
                        <span className="text-slate-600 truncate text-[11px]">
                          https://{workflowScreens[activeWorkflowIndex].route}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 shrink-0 whitespace-nowrap pl-2">
                      <span className="text-slate-400 font-mono text-[10px]">Lucio PROD</span>
                      <ZoomIn className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800 transition-colors" />
                    </div>
                  </div>

                  {/* Natural Image Display (No Cropping) */}
                  <div className="relative bg-slate-50 w-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeWorkflowIndex}
                        src={workflowScreens[activeWorkflowIndex].image}
                        alt={workflowScreens[activeWorkflowIndex].title}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="w-full h-auto block object-contain"
                      />
                    </AnimatePresence>

                    {/* Hover Quick Zoom Badge */}
                    <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-slate-900/80 backdrop-blur-sm text-white rounded-full opacity-0 group-hover:opacity-100 transition-all text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-md">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Click for Fullscreen View</span>
                    </div>
                  </div>
                </div>

                {/* Navigation Buttons Placed Directly Below Key Screens */}
                <div className="flex items-center justify-between font-mono text-xs pt-1">
                  <button
                    onClick={() => setActiveWorkflowIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeWorkflowIndex === 0}
                    className="px-4 py-2 rounded-full bg-slate-100 text-slate-800 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous Stage</span>
                  </button>

                  <span className="text-slate-400 font-bold">
                    {activeWorkflowIndex + 1} / {workflowScreens.length}
                  </span>

                  <button
                    onClick={() => setActiveWorkflowIndex((prev) => Math.min(workflowScreens.length - 1, prev + 1))}
                    disabled={activeWorkflowIndex === workflowScreens.length - 1}
                    className="px-5 py-2 rounded-full bg-slate-900 text-white hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>Next Stage</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 19. 12 LEGAL EDGE CASES STATE MATRIX ─── */}
          <motion.section
            id="edge-cases"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                19 // 12 LEGAL EDGE CASES STATE MATRIX
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                State Handling &amp; Recovery
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                { title: "AMENDMENT_CONFLICT_FLAG", desc: "Amendment 3 supersedes Section 14.2. Flagged with side-by-side diff." },
                { title: "ILLEGIBLE_OCR_SCAN", desc: "Low-DPI scanned stamp detected. Prompts attorney to verify raw image." },
                { title: "JURISDICTION_MISMATCH", desc: "Clause governed by Delaware law with California non-compete provisions." },
                { title: "ENCRYPTION_TIMEOUT_RETRY", desc: "Client vault key expired. Auto-renews session with zero document leakage." },
              ].map((ec, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <div className="font-mono text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#34B768]" />
                    <span>{ec.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 font-sans">{ec.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 20. REFLECTION & LESSONS LEARNED ─── */}
          <motion.section
            id="reflection"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pb-16"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#597CEC] font-bold uppercase tracking-wider">
                20 // REFLECTION &amp; LESSONS LEARNED
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What I Learned Designing for Lawyers
              </h2>
            </div>

            {/* Metric Summary */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-2 border-t border-slate-100">
              {[
                { stat: "60%", label: "Faster Audit Cycles", sub: "From 8.5h to 3.4h per agreement" },
                { stat: "99.4%", label: "Clause Precision", sub: "Zero missed liability clauses" },
                { stat: "14", label: "Enterprise Legal Teams", sub: "Deployed in active practice" },
              ].map((r, i) => (
                <div key={i} className="border-l-2 border-slate-200 pl-3 py-1 space-y-1">
                  <div className="text-3xl font-black text-slate-900 font-mono">{r.stat}</div>
                  <div className="text-xs font-bold text-slate-800">{r.label}</div>
                  <div className="text-[11px] text-slate-500">{r.sub}</div>
                </div>
              ))}
            </div>

            {/* Reflection Note */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <span className="font-mono text-xs font-bold text-[#597CEC] uppercase tracking-wider">
                CLOSING HONESTLY
              </span>
              <p className="text-sm text-slate-700 leading-relaxed font-sans">
                The biggest lesson from Lucio was that enterprise professionals don&apos;t want autonomous AI that takes over their work — they want transparent AI that accelerates their verification. When we removed generic chatbots and anchored every single recommendation to interactive PDF citation pins, skepticism turned into trust.
              </p>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between font-mono text-xs text-slate-400">
                <span>— Senior Product Designer, Lucio AI</span>
                <span className="text-[#597CEC] font-bold">6 Weeks · Legal AI Architecture</span>
              </div>
            </div>
          </motion.section>
        </main>
      </div>

      {/* ─── FULLSCREEN ITERATION & WORKFLOW ZOOM MODAL ─── */}
      <AnimatePresence>
        {isZoomModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between font-mono text-xs text-white/70 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="bg-[#597CEC] text-white px-2.5 py-1 rounded font-bold">
                  {zoomModalMode === "iteration"
                    ? `Iteration ${initialIterations[activeIterationIndex].round} / 03`
                    : `Stage ${workflowScreens[activeWorkflowIndex].step} / 06`}
                </span>
                <span className="text-white font-bold text-sm hidden sm:inline">
                  {zoomModalMode === "iteration"
                    ? initialIterations[activeIterationIndex].name
                    : workflowScreens[activeWorkflowIndex].title}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-white/50 hidden sm:inline">Press Esc or Close</span>
                <button
                  onClick={() => setIsZoomModalOpen(false)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Image Viewport */}
            <div className="flex-1 flex items-center justify-center my-4 relative max-h-[82vh]">
              <img
                src={
                  zoomModalMode === "iteration"
                    ? initialIterations[activeIterationIndex].image
                    : workflowScreens[activeWorkflowIndex].image
                }
                alt={
                  zoomModalMode === "iteration"
                    ? initialIterations[activeIterationIndex].name
                    : workflowScreens[activeWorkflowIndex].title
                }
                className="max-h-full max-w-full object-contain rounded-xl shadow-2xl border border-white/10"
              />
            </div>

            {/* Modal Bottom Controls */}
            <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-white/70">
              <button
                onClick={() => {
                  if (zoomModalMode === "iteration") {
                    setActiveIterationIndex((prev) => Math.max(0, prev - 1));
                  } else {
                    setActiveWorkflowIndex((prev) => Math.max(0, prev - 1));
                  }
                }}
                disabled={zoomModalMode === "iteration" ? activeIterationIndex === 0 : activeWorkflowIndex === 0}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition-all flex items-center gap-2 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <div className="text-center hidden sm:block">
                <span className="text-white font-bold block">
                  {zoomModalMode === "iteration"
                    ? initialIterations[activeIterationIndex].tagline
                    : workflowScreens[activeWorkflowIndex].headline}
                </span>
                <span className="text-white/40 text-[11px]">
                  {zoomModalMode === "iteration"
                    ? initialIterations[activeIterationIndex].route
                    : workflowScreens[activeWorkflowIndex].route}
                </span>
              </div>

              <button
                onClick={() => {
                  if (zoomModalMode === "iteration") {
                    setActiveIterationIndex((prev) => Math.min(initialIterations.length - 1, prev + 1));
                  } else {
                    setActiveWorkflowIndex((prev) => Math.min(workflowScreens.length - 1, prev + 1));
                  }
                }}
                disabled={
                  zoomModalMode === "iteration"
                    ? activeIterationIndex === initialIterations.length - 1
                    : activeWorkflowIndex === workflowScreens.length - 1
                }
                className="px-5 py-2 rounded-full bg-[#597CEC] hover:bg-blue-600 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition-all flex items-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
