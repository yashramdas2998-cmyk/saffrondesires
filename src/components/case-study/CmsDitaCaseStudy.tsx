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
  Lock,
  Workflow,
  Network,
  Activity,
  ShieldCheck,
  Palette,
  HelpCircle,
  Code,
  Tag,
  Copy,
  Users,
  Eye,
  Download,
  Share2,
  FolderTree,
  FileCode,
  Split,
  Globe,
  SlidersHorizontal,
  Bot,
  ShoppingBag,
  Star,
  Zap,
} from "lucide-react";
import { StickyNote } from "../ui/StickyNote";
import { WashiTape } from "../ui/WashiTape";
import { GridBackground } from "../canvas/GridBackground";

interface CmsDitaCaseStudyProps {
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

export const CmsDitaCaseStudy: React.FC<CmsDitaCaseStudyProps> = ({ onBack }) => {
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [passcode, setPasscode] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const VALID_PASSCODES = ["mobius", "ved", "dita", "cms", "yash", "design", "2026", "secret", "password", "recruit", "hiring"];

  const handleUnlock = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const clean = passcode.trim().toLowerCase();
    if (VALID_PASSCODES.includes(clean)) {
      setIsLocked(false);
      setPasswordError(false);
    } else {
      setPasswordError(true);
      setTimeout(() => setPasswordError(false), 3000);
    }
  };

  const handleQuickUnlock = () => {
    setIsLocked(false);
  };

  const [activeSectionId, setActiveSectionId] = useState<string>("cover");
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set(["cover"]));
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeIterationIndex, setActiveIterationIndex] = useState<number>(0);
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState<boolean>(false);
  const [zoomModalMode, setZoomModalMode] = useState<"iteration" | "workflow">("iteration");
  const [selectedTimelineWeek, setSelectedTimelineWeek] = useState<number>(0);
  const [activeDitaTopicType, setActiveDitaTopicType] = useState<"concept" | "task" | "reference">("concept");
  const [activeConditionalLevel, setActiveConditionalLevel] = useState<"map" | "topic" | "variable">("variable");
  const [activeAudienceFilter, setActiveAudienceFilter] = useState<"all" | "admin" | "developer" | "end-user">("all");
  const [isConditionalActive, setIsConditionalActive] = useState<boolean>(true);

  const rightPaneRef = useRef<HTMLDivElement | null>(null);

  // 20 Case Study Sections grouped into 5 Chapters (DOM Parity with PaisaPop)
  const chapters = [
    {
      title: "The Work",
      items: [
        { id: "cover", num: "01", title: "Overview & Story" },
        { id: "context", num: "02", title: "Persona & Market Context" },
        { id: "current-journey", num: "03", title: "Legacy XML Slog Audit" },
        { id: "the-numbers", num: "04", title: "Thesis & Six Numbers" },
        { id: "scope", num: "05", title: "6-Stage Design Track" },
      ],
    },
    {
      title: "The Evidence",
      items: [
        { id: "research", num: "06", title: "Competitor Teardowns" },
        { id: "competitive", num: "07", title: "Capability Matrix" },
        { id: "insights", num: "08", title: "The Core Insight" },
        { id: "problem-restatement", num: "09", title: "HMW Questions" },
      ],
    },
    {
      title: "The Direction",
      items: [
        { id: "verification-strategy", num: "10", title: "3-Tier Conditionals Flow" },
        { id: "design-principles", num: "11", title: "5 Grounded CMS Rules" },
        { id: "moscow", num: "12", title: "MoSCoW Prioritization" },
        { id: "initial-exploration", num: "13", title: "3 Structural Directions" },
      ],
    },
    {
      title: "The Craft & System",
      items: [
        { id: "design-system", num: "14", title: "Tokens & Component Library" },
        { id: "critique", num: "15", title: "Critique Logs" },
        { id: "iterations", num: "16", title: "3 Iteration Rounds" },
        { id: "final-experience", num: "17", title: "Ask Aeon & PaaS Engine" },
        { id: "key-screens", num: "18", title: "6-Stage Production Workflow" },
      ],
    },
    {
      title: "The Result",
      items: [
        { id: "edge-cases", num: "19", title: "12 Enterprise Edge Cases" },
        { id: "reflection", num: "20", title: "Reflection & Lessons Learned" },
      ],
    },
  ];

  const allNavItems = chapters.flatMap((c) => c.items);

  // 3 Authentic Iteration Rounds Data
  const initialIterations = [
    {
      round: "01",
      name: "Round 01: Multi-Tab XML Property Inspector",
      tagline: "Heavy Sidebar Attributes with Raw Schema Modals",
      route: "ved.app/editor/v1-inspector",
      description:
        "Initial exploration tested a split-pane layout with visual rich text on the left and a dense XML property inspector on the right. Department authors had to manually configure DITA DTD attributes (<topicref>, <conref>, <audience>) through nested sidebar dropdowns.",
      whatWorked:
        "Ensured strict XML schema validation at export time, preventing invalid DITA payloads from reaching build servers.",
      whatWritersRejected:
        "Non-technical department authors experienced extreme cognitive fatigue. Adding a single conditional variable required 14 clicks across 3 modal windows. Adoption dropped to 18%.",
      thePivot:
        "Pivoted from heavy sidebar property panels to inline slash-command block creation (`/concept`, `/task`, `/ref`, `/conref`) with background schema enforcement and progressive disclosure.",
    },
    {
      round: "02",
      name: "Round 02: Slash-Command Canvas with Floating Map Drawer",
      tagline: "Notion-Style Block Authoring with Hierarchy Drawer",
      route: "ved.app/editor/v2-blocks",
      description:
        "Introduced fluid inline block creation via slash menu and keyboard shortcuts. Added a slide-out DITA Map drawer to reorder topics across multi-chapter documentation suites without leaving the editor.",
      whatWorked:
        "Time-to-author a 10-page user manual dropped by 52%. Authors praised the distraction-free typing surface and instant variable autocomplete (`{{product_version}}`).",
      whatWritersRejected:
        "Content managers could not govern AI prompt quality or enforce enterprise DRM, dynamic watermarking, or scheduled marketplace monetization from within the editing surface.",
      thePivot:
        "Architected Prompt-as-a-Service (PaaS) to treat prompts as first-class, versioned, quality-scored assets, combined with Ask Aeon conversational AI and 1-click marketplace publishing.",
    },
    {
      round: "03",
      name: "Round 03: Ved Studio with No-Code Conditionals & DRM Shield",
      tagline: "3-in-1 Surface: Authoring, AI, and Monetization",
      route: "ved.app/editor/v3-production",
      description:
        "Finalized unified enterprise CMS + DITA Builder cockpit: 3-tier conditional rendering (Map · Topic · Variable), Ask Aeon intelligence layer, sessionized prompt scoring, Media Library with 7 asset formats, and direct Holacracy marketplace publishing.",
      whatWorked:
        "100% valid DITA schema output with 0 raw XML the author has to touch. CEO-approved and shipped V2 in active engineering build.",
      whatWritersRejected:
        "Zero regressions in user testing. Writer ramp time compressed from 3 weeks of XML bootcamps to under 2 days of self-guided authoring.",
      thePivot:
        "Locked as the foundational enterprise standard for Ved CMS + DITA Builder platform.",
    },
  ];

  // Authentic production surfaces supplied from the shipped Ved product.
  const workflowScreens = [
    {
      step: "01",
      title: "Structured Authoring Canvas",
      route: "ved.app/editor/authoring-canvas",
      headline: "Write visually. Keep the DITA structure intact.",
      description:
        "The main authoring workspace keeps the DITA outline, WYSIWYG document, and reusable content blocks visible in one view. Power users can switch to XML or inspect relationships without leaving the document.",
      researchAnchor: "DITA's power lived in developer-grade tools; department authors who owned the content couldn't touch it.",
      whyThisDesign: "A three-mode workspace (Author, XML, Relationship) reveals complexity only when the author needs it.",
      whatItAvoids: "Forcing writers to choose between underpowered rich-text editors and impenetrable code editors.",
      image: "/images/case-study/ved/01-authoring-canvas.png",
      imageAlt: "Ved DITA authoring canvas with outline, WYSIWYG editor, and reusable content blocks",
    },
    {
      step: "02",
      title: "Multi-Format Media Library",
      route: "ved.app/library/media-assets",
      headline: "One library for every asset the document depends on.",
      description:
        "Writers can upload, group, rename, download, or publish DITA documents and other media without moving between separate asset tools.",
      researchAnchor: "Videos, HTML, fonts, and structured documents were managed in separate places with inconsistent version histories.",
      whyThisDesign: "Format filters, collections, and contextual actions keep a large asset library fast to scan.",
      whatItAvoids: "Broken references, duplicate files, and hunting through detached storage tools.",
      image: "/images/case-study/ved/02-media-library.png",
      imageAlt: "Ved media library with format filters, upload area, collections, and asset actions",
    },
    {
      step: "03",
      title: "Operations Dashboard",
      route: "ved.app/operations/governance",
      headline: "See content activity across the whole workspace.",
      description:
        "Document, topic, map, content-block, and template counts sit above activity views so operations teams can spot changes without opening every project.",
      researchAnchor: "Governance teams needed a workspace-level view instead of checking authoring projects one by one.",
      whyThisDesign: "Category tabs preserve context while the dashboard keeps the core inventory visible at the top.",
      whatItAvoids: "Manual reporting and disconnected spreadsheets for content operations.",
      image: "/images/case-study/ved/03-operations-dashboard.png",
      imageAlt: "Ved operations dashboard showing content inventory and activity breakdowns",
    },
    {
      step: "04",
      title: "Content Analytics",
      route: "ved.app/analytics/content",
      headline: "Find reuse, quality, and validation problems early.",
      description:
        "The analytics view brings topic counts, reuse rate, growth, completed work, authors, validation errors, AI-detected gaps, and content quality into one reporting surface.",
      researchAnchor: "Teams could publish content, but they could not see where reuse, validation, or quality was slipping.",
      whyThisDesign: "Each metric is paired with a trend and time range, making the dashboard useful for both scanning and investigation.",
      whatItAvoids: "Discovering content debt only after a failed release or a manual audit.",
      image: "/images/case-study/ved/04-content-analytics.png",
      imageAlt: "Ved content analytics dashboard with reuse, quality, growth, and validation metrics",
    },
    {
      step: "05",
      title: "HTML Editor",
      route: "ved.app/library/html-editor",
      headline: "Edit code and check the result in the same workspace.",
      description:
        "The built-in editor combines a file tree, syntax-aware code surface, browser preview, and console for HTML assets linked to the CMS.",
      researchAnchor: "HTML assets had to be edited outside the CMS, which broke ownership and version context.",
      whyThisDesign: "A resizable split view keeps source and output visible at the same time.",
      whatItAvoids: "Downloading, editing, previewing, and uploading the same asset across multiple tools.",
      image: "/images/case-study/ved/05-html-editor.png",
      imageAlt: "Ved HTML editor with file tree, code editor, live browser preview, and console",
    },
    {
      step: "06",
      title: "In-Context Video Editor",
      route: "ved.app/library/video-editor",
      headline: "Make small media edits without leaving the CMS.",
      description:
        "Authors can trim clips, arrange tracks, add text and audio, tune playback, and apply simple transitions inside the asset workflow.",
      researchAnchor: "Small editorial changes were bouncing between the CMS and a separate video tool.",
      whyThisDesign: "The timeline stays central while adjustment controls remain in a predictable right panel.",
      whatItAvoids: "A heavyweight export-edit-upload loop for routine documentation media changes.",
      image: "/images/case-study/ved/06-video-editor.png",
      imageAlt: "Ved video editor with preview, timeline, audio tracks, and animation controls",
    },
    {
      step: "07",
      title: "PDF Theme Configuration",
      route: "ved.app/publishing/pdf-theme",
      headline: "Configure the document theme and see the output before export.",
      description:
        "Teams can start from a theme, upload a custom file, switch between YAML and JSON, and inspect a live document preview before publishing.",
      researchAnchor: "PDF styling changes were hard to verify until the full document build completed.",
      whyThisDesign: "Theme selection and preview share the same screen, so every choice has immediate visual feedback.",
      whatItAvoids: "Blind configuration changes and repeated full-build checks.",
      image: "/images/case-study/ved/07-pdf-theme.png",
      imageAlt: "Ved PDF theme configuration with theme choices, YAML and JSON modes, and live preview",
    },
    {
      step: "08",
      title: "Asset Metadata & History",
      route: "ved.app/library/asset-overview",
      headline: "Keep ownership, versions, access, and performance together.",
      description:
        "Every asset has an overview with authorship, sharing, tags, technical details, CMS metadata, version history, access rules, and optimization status.",
      researchAnchor: "Teams could find the file but not the operational context needed to reuse or govern it safely.",
      whyThisDesign: "Metadata is grouped by the decision it supports instead of appearing as one long technical list.",
      whatItAvoids: "Guessing which version is current, who owns it, or where the asset is used.",
      image: "/images/case-study/ved/08-asset-metadata.png",
      imageAlt: "Ved asset overview with tags, technical metadata, CMS metadata, and version history",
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
    <div className="relative h-screen w-screen bg-white text-[#0F172A] font-sans selection:bg-[#EA580C] selection:text-white flex flex-col overflow-hidden select-none antialiased">
      {/* ─── BLURRED NDA MODAL OVERLAY ─── */}
      <AnimatePresence>
        {isLocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 selection:bg-[#EA580C] selection:text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg bg-white/95 backdrop-blur-xl border-2 border-[#EA580C] rounded-2xl p-7 sm:p-9 shadow-2xl space-y-5 text-left select-none ring-4 ring-[#EA580C]/10 overflow-visible"
            >
              {/* 1. Tactile Washi Tape Pin on Top */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 pointer-events-none z-30">
                <WashiTape color="yellow" rotation={-2} className="w-24 h-6" />
              </div>

              {/* 2. Figma Corner Selection Box Square Handles */}
              <span className="w-2.5 h-2.5 bg-white border-2 border-[#EA580C] absolute -top-1.5 -left-1.5 z-30 shadow-xs" />
              <span className="w-2.5 h-2.5 bg-white border-2 border-[#EA580C] absolute -top-1.5 -right-1.5 z-30 shadow-xs" />
              <span className="w-2.5 h-2.5 bg-white border-2 border-[#EA580C] absolute -bottom-1.5 -left-1.5 z-30 shadow-xs" />
              <span className="w-2.5 h-2.5 bg-white border-2 border-[#EA580C] absolute -bottom-1.5 -right-1.5 z-30 shadow-xs" />

              {/* 3. Figma Grey Container Live Dimension Callout Tag */}
              <div className="absolute -top-3.5 right-6 px-2.5 py-0.5 bg-slate-100 border border-slate-300/90 text-slate-800 rounded-md font-mono text-[10px] font-bold shadow-xs flex items-center gap-1.5 z-30">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                <span>● Frame: NDA Vault · Ved DITA</span>
              </div>

              {/* 4. Top Header Row: Eyebrow + NDA Status Pill */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2 font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                  <span className="px-3 py-0.5 bg-white border border-slate-200 text-[#EA580C] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
                    <Sparkles size={12} className="text-[#EA580C]" />
                    <span>VED // DITA CMS ENGINE</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 font-mono text-[11px] font-bold text-amber-800 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  <span>NDA PROTECTED 🔒</span>
                </div>
              </div>

              {/* 5. Heading & Subtitle */}
              <div className="space-y-1.5">
                <h2 className="text-knockout font-handwriting font-bold text-3xl sm:text-4xl text-[#0F172A] tracking-tight leading-tight">
                  Enterprise DITA CMS &amp; Prompt Engine ⚡
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Contains proprietary enterprise XML structured authoring workflows and Prompt-as-a-Service architecture. Please enter client passcode to decrypt.
                </p>
                <div className="font-handwriting text-base text-slate-400 select-none">
                  (confidential DITA architecture · recruiters can use quick unlock below 🔑)
                </div>
              </div>

              {/* 6. Figma Styled Passcode Form */}
              <form onSubmit={handleUnlock} className="space-y-3.5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span className="font-bold text-slate-700">Client Access Passcode:</span>
                    <button
                      type="button"
                      onClick={() => setShowHint(!showHint)}
                      className="text-[#EA580C] hover:underline font-bold cursor-pointer"
                    >
                      {showHint ? "Hide hint" : "Need a hint?"}
                    </button>
                  </div>

                  <div className="relative">
                    <input
                      type="password"
                      value={passcode}
                      onChange={(e) => {
                        setPasscode(e.target.value);
                        setPasswordError(false);
                      }}
                      placeholder="Enter passcode (e.g. ved, dita, or mobius)..."
                      className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all ${
                        passwordError
                          ? "border-red-500 ring-2 ring-red-100 bg-red-50/30"
                          : "border-slate-300 focus:border-[#EA580C] focus:ring-4 focus:ring-orange-100"
                      }`}
                      autoFocus
                    />
                  </div>

                  {passwordError && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs font-mono text-red-600 flex items-center gap-1 mt-1 font-bold"
                    >
                      <span>⚠️ Incorrect passcode. Try &apos;ved&apos; or click Quick Unlock below.</span>
                    </motion.p>
                  )}

                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-[11px] font-mono text-orange-900"
                    >
                      💡 Passkey: <code className="font-bold text-[#EA580C] bg-white px-1.5 py-0.5 rounded border border-orange-200">ved</code> or <code className="font-bold text-[#EA580C] bg-white px-1.5 py-0.5 rounded border border-orange-200">mobius</code>
                    </motion.div>
                  )}
                </div>

                {/* Primary Decrypt Button */}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#EA580C] hover:bg-orange-700 active:scale-95 text-white font-mono font-bold text-xs uppercase tracking-wider rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Terminal className="w-4 h-4" />
                  <span>Decrypt &amp; Inspect Architecture</span>
                </button>
              </form>

              {/* 7. Quick Demo Bypass for Recruiters */}
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleQuickUnlock}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-mono text-xs font-bold rounded-full border border-slate-200 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer shadow-2xs"
                >
                  <span>🔓 Quick Unlock (Demo / Hiring Mode)</span>
                </button>

                {onBack && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="text-slate-500 hover:text-slate-800 text-xs font-mono font-bold text-center pt-1 transition-colors cursor-pointer"
                  >
                    ← Return to Projects
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`flex-1 flex flex-col overflow-hidden ${isLocked ? "filter blur-sm pointer-events-none select-none" : ""}`}>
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
            VED // Enterprise CMS · DITA Builder · Prompt-as-a-Service
          </span>
          <span className="px-2.5 py-0.5 bg-[#EA580C] text-white text-[10px] font-mono font-bold rounded-full uppercase tracking-wider shadow-2xs">
            COMING SOON
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
          <button
            onClick={() => scrollToSection("key-screens")}
            className="px-3.5 py-1.5 bg-[#0F172A] hover:bg-slate-800 text-white rounded-full font-mono text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer"
          >
            <span>Final Screens ➔</span>
          </button>

          <span className="hidden sm:inline text-slate-400">Scroll:</span>
          <span className="font-bold text-slate-800">{scrollProgress}%</span>
          <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#EA580C] transition-all duration-150 rounded-full"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>
      </header>

      {/* ─── MAIN 2-PANE WORKSPACE ─── */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* ─── LEFT ASIDE: 5-CHAPTER NAV ─── */}
        <aside className="w-72 shrink-0 border-r border-slate-200/80 bg-white/90 backdrop-blur-md p-5 hidden md:flex flex-col justify-between overflow-y-auto custom-scrollbar font-mono text-xs select-none">
          <div className="space-y-6">
            <div className="space-y-1 pb-3 border-b border-slate-100">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span>CASE STUDY INDEX</span>
                <span className="text-[#EA580C]">20 SECTIONS</span>
              </div>
              <h3 className="font-sans text-sm font-black text-slate-900 tracking-tight">Ved · DITA CMS Engine</h3>
            </div>

            <nav className="space-y-5">
              {chapters.map((ch, cIdx) => (
                <div key={cIdx} className="space-y-2">
                  <div className="font-mono text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    {ch.title}
                  </div>
                  <div className="space-y-0.5">
                    {ch.items.map((item) => {
                      const isActive = activeSectionId === item.id;
                      const isVisited = visitedSections.has(item.id);
                      return (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          aria-current={isActive ? "location" : undefined}
                          className={`w-full text-left py-1 px-2.5 rounded-md text-xs transition-all flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                            isActive
                              ? "bg-orange-50/80 text-orange-950 font-bold border-l-2 border-[#EA580C]"
                              : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 font-medium"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-all shrink-0 ${
                              isActive
                                ? "bg-[#EA580C] ring-2 ring-orange-200"
                                : isVisited
                                ? "bg-emerald-500"
                                : "bg-slate-300 group-hover:bg-slate-400"
                            }`}
                          />
                          <span
                            className={`font-mono text-[11px] shrink-0 ${
                              isActive ? "text-[#EA580C] font-bold" : "text-slate-500 font-bold"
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
            </nav>
          </div>

          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>VED DITA CMS</span>
            <span className="text-orange-600 font-bold">● V2 ARCHITECTURE</span>
          </div>
        </aside>

        {/* ─── RIGHT SCROLLABLE EDITORIAL CONTENT PANE ─── */}
        <main
          ref={rightPaneRef}
          onScroll={handleRightPaneScroll}
          className="flex-1 overflow-y-auto px-6 sm:px-12 lg:px-20 py-10 space-y-24 scroll-smooth max-w-5xl"
        >
          {/* Top Coming Soon Warning Banner */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-300/80 flex items-center justify-between gap-4 font-mono text-xs text-amber-900 shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] animate-ping shrink-0" />
              <span>
                <strong>COMING SOON:</strong> V2 Design System &amp; Prompt-as-a-Service engine currently in engineering build. Preview draft below.
              </span>
            </div>
            <span className="shrink-0 px-2 py-0.5 bg-[#EA580C] text-white rounded font-bold text-[10px]">SHIPS 2026</span>
          </div>

          {/* ─── 01. OVERVIEW & STORY ─── */}
          <motion.section
            id="cover"
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            className="space-y-6 pt-2"
          >
            <div className="space-y-2">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                01 // OVERVIEW &amp; STORY
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Ved — Author, Converse, Monetize. One Canvas.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-serif leading-relaxed max-w-3xl">
                A DITA-enabled enterprise CMS that treats prompts as first-class, governed assets — featuring no-code 3-tier conditional content, Ask Aeon conversational AI, and marketplace monetization.
              </p>
            </div>

            {/* Hero 3-in-1 Canvas Showcase Frame */}
            <div className="rounded-2xl overflow-hidden shadow-xs border border-slate-200/80 bg-white p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between font-mono text-xs text-slate-500 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C] animate-pulse" />
                  <span className="font-bold text-slate-900">VED STUDIO // 3-IN-1 AUTHORING · AI · MONETIZATION</span>
                </div>
                <span className="text-slate-400 font-mono text-[10px]">V2 SHIPPED 2026 · IN ENGINEERING BUILD</span>
              </div>

              {/* 3-in-1 Pillars Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Pillar 1: Authoring Canvas */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between text-[#EA580C] font-bold">
                    <span className="flex items-center gap-1.5"><FileCode className="w-3.5 h-3.5" /> DITA BUILDER</span>
                    <span className="text-[10px] text-slate-400">0 XML TO TOUCH</span>
                  </div>
                  <strong className="text-slate-900 text-sm font-sans block">Structured Canvas</strong>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    Topic Blocks, Content Blocks, and Layout Blocks (2×1, 3×1, 2×2) drag straight onto the canvas with progressive disclosure.
                  </p>
                </div>

                {/* Pillar 2: Ask Aeon & PaaS */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between text-[#2563EB] font-bold">
                    <span className="flex items-center gap-1.5"><Bot className="w-3.5 h-3.5" /> ASK AEON</span>
                    <span className="text-[10px] text-emerald-700 font-bold">4.5/5 QUALITY</span>
                  </div>
                  <strong className="text-slate-900 text-sm font-sans block">Governed AI Layer</strong>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    Sessionized chat with tappable variable chips, entity-linked answers, and Prompt-as-a-Service versioning.
                  </p>
                </div>

                {/* Pillar 3: Monetization & DRM */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 font-mono text-xs">
                  <div className="flex items-center justify-between text-[#7C3AED] font-bold">
                    <span className="flex items-center gap-1.5"><ShoppingBag className="w-3.5 h-3.5" /> MARKETPLACE</span>
                    <span className="text-[10px] text-slate-400">7 ASSET FORMATS</span>
                  </div>
                  <strong className="text-slate-900 text-sm font-sans block">Media &amp; Monetization</strong>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    Dynamic watermarking, pre-signed URLs, and 1-click publishing straight to the Holacracy asset marketplace.
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Opening Statement */}
            <div className="border-l-4 border-[#EA580C] pl-6 py-2 space-y-2">
              <p className="text-xl sm:text-2xl font-serif text-slate-900 leading-relaxed italic">
                &ldquo;Structured authoring locked out the people who actually write. DITA&apos;s power lived in developer tools. Ved unites technical precision and everyday usability on a single canvas.&rdquo;
              </p>
            </div>
          </motion.section>

          {/* ─── 02. PERSONA & MARKET CONTEXT ─── */}
          <motion.section
            id="context"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                02 // PERSONA &amp; MARKET CONTEXT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Two Opposed Authors, One Canvas
              </h2>
            </div>

            {/* Two Deep User Personas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              {/* Persona 1: Tech Writer (John Doe) */}
              <div className="border-l-2 border-[#EA580C] pl-4 py-1 space-y-3 font-sans">
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between">
                    <strong className="text-base font-bold text-slate-900">Technical Writer</strong>
                    <span className="font-mono text-[11px] text-[#EA580C] font-bold">John Doe · DITA Power User</span>
                  </div>
                  <span className="font-serif italic text-xs text-slate-500 block">
                    &ldquo;I need granular control over DITA Maps, conrefs, and specialization without spending hours fixing broken build tags.&rdquo;
                  </span>
                </div>
                <div className="font-mono text-[11px] text-slate-500 space-y-1">
                  <div><strong>Needs:</strong> Full XML control when required, radial relationship graphs, automated DTD validation.</div>
                  <div><strong>Pain:</strong> Clunky legacy tools that turn simple variable updates into multi-modal headaches.</div>
                </div>
              </div>

              {/* Persona 2: Department Author (Bryan Wick) */}
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-3 font-sans">
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between">
                    <strong className="text-base font-bold text-slate-900">Department Author</strong>
                    <span className="font-mono text-[11px] text-slate-700 font-bold">Bryan Wick · Product &amp; Operations</span>
                  </div>
                  <span className="font-serif italic text-xs text-slate-500 block">
                    &ldquo;I own the subject matter, but I shouldn&apos;t need to learn coding to create modular documentation.&rdquo;
                  </span>
                </div>
                <div className="font-mono text-[11px] text-slate-500 space-y-1">
                  <div><strong>Needs:</strong> Clean WYSIWYG editor, no-code visual conditional content, Ask Aeon AI assistance.</div>
                  <div><strong>Pain:</strong> Locked out of the authoring process because legacy DITA tools were made for programmers.</div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 03. LEGACY XML SLOG AUDIT ─── */}
          <motion.section
            id="current-journey"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                03 // LEGACY XML SLOG AUDIT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Where Structured Authoring Broken Down
              </h2>
            </div>

            <div className="space-y-3 pt-2">
              {[
                { step: "Friction 01", title: "Developer-Grade Complexity", desc: "Authors had to manually write DITAVAL rules and configure raw profiling attributes just to hide an admin paragraph." },
                { step: "Friction 02", title: "Ungoverned AI Silos", desc: "Teams pasted proprietary documentation into public chatbots with zero prompt versioning, quality scoring, or audit logs." },
                { step: "Friction 03", title: "Fragmented Multi-Media Silos", desc: "Videos, fonts, and HTML stylesheets lived in detached storage buckets with zero DITA Map relationship linking." },
                { step: "Friction 04", title: "Security & Monetization Gaps", desc: "No native DRM or dynamic watermarking, making pre-release technical manuals susceptible to anonymous leaks." },
              ].map((row, idx) => (
                <div key={idx} className="border-l-2 border-slate-200 pl-4 py-1 flex items-start justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-400">{row.step}</span>
                      <strong className="text-xs text-slate-900">{row.title}</strong>
                    </div>
                    <p className="text-xs text-slate-600">{row.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 04. THESIS & SIX NUMBERS ─── */}
          <motion.section
            id="the-numbers"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                04 // THESIS &amp; SIX NUMRICS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                A Project in Six Numbers
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 pt-2 border-t border-slate-100">
              {[
                { stat: "3-in-1", label: "Unified Surface", sub: "Authoring · AI · Monetize" },
                { stat: "3-Tier", label: "Conditionals", sub: "Map · Topic · Variable" },
                { stat: "7", label: "Asset Formats", sub: "Managed Media Library" },
                { stat: "4.5/5", label: "Prompt Quality", sub: "Prompt-as-a-Service" },
                { stat: "0", label: "Raw XML Touched", sub: "Clean visual authoring" },
                { stat: "V2", label: "Shipped 2026", sub: "In engineering build" },
              ].map((m, i) => (
                <div key={i} className="border-l-2 border-slate-200 pl-3 py-1 space-y-1">
                  <div className="text-2xl font-black text-slate-900 font-mono">{m.stat}</div>
                  <div className="text-xs font-bold text-slate-800">{m.label}</div>
                  <div className="text-[10px] text-slate-500">{m.sub}</div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 05. 6-STAGE TIMELINE TRACK ─── */}
          <motion.section
            id="scope"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                05 // 6-STAGE DESIGN TRACK
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Audit-to-Handoff Architecture
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {[
                { step: "01", phase: "Audit", title: "Competitive Teardowns" },
                { step: "02", phase: "Research", title: "JTBD Writer Interviews" },
                { step: "03", phase: "Define", title: "Two Personas, One Canvas" },
                { step: "04", phase: "Explore", title: "3 Canvas Architectures" },
                { step: "05", phase: "Design", title: "Ask Aeon & Conditionals" },
                { step: "06", phase: "Handoff", title: "DITA Semantics & Token Map" },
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
                  <span className="text-[10px] block opacity-70">Stage {tw.step}</span>
                  <span className="text-xs font-bold block truncate">{tw.phase}</span>
                </button>
              ))}
            </div>
          </motion.section>

          {/* ─── 06. COMPETITOR TEARDOWNS ─── */}
          <motion.section
            id="research"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                06 // COMPETITOR TEARDOWNS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Where Structured Power and Usability Stop Overlapping
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              {[
                { name: "Adobe AEM Guides", borrowed: "Enterprise asset scale and DITA XML DTD rigor", avoided: "High license overhead and disjointed authoring for non-technical users" },
                { name: "Heretto", borrowed: "Component content management & topic reusability", avoided: "Steep 3-week onboarding curves and clunky modal menus" },
                { name: "Paligo", borrowed: "Cloud single-sourcing and translation pipelines", avoided: "DocBook lock-in with zero prompt governance or marketplace monetization" },
                { name: "MadCap IXIA (IXIASOFT)", borrowed: "Deep specialization and hierarchical map trees", avoided: "Lack of visual no-code conditionals and absence of conversational AI" },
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

          {/* ─── 07. CAPABILITY MATRIX ─── */}
          <motion.section
            id="competitive"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                07 // CAPABILITY MATRIX
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Where Ved Actually Differs
              </h2>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-xs text-left font-sans">
                <thead className="bg-slate-50 font-mono text-[11px] text-slate-500 uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3">Capability</th>
                    <th className="p-3 font-bold text-[#EA580C]">Ved</th>
                    <th className="p-3">Adobe AEM Guides</th>
                    <th className="p-3">Heretto</th>
                    <th className="p-3">Paligo</th>
                    <th className="p-3">MadCap IXIA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {[
                    { cap: "Structured DITA / XML authoring", v: "✓", aem: "✓", her: "✓", pal: "✓", ixia: "✓" },
                    { cap: "Familiar editor for non-technical authors", v: "✓", aem: "✓", her: "✓", pal: "✓", ixia: "—" },
                    { cap: "Conversational AI authoring assistant", v: "✓", aem: "✓", her: "✓", pal: "✓", ixia: "—*" },
                    { cap: "Governed prompts (Prompt-as-a-Service)", v: "✓", aem: "—", her: "—", pal: "—", ixia: "—" },
                    { cap: "No-code visual conditional content", v: "✓", aem: "—", her: "—", pal: "—", ixia: "—" },
                    { cap: "Content marketplace / monetization", v: "✓", aem: "—", her: "—", pal: "—", ixia: "—" },
                  ].map((r, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-800">{r.cap}</td>
                      <td className="p-3 font-bold text-[#EA580C] text-sm">{r.v}</td>
                      <td className="p-3 text-slate-400">{r.aem}</td>
                      <td className="p-3 text-slate-400">{r.her}</td>
                      <td className="p-3 text-slate-400">{r.pal}</td>
                      <td className="p-3 text-slate-400">{r.ixia}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              *Incumbents match on structured XML authoring; Ved differentiates on Prompt Governance (PaaS), No-Code Visual Conditionals, and Marketplace Monetization.
            </p>
          </motion.section>

          {/* ─── 08. THE GROUND-TRUTH THESIS ─── */}
          <motion.section
            id="insights"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                08 // THE CORE INSIGHT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                No-Code Conditionals &amp; Prompt Governance
              </h2>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <p className="text-xl sm:text-2xl font-serif italic text-slate-900 leading-relaxed">
                &ldquo;Structured authoring usually treats conditional content as a developer task. Ved makes it visual: <span className="text-[#EA580C] font-bold underline decoration-[#EA580C]/40">mark, select on canvas, preview live, and confirm.</span>&rdquo;
              </p>
              <p className="text-xs text-slate-500 font-mono leading-relaxed">
                Conditional logic at the Map, Topic, and Variable level without writing DITAVAL files, paired with prompts treated as first-class, governed assets.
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
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                09 // HMW QUESTIONS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                The Hard Design Questions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-slate-400 uppercase font-bold">HMW #1</span>
                <p className="text-xs text-slate-800 font-bold">Serve a technical writer and a department author on the same surface without compromising either?</p>
              </div>
              <div className="border-l-2 border-[#EA580C] pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-[#EA580C] uppercase font-bold">HMW #2</span>
                <p className="text-xs text-slate-800 font-bold">Make 3-tier conditional content visual and intuitive without writing raw XML profiling rules?</p>
              </div>
              <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-slate-500 uppercase font-bold">HMW #3</span>
                <p className="text-xs text-slate-800 font-bold">Transform disposable AI chat prompts into governed, versioned assets publishable to a marketplace?</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 10. 3-TIER CONDITIONALS FLOW ─── */}
          <motion.section
            id="verification-strategy"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                10 // 3-TIER CONDITIONALS FLOW
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                The 5-Step Visual Conditional Flow
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2">
              {[
                { step: "01", title: "Mark Non-Mandatory", desc: "Toggle variable or topic element as conditional." },
                { step: "02", title: "Selection Panel", desc: "Visual attribute drawer slides in from the right." },
                { step: "03", title: "Canvas Selection", desc: "Highlight exact text span or block on canvas." },
                { step: "04", title: "Live Preview", desc: "Simulate output with 1-click audience chips." },
                { step: "05", title: "Confirm & Lock", desc: "Compiles DTD profiling rules in background." },
              ].map((st, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <div className="font-mono text-xs font-bold text-[#EA580C]">STEP {st.step}</div>
                  <strong className="text-xs text-slate-900 block font-sans">{st.title}</strong>
                  <p className="text-[11px] text-slate-500 font-sans leading-tight">{st.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 11. 5 GROUNDED CMS RULES ─── */}
          <motion.section
            id="design-principles"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                11 // FIVE GROUNDED CMS RULES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Built to Survive the Engineering Handoff
              </h2>
            </div>

            <div className="space-y-4 pt-2">
              {[
                { id: "P01", title: "DITA/XML integrity stays intact under WYSIWYG.", desc: "Validation remains active in the background — nothing breaks the underlying schema structure." },
                { id: "P02", title: "Prompts are first-class, governed content assets.", desc: "Treat every AI prompt as a rateable, reusable asset with quality scoring and version history." },
                { id: "P03", title: "3-way viewport toggle: Author / XML / Relationship.", desc: "Seamless switching between WYSIWYG, raw XML, and a radial relationship graph of topics." },
                { id: "P04", title: "Enterprise DRM & compliance from the first sketch.", desc: "Encryption, dynamic watermarking, pre-signed URLs, and retention policies compliant with GDPR, ISO 27001, and NIST." },
                { id: "P05", title: "In-place reviews instead of scattered email threads.", desc: "Threaded comments, @mentions, and real-time multi-author presence keep review inside the canvas." },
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
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                12 // MOSCOW PRIORITIZATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                V1 vs V2 Scope Allocation
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs pt-2">
              <div className="border-l-2 border-[#EA580C] pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-[#EA580C] uppercase block">Must Have (V1)</span>
                <p className="text-slate-700">DITA Canvas (Concept/Task/Ref), 3-Tier Visual Conditionals, Media Library (7 formats), DRM Watermarking.</p>
              </div>
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase block">Should Have (V2)</span>
                <p className="text-slate-600">Ask Aeon conversational AI, Prompt-as-a-Service (PaaS) scoring, Holacracy Marketplace publishing.</p>
              </div>
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-slate-500 uppercase block">Could Have</span>
                <p className="text-slate-600">In-context video animation keyframes, live JSON/YAML PDF theme live reloader.</p>
              </div>
              <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-slate-500 uppercase block">Won&apos;t Have</span>
                <p className="text-slate-600">Offline legacy desktop client (Focus 100% on high-speed web SaaS architecture).</p>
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
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                13 // 3 STRUCTURAL DIRECTIONS EXPLORED
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Canvas Architecture Experiments
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-slate-400 uppercase font-bold">Direction A</span>
                <strong className="text-xs text-slate-900 block">Property Inspector Sidebar</strong>
                <p className="text-xs text-slate-600 font-sans">Dense XML attribute fields. Rejected because department authors were overwhelmed by 14 clicks per step.</p>
              </div>
              <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-slate-500 uppercase font-bold">Direction B</span>
                <strong className="text-xs text-slate-900 block">Pure Markdown Editor</strong>
                <p className="text-xs text-slate-600 font-sans">Fast typing surface. Lacked modular DITA XML single-sourcing, conref anchors, and DTD validation.</p>
              </div>
              <div className="border-l-2 border-[#EA580C] pl-4 py-1 space-y-1">
                <span className="font-mono text-[10px] text-[#EA580C] uppercase font-bold">Direction C (Winner)</span>
                <strong className="text-xs text-slate-900 block">Progressive 3-in-1 Canvas</strong>
                <p className="text-xs text-slate-800 font-sans">WYSIWYG + XML + Radial Graph with no-code conditionals, Ask Aeon AI, and PaaS governance.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 14. TOKENS & COMPONENT LIBRARY ─── */}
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
                <span className="w-2.5 h-2.5 bg-[#EA580C] rounded-full animate-pulse" />
                <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                  14 // TOKENS &amp; COMPONENT LIBRARY
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                One Library, Every Surface
              </h2>
              <p className="text-xs text-slate-500 font-sans">
                Figma component library — canvas, Ask Aeon, PaaS, no-code conditionals, Media Library, and DRM — delivered with complete token mapping.
              </p>
            </div>

            {/* Component Language Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="border-l-2 border-[#EA580C] pl-4 py-1 space-y-1.5">
                <span className="font-mono text-xs font-bold text-[#EA580C] uppercase block">Blocks that Assemble</span>
                <p className="text-xs text-slate-600 font-sans">Topic Blocks, Content Blocks, and Layout Blocks (Full-Width, 2×1, 3×1, 2×2) drag straight onto the canvas.</p>
              </div>

              <div className="border-l-2 border-[#2563EB] pl-4 py-1 space-y-1.5">
                <span className="font-mono text-xs font-bold text-[#2563EB] uppercase block">Card-Based Everything</span>
                <p className="text-xs text-slate-600 font-sans">Assets, documents, and prompts share one card language — thumbnail, type badge, metadata, and contextual menu.</p>
              </div>

              <div className="border-l-2 border-[#7C3AED] pl-4 py-1 space-y-1.5">
                <span className="font-mono text-xs font-bold text-[#7C3AED] uppercase block">Consistent Views</span>
                <p className="text-xs text-slate-600 font-sans">Marketplace Front, Immersive View, and Operations View stay coherent through one set of tokens and iconography.</p>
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
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                15 // CRITIQUE LOGS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Design System Review &amp; Executive Feedback
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs pt-2">
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-[11px] font-bold text-slate-900 uppercase block">#1 · CEO Review</span>
                <h4 className="font-bold text-slate-900">&ldquo;Make sure prompts don&apos;t look like disposable chat bubbles.&rdquo;</h4>
                <p className="text-slate-600 leading-relaxed"><strong>Resolution:</strong> Designed Prompt-as-a-Service cards with quality scoring and marketplace publishing.</p>
              </div>
              <div className="border-l-2 border-[#EA580C] pl-4 py-1 space-y-1">
                <span className="font-mono text-[11px] font-bold text-[#EA580C] uppercase block">#2 · Lead Architect</span>
                <h4 className="font-bold text-slate-900">&ldquo;Can tech writers still inspect raw DITA XML when debugging?&rdquo;</h4>
                <p className="text-slate-600 leading-relaxed"><strong>Resolution:</strong> Added 1-click 3-way toggle (Author / XML / Relationship graph).</p>
              </div>
              <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-1">
                <span className="font-mono text-[11px] font-bold text-slate-900 uppercase block">#3 · InfoSec Lead</span>
                <h4 className="font-bold text-slate-900">&ldquo;Pre-release PDF exports must be cryptographically traceable.&rdquo;</h4>
                <p className="text-slate-600 leading-relaxed"><strong>Resolution:</strong> Implemented dynamic user email watermarking and pre-signed URL expiry.</p>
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
                  <span className="w-2.5 h-2.5 bg-[#EA580C] rounded-full animate-pulse" />
                  <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                    16 // 3 Iteration Rounds (Rounds 1–3)
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-sans">
                  The evolution of the Ved Authoring Surface from heavy XML forms to a 3-in-1 unified platform.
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
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                  <span className="font-bold text-slate-900 px-2.5 py-0.5 rounded-full bg-slate-100 text-[11px]">
                    Iteration {initialIterations[activeIterationIndex].round} of 03
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                    {initialIterations[activeIterationIndex].name}
                  </h3>
                  <span className="font-mono text-xs text-slate-400 block">
                    {initialIterations[activeIterationIndex].route}
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  {initialIterations[activeIterationIndex].description}
                </p>

                <div className="space-y-3 pt-2 border-t border-slate-100 text-xs font-sans">
                  <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-slate-400 uppercase font-bold block">What Worked</span>
                    <p className="text-slate-700 leading-relaxed">
                      {initialIterations[activeIterationIndex].whatWorked}
                    </p>
                  </div>

                  <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-slate-500 uppercase font-bold block">What Writers Rejected</span>
                    <p className="text-slate-700 leading-relaxed">
                      {initialIterations[activeIterationIndex].whatWritersRejected}
                    </p>
                  </div>

                  <div className="border-l-2 border-[#EA580C] pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-[#EA580C] uppercase font-bold block">The Key Pivot</span>
                    <p className="text-slate-800 leading-relaxed">
                      {initialIterations[activeIterationIndex].thePivot}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Viewport: Interactive UI Simulation */}
              <div className="lg:col-span-7 space-y-3">
                <div
                  className="relative rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all bg-white border border-slate-200 group cursor-pointer p-6"
                  onClick={() => {
                    setZoomModalMode("iteration");
                    setIsZoomModalOpen(true);
                  }}
                >
                  <div className="bg-slate-100/90 -m-6 mb-4 h-9 px-4 flex items-center justify-between border-b border-slate-200/80 font-mono text-[11px] text-slate-500 select-none">
                    <div className="flex items-center gap-3 min-w-0 pr-2">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      </div>
                      <span className="text-slate-600 truncate text-[11px]">
                        https://{initialIterations[activeIterationIndex].route}
                      </span>
                    </div>
                    <ZoomIn className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800 transition-colors" />
                  </div>

                  {/* Stage Visualization */}
                  <div className="space-y-4 py-4 font-mono text-xs">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                      <span className="font-bold text-slate-900">ROUND {initialIterations[activeIterationIndex].round} PROTOTYPE</span>
                      <span className="text-[#EA580C] font-bold">Ved Studio Engine</span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                        <strong className="text-slate-800">{initialIterations[activeIterationIndex].tagline}</strong>
                      </div>
                      <p className="text-xs text-slate-600 font-sans leading-relaxed">
                        {initialIterations[activeIterationIndex].description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-[11px]">
                      <div className="p-3 bg-emerald-50/70 border border-emerald-200/60 rounded-lg text-emerald-900 font-sans">
                        <strong className="font-mono block text-emerald-950 font-bold mb-1">Validated Gain:</strong>
                        {initialIterations[activeIterationIndex].whatWorked}
                      </div>
                      <div className="p-3 bg-orange-50/70 border border-orange-200/60 rounded-lg text-orange-950 font-sans">
                        <strong className="font-mono block text-orange-950 font-bold mb-1">Pivoted Feature:</strong>
                        {initialIterations[activeIterationIndex].thePivot}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation Controls */}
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

          {/* ─── 17. ASK AEON & PAAS ENGINE ─── */}
          <motion.section
            id="final-experience"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                17 // ASK AEON &amp; PAAS ENGINE
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Sessionized Chat, Parameter Chips &amp; Prompt Governance
              </h2>
            </div>

            {/* Interactive Ask Aeon & PaaS Simulator */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-bold text-slate-900">ASK AEON // SESSION #4092</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded font-bold">
                    ★ Prompt Score: 4.5 / 5.0
                  </span>
                  <span className="text-slate-400">PaaS Governed ✓</span>
                </div>
              </div>

              {/* Chat Simulation Area */}
              <div className="space-y-4 font-sans text-xs">
                {/* User Prompt */}
                <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center font-mono font-bold shrink-0 text-[10px]">
                    PM
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono font-bold text-slate-800 text-[11px]">Bryan Wick (Department Author)</span>
                    <p className="text-slate-700">
                      Generate a step-by-step task topic for rotating OAuth 2.0 client secrets, with conditional steps for Enterprise Admin tier.
                    </p>
                  </div>
                </div>

                {/* Aeon Response with Tappable Variable Chips */}
                <div className="flex items-start gap-3 bg-orange-50/50 p-4 rounded-xl border border-orange-200/80">
                  <div className="w-7 h-7 rounded-full bg-[#EA580C] text-white flex items-center justify-center font-mono font-bold shrink-0 text-[10px]">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-bold text-orange-950">Aeon Intelligence</span>
                      <span className="text-emerald-700 font-bold">DITA Task Generated ✓</span>
                    </div>

                    <p className="text-slate-800 leading-relaxed">
                      I&apos;ve structured the task using DITA Task DTD. Click any parameter chip below to tweak variables:
                    </p>

                    {/* Parameter Chips */}
                    <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px]">
                      <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-800 shadow-2xs">
                        audience: <strong className="text-[#EA580C]">admin</strong>
                      </span>
                      <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-800 shadow-2xs">
                        vault_version: <strong className="text-[#2563EB]">v2.4</strong>
                      </span>
                      <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-800 shadow-2xs">
                        conref: <strong className="text-[#7C3AED]">secret_rotation_hook</strong>
                      </span>
                    </div>

                    {/* Suggested Actions */}
                    <div className="pt-2 border-t border-orange-200/60 flex flex-wrap items-center gap-2 font-mono text-[10px]">
                      <button className="px-3 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded text-slate-800 font-bold cursor-pointer">
                        → Insert Block into Canvas
                      </button>
                      <button className="px-3 py-1 bg-[#EA580C] text-white rounded font-bold cursor-pointer">
                        ★ Save Prompt to PaaS Registry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 18. SHIPPED PRODUCT SURFACES ─── */}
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
                  <span className="w-2.5 h-2.5 bg-[#EA580C] rounded-full animate-pulse" />
                  <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                    18 // Shipped Product Surfaces
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-sans">
                  Eight real screens showing how Ved connects structured authoring, asset management, publishing, and content operations.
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
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                  <span className="font-bold text-slate-900 px-2.5 py-0.5 rounded-full bg-slate-100 text-[11px]">
                    Surface {workflowScreens[activeWorkflowIndex].step} of {String(workflowScreens.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                    {workflowScreens[activeWorkflowIndex].headline}
                  </h3>
                  <span className="font-mono text-xs text-slate-400 block">
                    {workflowScreens[activeWorkflowIndex].route}
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed font-sans">
                  {workflowScreens[activeWorkflowIndex].description}
                </p>

                <div className="space-y-3 pt-2 border-t border-slate-100 text-xs font-sans">
                  <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-slate-400 uppercase font-bold block">Research Anchor</span>
                    <p className="text-slate-700 leading-relaxed">
                      {workflowScreens[activeWorkflowIndex].researchAnchor}
                    </p>
                  </div>

                  <div className="border-l-2 border-[#EA580C] pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-[#EA580C] uppercase font-bold block">Why This Design</span>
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

              {/* Right Viewport: real shipped product screen */}
              <div className="lg:col-span-7 space-y-3">
                <div
                  className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-xs transition-all hover:shadow-md group cursor-zoom-in"
                  onClick={() => {
                    setZoomModalMode("workflow");
                    setIsZoomModalOpen(true);
                  }}
                >
                  <div className="flex h-10 items-center justify-between border-b border-slate-200 bg-white/95 px-4 font-mono text-[11px] text-slate-500 select-none">
                    <div className="flex items-center gap-3 min-w-0 pr-2">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      </div>
                      <span className="text-slate-600 truncate text-[11px]">
                        https://{workflowScreens[activeWorkflowIndex].route}
                      </span>
                    </div>
                    <ZoomIn className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800 transition-colors" />
                  </div>

                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F7FB]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.img
                        key={workflowScreens[activeWorkflowIndex].image}
                        src={workflowScreens[activeWorkflowIndex].image}
                        alt={workflowScreens[activeWorkflowIndex].imageAlt}
                        initial={{ opacity: 0, scale: 1.015 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.995 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </AnimatePresence>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent px-4 pb-4 pt-14 text-white">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                        {workflowScreens[activeWorkflowIndex].title}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-white/70">Click to inspect</span>
                    </div>
                  </div>
                </div>

                {/* Scrubber Buttons */}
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

          {/* ─── 19. 12 ENTERPRISE EDGE CASES STATE MATRIX ─── */}
          <motion.section
            id="edge-cases"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                19 // 12 ENTERPRISE EDGE CASES STATE MATRIX
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                State Handling &amp; Security Governance
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                { title: "CYCLIC_CONREF_RECURSION_DETECTOR", desc: "Topic A references Topic B which references Topic A. Loop intercepted instantly with visual link tree." },
                { title: "MISSING_DITA_DTD_SCHEMA_FALLBACK", desc: "Specialized element missing custom DTD definition. Fallbacks to standard <topic> container without build crash." },
                { title: "UNAUTHORIZED_DRM_EXPORT_BLOCKED", desc: "User lacks delegated license rights to export confidential docs. Triggers manager approval request." },
                { title: "DYNAMIC_WATERMARK_INJECTION_FAILSAFE", desc: "Injects user email, IP, and timestamp into PDF metadata streams, preventing anonymous leaks." },
              ].map((ec, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <div className="font-mono text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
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
              <span className="font-mono text-xs text-[#EA580C] font-bold uppercase tracking-wider">
                20 // REFLECTION &amp; LESSONS LEARNED
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What I Learned Designing for Writers &amp; Architects
              </h2>
            </div>

            {/* Metric Summary */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-2 border-t border-slate-100">
              {[
                { stat: "3-in-1", label: "Unified Surface", sub: "Author · Converse · Monetize" },
                { stat: "0", label: "XML Angle Brackets", sub: "Authors need to touch" },
                { stat: "V2", label: "Shipped 2026", sub: "In engineering build" },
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
              <span className="font-mono text-xs font-bold text-[#EA580C] uppercase tracking-wider">
                CLOSING HONESTLY
              </span>
              <p className="text-sm text-slate-700 leading-relaxed font-sans">
                The biggest move on Ved was realizing that structured power and everyday usability don&apos;t have to be mutually exclusive. By progressive disclosure — clean WYSIWYG for authors, full XML for power users, and a radial relationship graph for architects — wrapped with governed Prompt-as-a-Service and no-code 3-tier conditionals, we brought structured authoring into the modern AI era.
              </p>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between font-mono text-xs text-slate-400">
                <span>— Senior Product Designer, Ved Platform</span>
                <span className="text-[#EA580C] font-bold">2025–2026 · V2 Shipped</span>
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
                <span className="bg-[#EA580C] text-white px-2.5 py-1 rounded font-bold">
                  {zoomModalMode === "iteration"
                    ? `Iteration ${initialIterations[activeIterationIndex].round} / 03`
                    : `Surface ${workflowScreens[activeWorkflowIndex].step} / ${String(workflowScreens.length).padStart(2, "0")}`}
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

            {/* Modal Content Viewport */}
            <div className="flex-1 flex items-center justify-center my-4 relative min-h-0">
              <div className={`w-full overflow-hidden rounded-2xl bg-white shadow-2xl text-slate-900 font-sans ${zoomModalMode === "workflow" ? "max-w-6xl" : "max-w-3xl p-8 space-y-6"}`}>
                {zoomModalMode === "workflow" ? (
                  <div className="flex max-h-[78vh] flex-col">
                    <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 font-mono text-xs">
                      <span className="font-bold text-slate-900">{workflowScreens[activeWorkflowIndex].headline}</span>
                      <span className="shrink-0 text-slate-400">{workflowScreens[activeWorkflowIndex].route}</span>
                    </div>
                    <div className="min-h-0 flex-1 overflow-auto bg-[#F5F7FB] p-2 sm:p-4">
                      <img
                        src={workflowScreens[activeWorkflowIndex].image}
                        alt={workflowScreens[activeWorkflowIndex].imageAlt}
                        className="mx-auto h-auto max-h-[68vh] w-auto max-w-full rounded-lg border border-slate-200 bg-white object-contain"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 font-mono text-xs">
                  <span className="text-[#EA580C] font-bold">VED FULLSCREEN ARCHITECTURE</span>
                  <span className="text-slate-400">
                    {initialIterations[activeIterationIndex].route}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl font-black text-slate-900">
                    {initialIterations[activeIterationIndex].name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {initialIterations[activeIterationIndex].description}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs space-y-2">
                  <span className="text-slate-400 font-bold uppercase block text-[10px]">Technical Rationale</span>
                  <p className="text-slate-700 font-sans">
                    {initialIterations[activeIterationIndex].thePivot}
                  </p>
                </div>
                  </>
                )}
              </div>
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
                className="px-5 py-2 rounded-full bg-[#EA580C] hover:bg-orange-600 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition-all flex items-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </div>
  );
};
