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
  Loader2,
  HelpCircle,
  Palette,
  ShieldCheck,
  Type,
  Play,
  Pause,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Terminal,
  Layers,
  Database,
  Sliders,
  AlertTriangle,
  Search,
  Plus,
  Trash2,
  Copy,
  MoreVertical,
  FileCode,
  Edit3,
  ChevronDown,
  SlidersHorizontal,
  Box,
  Eye,
  Code2,
  ZoomIn,
} from "lucide-react";
import { WashiTape } from "../ui/WashiTape";
import { StickyNote } from "../ui/StickyNote";
import { StampBadge } from "../ui/StampBadge";

interface UnifiedCanvasCaseStudyProps {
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

export const UnifiedCanvasCaseStudy: React.FC<UnifiedCanvasCaseStudyProps> = ({ onBack }) => {
  const [isLocked, setIsLocked] = useState<boolean>(true);
  const [passcode, setPasscode] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const VALID_PASSCODES = ["mobius", "ml", "mlpipeline", "canvas", "yash", "design", "2026", "secret", "password", "recruit", "hiring"];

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

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState("cover");
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set(["cover"]));
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [selectedTimelineWeek, setSelectedTimelineWeek] = useState<number>(0);
  const [activeCockpitTab, setActiveCockpitTab] = useState<"logs" | "files" | "metrics" | "artifacts" | "errors" | "history" | "overview" | "run-activity" | "issues" | "clone-run">("run-activity");
  const [activeUXStateFilter, setActiveUXStateFilter] = useState<"all" | "runtime" | "error" | "config">("all");
  const [activeUXStateId, setActiveUXStateId] = useState<string>("failed-run");

  // ─── 14 PRODUCTION SCREENS SHOWCASE STATE ───
  const [productShowcaseIndex, setProductShowcaseIndex] = useState<number>(0);
  const [activePhaseFilter, setActivePhaseFilter] = useState<"all" | "pillar1" | "pillar2" | "pillar3" | "pillar4">("all");
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState<boolean>(false);

  // Auto-play timer
  useEffect(() => {
    let interval: any;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setProductShowcaseIndex((prev) => (prev + 1) % 14);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Keyboard navigation & Esc listener for zoom modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsZoomModalOpen(false);
      } else if (isZoomModalOpen && e.key === "ArrowLeft") {
        setProductShowcaseIndex((prev) => Math.max(0, prev - 1));
      } else if (isZoomModalOpen && e.key === "ArrowRight") {
        setProductShowcaseIndex((prev) => Math.min(13, prev + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isZoomModalOpen]);

  const [productViewMode, setProductViewMode] = useState<"interactive" | "mockup">("mockup");
  const [tabOverflowOpen, setTabOverflowOpen] = useState<boolean>(false);
  const [activeCanvasTab, setActiveCanvasTab] = useState<string>("tab-1");
  const [tabSearchQuery, setTabSearchQuery] = useState<string>("");
  const [nodeConfigMenuOpen, setNodeConfigMenuOpen] = useState<boolean>(false);
  const [nodeDrawerTab, setNodeDrawerTab] = useState<"properties" | "versions">("properties");
  const [wizardStep, setWizardStep] = useState<number>(1);
  const [wizardNodeName, setWizardNodeName] = useState<string>("Aether Data Normalizer");
  const [wizardCategory, setWizardCategory] = useState<string>("Feature Engineering");
  const [wizardExecType, setWizardExecType] = useState<string>("Python Batch Operator");
  const [inputsList, setInputsList] = useState<Array<{ id: string; name: string; type: string; required: boolean; defaultVal: string }>>([
    { id: "in-1", name: "raw_train_data_url", type: "String", required: true, defaultVal: "s3://ml-bucket/raw/v1" },
    { id: "in-2", name: "splitting_strategy", type: "Parameter", required: true, defaultVal: "random_k_fold" },
    { id: "in-3", name: "config_matrix", type: "Artifact", required: false, defaultVal: "val_set_v2" },
    { id: "in-4", name: "data_pickle", type: "Artifact", required: true, defaultVal: "val_set_v2" },
  ]);
  const [outputsList, setOutputsList] = useState<Array<{ id: string; name: string; type: string; desc: string }>>([
    { id: "out-1", name: "tasks_pickle", type: "Artifact", desc: "Serialized tasks container" },
    { id: "out-2", name: "task_descriptions", type: "String", desc: "Natural language execution summaries" },
  ]);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [libraryFilter, setLibraryFilter] = useState<"all" | "private" | "org" | "marketplace">("private");
  const [selectedLibraryBrick, setSelectedLibraryBrick] = useState<string>("Predictive Maintenance BPMN");
  const [libraryDrawerTab, setLibraryDrawerTab] = useState<"overview" | "access" | "versions">("overview");
  const [homeFilter, setHomeFilter] = useState<"all" | "published" | "deployed" | "drafts">("published");

  // Right scrollable container ref
  const rightPaneRef = useRef<HTMLDivElement | null>(null);

  // 20 Sections across 5 Chapters
  // 17 Actual Sections across 5 Chapters (Strict 1:1 match with DOM)
  const chapters = [
    {
      title: "The Work",
      items: [
        { id: "cover", num: "01", title: "Overview & Story" },
        { id: "context", num: "02", title: "Where This Sits" },
        { id: "current-journey", num: "03", title: "Watching Them Panic" },
        { id: "the-numbers", num: "04", title: "Thesis & 6 Stats" },
        { id: "scope", num: "05", title: "9-Week Timeline Track" },
      ],
    },
    {
      title: "The Evidence",
      items: [
        { id: "research", num: "06", title: "Competitive Teardowns" },
        { id: "insights", num: "07", title: "The Core Insight" },
      ],
    },
    {
      title: "The Direction",
      items: [
        { id: "design-principles", num: "08", title: "5 Grounded Rules" },
        { id: "before-after", num: "09", title: "Before & After The Seam" },
        { id: "the-cockpit", num: "10", title: "Building The Cockpit" },
      ],
    },
    {
      title: "The Craft & System",
      items: [
        { id: "final-experience", num: "11", title: "Information Architecture" },
        { id: "key-screens", num: "12", title: "14 Production Screens Showcase" },
        { id: "critique", num: "13", title: "8 Design Decisions" },
        { id: "edge-cases", num: "14", title: "14 UX States Matrix" },
      ],
    },
    {
      title: "The Result",
      items: [
        { id: "microcopy", num: "15", title: "System Microcopy" },
        { id: "design-system", num: "16", title: "Visual Tokens & Density" },
        { id: "reflection", num: "17", title: "Test Results & Reflection" },
      ],
    },
  ];

  const allNavItems = chapters.flatMap((c) => c.items);

  // 9-Week Timeline Data
  const timelineWeeks = [
    { week: "W1–W2", phase: "Observation", title: "Workflow Observation", desc: "Mapped the existing pipeline lifecycle across node creation, Elyra, execution and debugging." },
    { week: "W3", phase: "Walkthroughs", title: "Developer Walkthroughs", desc: "Worked with developers to understand how node YAML, Python logic, ports and execution metadata were structured." },
    { week: "W4", phase: "Teardown", title: "Tool Teardown", desc: "Compared how the existing tooling handled authoring, execution, logs, artifacts and iteration." },
    { week: "W5", phase: "Synthesis", title: "Synthesis", desc: "Separated problems into three groups: Create → Iterate → Run" },
    { week: "W6–W7", phase: "Design", title: "Interaction Design", desc: "Explored structured node creation, code editing, versioning, validation and runtime inspection." },
    { week: "W8", phase: "Prototype", title: "Hi-Fi Prototype", desc: "Connected node creation, canvas configuration and execution into one end-to-end experience." },
    { week: "W9", phase: "Testing", title: "Testing", desc: "Tested whether users could build, run and diagnose a pipeline without reconstructing context across separate tools." },
  ];

  // 14 Comprehensive Production Screens Data
  const pipelineScreens = [
    {
      step: "01",
      pillar: "pillar1",
      pillarName: "Pillar 1: Spatial Canvas & Drawer",
      title: "Visual DAG Canvas",
      url: "https://unified-canvas.aidtaas.com/workspace/dag-01",
      headline: "Visual DAG Canvas & Left Palette (with Multi-Tab Overflow)",
      description: "Categorized left palette featuring Data Ingestion, Validation, Feature Engineering, and Model Training bricks with live dot-grid, bezier wiring, and horizontal pipeline tabs with '+10' overflow dropdown.",
      researchAnchor: "Users lost spatial continuity when building complex pipelines across multi-node DAGs.",
      whyThisDesign: "Preserves the complete graph topology in one view without forced navigation jumps.",
      whatItAvoids: "Rigid straight lines and opaque non-draggable bricks without visual port handles.",
      image: "/images/case-study/unified-canvas/01_canvas_multitab.png",
    },
    {
      step: "02",
      pillar: "pillar1",
      pillarName: "Pillar 1: Spatial Canvas & Drawer",
      title: "Node Config Drawer",
      url: "https://unified-canvas.aidtaas.com/nodes/config",
      headline: "Node Configuration Right Flyout Drawer",
      description: "Pinned flyout right drawer displaying parameters, artifact inputs, purple output chips, Kubernetes pod annotations, and version history without obscuring neighboring pipeline nodes.",
      researchAnchor: "Full-page settings modals took users away from neighboring pipeline nodes.",
      whyThisDesign: "Side drawer maintains visual context of upstream dependencies while editing node properties.",
      whatItAvoids: "Modal dialogues that obscure canvas topology during port mapping.",
      image: "/images/case-study/unified-canvas/02_node_config_drawer.png",
    },
    {
      step: "03",
      pillar: "pillar2",
      pillarName: "Pillar 2: Node Creation & AI Architecture",
      title: "Create Node (V1)",
      url: "https://unified-canvas.aidtaas.com/nodes/create/step1",
      headline: "Create New Node Wizard (V1 Power-User Modal)",
      description: "Structured 4-step wizard ensuring node names, execution types, and descriptions are valid before code generation.",
      researchAnchor: "V1 was designed for power users who knew Docker commands and raw YAML syntax.",
      whyThisDesign: "Guarantees that foundational metadata is valid before runtime bindings.",
      whatItAvoids: "Unguided blank code templates with undefined runtime variables.",
      image: "/images/case-study/unified-canvas/03_create_node_step1.png",
    },
    {
      step: "04",
      pillar: "pillar2",
      pillarName: "Pillar 2: Node Creation & AI Architecture",
      title: "Inputs & Outputs Schema",
      url: "https://unified-canvas.aidtaas.com/nodes/create/step2",
      headline: "Inputs & Outputs Schema Table (Step 2)",
      description: "Explicit typed interface table for Inputs & Outputs with type enforcement (Parameter, Artifact, Tensor, String, JSON).",
      researchAnchor: "Silent shape mismatches and type errors accounted for 68% of first-run pipeline crashes.",
      whyThisDesign: "Forces explicit interface contracts between connected nodes.",
      whatItAvoids: "Dynamic untyped runtime bindings that crash in production.",
      image: "/images/case-study/unified-canvas/04_inputs_outputs_step2.png",
    },
    {
      step: "05",
      pillar: "pillar2",
      pillarName: "Pillar 2: Node Creation & AI Architecture",
      title: "Node Logic & Commands",
      url: "https://unified-canvas.aidtaas.com/nodes/create/step3",
      headline: "Node Logic, Image & Run Commands (Step 3)",
      description: "Clean Docker image upload, dependency install commands, and syntax-highlighted code editor with automatic variable injection.",
      researchAnchor: "Data scientists spent 45+ minutes writing boilerplate plumbing instead of domain logic.",
      whyThisDesign: "Separates container infrastructure from Python algorithmic code.",
      whatItAvoids: "Forcing users to manually wire filesystem paths and socket connections.",
      image: "/images/case-study/unified-canvas/05_node_logic_step3.png",
    },
    {
      step: "06",
      pillar: "pillar2",
      pillarName: "Pillar 2: Node Creation & AI Architecture",
      title: "Python Code View",
      url: "https://unified-canvas.aidtaas.com/nodes/code",
      headline: "Node Code View — Every Node is Python Code",
      description: "Side-by-side split screen showing the visual node on the left and full inspectable/editable Python & YAML contract on the right.",
      researchAnchor: "Engineers demanded full transparency: visual nodes must never be opaque black boxes.",
      whyThisDesign: "Bridges the gap between visual orchestration and code-first engineers.",
      whatItAvoids: "Proprietary closed-source node formats that lock engineers into proprietary runtimes.",
      image: "/images/case-study/unified-canvas/06_node_code_view.png",
    },
    {
      step: "07",
      pillar: "pillar2",
      pillarName: "Pillar 2: Node Creation & AI Architecture",
      title: "AI Node Creation (Aeon)",
      url: "https://unified-canvas.aidtaas.com/nodes/ai-create",
      headline: "AI-Assisted Node Creation with Aeon Copilot (V2 No-Code)",
      description: "Full-screen creation suite paired with Aeon AI copilot: prompts generate typed schemas, categories, and Python logic instantly without code.",
      researchAnchor: "Non-technical analysts struggled with manual I/O mapping and requested natural language scaffolding.",
      whyThisDesign: "Empowers domain experts to build ML pipelines while enforcing production schema rules.",
      whatItAvoids: "Replacing power-user controls with a generic chatbot; Aeon scaffolds the exact typed contract.",
      image: "/images/case-study/unified-canvas/07_ai_assisted_node_creation.png",
    },
    {
      step: "08",
      pillar: "pillar3",
      pillarName: "Pillar 3: Discovery & Enterprise Operations",
      title: "Node & Brick Library",
      url: "https://unified-canvas.aidtaas.com/library",
      headline: "Node & ML Brick Library (Org Sharing & Marketplace)",
      description: "Unified Brick Library with scope filtering (Private, Published to Org, Marketplace) and live usage metrics.",
      researchAnchor: "Enterprise teams recreated identical ML bricks in isolation because there was no unified discovery catalog.",
      whyThisDesign: "Drives component reusability and standardized engineering across teams.",
      whatItAvoids: "Unmoderated public catalogs without version control, author attribution, and access permission gates.",
      image: "/images/case-study/unified-canvas/08_node_brick_library.png",
    },
    {
      step: "09",
      pillar: "pillar3",
      pillarName: "Pillar 3: Discovery & Enterprise Operations",
      title: "Home Tab & Hub",
      url: "https://unified-canvas.aidtaas.com/home",
      headline: "Home Tab — Enterprise Workflow Operations & Telemetry",
      description: "Unified Home dashboard featuring Activity Summary stats, interactive Activity Log timeline, and mini-map DAG cards.",
      researchAnchor: "Engineers and managers lacked a high-level operational overview to track workflow health and telemetry.",
      whyThisDesign: "Single pane of glass for organizational pipeline health and deployment tracking.",
      whatItAvoids: "Cluttered list-only views that hide workflow topology and force users to open each canvas to inspect health.",
      image: "/images/case-study/unified-canvas/09_home_tab_all_workflows.png",
    },
    {
      step: "10",
      pillar: "pillar4",
      pillarName: "Pillar 4: The Cockpit Runtime & Diagnostics",
      title: "Cockpit Live Runtime",
      url: "https://unified-canvas.aidtaas.com/cockpit/runtime",
      headline: "Cockpit Live Runtime — Customer Onboarding Execution",
      description: "Unified Cockpit bottom drawer featuring Run Quality (3/5 Done, 1 Failed, 4 Warnings, Breached SLA), Resource Usage, and live step execution table.",
      researchAnchor: "Scrambling across 4 disconnected monitoring tools cost 18 minutes per failed run diagnosis.",
      whyThisDesign: "Pinned drawer preserves graph orientation while streaming live logs and metrics.",
      whatItAvoids: "Separate monitoring dashboards that force users to leave the canvas during execution.",
      image: "/images/case-study/unified-canvas/10_cockpit_live_runtime.png",
    },
    {
      step: "11",
      pillar: "pillar4",
      pillarName: "Pillar 4: The Cockpit Runtime & Diagnostics",
      title: "Clone Run Modal",
      url: "https://unified-canvas.aidtaas.com/cockpit/clone",
      headline: "Clone Run Modal Dialogue & Configuration",
      description: "Direct Clone Run modal with pre-filled run names, dataset version selection, and 1-click isolated retry.",
      researchAnchor: "Re-running full pipelines for single-step fixes wasted hundreds of compute dollars.",
      whyThisDesign: "Enables single-step replay with preserved upstream caches.",
      whatItAvoids: "Forcing full-pipeline execution when only a single downstream step required debugging.",
      image: "/images/case-study/unified-canvas/11_clone_run_modal.png",
    },
    {
      step: "12",
      pillar: "pillar4",
      pillarName: "Pillar 4: The Cockpit Runtime & Diagnostics",
      title: "Cockpit Logs & Actions",
      url: "https://unified-canvas.aidtaas.com/cockpit/logs",
      headline: "Cockpit Logs View — Severity Badges & Recommended Actions",
      description: "Severity-tagged logs (Info, Warning, Error) with timestamped audit trails and actionable 'Recommended Action' shortcuts.",
      researchAnchor: "Terminal stdout logs lacked visual context, forcing manual line-by-line debugging.",
      whyThisDesign: "Directly associates terminal lines with the active node and offers inline fixes.",
      whatItAvoids: "Unformatted text dumps without error categorization or recommended actions.",
      image: "/images/case-study/unified-canvas/12_cockpit_logs_view.png",
    },
    {
      step: "13",
      pillar: "pillar4",
      pillarName: "Pillar 4: The Cockpit Runtime & Diagnostics",
      title: "Cockpit Artifacts View",
      url: "https://unified-canvas.aidtaas.com/cockpit/artifacts",
      headline: "Cockpit Artifacts View — Produced Tables & Models",
      description: "Comprehensive Artifact table listing output datasets, feature tables, weights, and evaluation reports with exact byte sizes.",
      researchAnchor: "Teams couldn't trace which dataset or model version produced a downstream regression.",
      whyThisDesign: "Immutable artifact catalog directly linked to the specific execution run.",
      whatItAvoids: "Untracked intermediate artifacts stored in ephemeral pod storage.",
      image: "/images/case-study/unified-canvas/13_cockpit_artifacts_view.png",
    },
    {
      step: "14",
      pillar: "pillar4",
      pillarName: "Pillar 4: The Cockpit Runtime & Diagnostics",
      title: "Issues & Failures",
      url: "https://unified-canvas.aidtaas.com/cockpit/issues",
      headline: "Cockpit Issues & Failure Diagnosis — SLA & Critical Errors",
      description: "Dedicated Issues & Failures tab categorizing Critical, Warning, and SLA breaches with direct links to affected rows.",
      researchAnchor: "Errors were surfaced as cryptic stack traces without recommended remediation steps.",
      whyThisDesign: "Ranks failures by severity and guides data scientists directly to root causes.",
      whatItAvoids: "Generic 500 error codes that conceal root causes from data scientists.",
      image: "/images/case-study/unified-canvas/14_cockpit_issues_failures_view.png",
    },
  ];

  // 14 UX States Data
  const uxStates = [
    { id: "empty-canvas", cat: "config", title: "EMPTY_CANVAS", dot: "bg-slate-400", desc: "No nodes yet. Direct users toward the component library or node creation." },
    { id: "node-draft", cat: "config", title: "NODE_DRAFT", dot: "bg-amber-400", desc: "Metadata exists but logic or required inputs are incomplete." },
    { id: "config-incomplete", cat: "config", title: "CONFIG_INCOMPLETE", dot: "bg-amber-500", desc: "Required configuration is missing. Highlight the exact field or port." },
    { id: "version-available", cat: "config", title: "VERSION_AVAILABLE", dot: "bg-blue-400", desc: "A newer or previous node version exists. Make the active version explicit." },
    { id: "version-conflict", cat: "config", title: "VERSION_CONFLICT", dot: "bg-amber-500", desc: "The pipeline references a different version than the one currently being edited." },
    { id: "pipeline-ready", cat: "config", title: "PIPELINE_READY", dot: "bg-emerald-500", desc: "Connections and required configuration pass validation." },
    { id: "running", cat: "runtime", title: "RUNNING_STREAM", dot: "bg-blue-500", desc: "Node-level status updates while editing is locked." },
    { id: "partial-success", cat: "runtime", title: "PARTIAL_SUCCESS", dot: "bg-amber-500", desc: "Completed, failed and skipped branches remain visually distinct." },
    { id: "failed-run", cat: "error", title: "FAILED_RUN_ANCHOR", dot: "bg-red-500", desc: "The failed node is selected and its error context is immediately available." },
    { id: "logs-loading", cat: "runtime", title: "LOGS_STREAM_CONNECTING", dot: "bg-blue-400", desc: "Preserve layout while runtime telemetry connects." },
    { id: "permission-restricted", cat: "error", title: "PERMISSION_RESTRICTED", dot: "bg-purple-500", desc: "Explain why protected code, artifacts or actions are unavailable." },
    { id: "run-cancelled", cat: "runtime", title: "RUN_CANCELLED", dot: "bg-slate-500", desc: "Preserve the last valid execution state." },
    { id: "run-completed", cat: "runtime", title: "RUN_COMPLETED_SUCCESS", dot: "bg-emerald-500", desc: "Summarise the run and make comparison/history available." },
    { id: "compare-previous", cat: "runtime", title: "COMPARE_PREVIOUS_RUN", dot: "bg-blue-500", desc: "Inspect differences between versions or previous executions." },
  ];

  const filteredUXStates = uxStates.filter((s) =>
    activeUXStateFilter === "all" ? true : s.cat === activeUXStateFilter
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
      const { id, el } = sectionElements[i];
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top - containerTop <= 180) {
          setActiveSectionId(id);
          setVisitedSections((prev) => new Set([...prev, id]));
          break;
        }
      }
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSectionId(id);
      setVisitedSections((prev) => new Set([...prev, id]));
    }
  };

  return (
    <div className="relative h-screen w-screen bg-[#FAFAFA] text-[#0F172A] font-sans antialiased overflow-hidden flex flex-col selection:bg-blue-100 selection:text-blue-900">
      {/* ─── BLURRED NDA MODAL OVERLAY (AUTHENTIC FIGMA CANVAS CRAFT THEME) ─── */}
      <AnimatePresence>
        {isLocked && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 selection:bg-[#2563EB] selection:text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg bg-white/95 backdrop-blur-xl border-2 border-[#2563EB] rounded-2xl p-7 sm:p-9 shadow-2xl space-y-5 text-left select-none ring-4 ring-[#2563EB]/10 overflow-visible"
            >
              {/* 1. Tactile Washi Tape Pin on Top */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 pointer-events-none z-30">
                <WashiTape color="blue" rotation={-2} className="w-24 h-6" />
              </div>

              {/* 2. Figma Corner Selection Box Square Handles */}
              <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -top-1.5 -left-1.5 z-30 shadow-xs" />
              <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -top-1.5 -right-1.5 z-30 shadow-xs" />
              <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -bottom-1.5 -left-1.5 z-30 shadow-xs" />
              <span className="w-2.5 h-2.5 bg-white border-2 border-[#2563EB] absolute -bottom-1.5 -right-1.5 z-30 shadow-xs" />

              {/* 3. Figma Grey Container Live Dimension Callout Tag */}
              <div className="absolute -top-3.5 right-6 px-2.5 py-0.5 bg-slate-100 border border-slate-300/90 text-slate-800 rounded-md font-mono text-[10px] font-bold shadow-xs flex items-center gap-1.5 z-30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>● Frame: NDA Vault · 460 × 520</span>
              </div>

              {/* 4. Top Header Row: Eyebrow + NDA Status Pill */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2 font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                  <span className="px-3 py-0.5 bg-white border border-slate-200 text-[#2563EB] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
                    <Sparkles size={12} className="text-[#2563EB]" />
                    <span>MOBIUS // UNIFIED CANVAS</span>
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 font-mono text-[11px] font-bold text-amber-800 shadow-2xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                  <span>NDA PROTECTED 🔒</span>
                </div>
              </div>

              {/* 5. Heading & Casual Subtitle */}
              <div className="space-y-1.5">
                <h2 className="text-knockout font-handwriting font-bold text-3xl sm:text-4xl text-[#0F172A] tracking-tight leading-tight">
                  ML Pipeline Telemetry Cockpit ⚡
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Contains proprietary INR 100Cr+ enterprise telemetry workflows and spatial canvas architectures. Please enter client passcode to decrypt.
                </p>
                <div className="font-handwriting text-base text-slate-400 select-none">
                  (confidential enterprise telemetry · recruiters can use quick unlock below 🔑)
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
                      className="text-[#2563EB] hover:underline font-bold cursor-pointer"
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
                      placeholder="Enter passcode (e.g. mobius or design)..."
                      className={`w-full px-4 py-2.5 bg-slate-50 border rounded-xl font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all ${
                        passwordError
                          ? "border-red-500 ring-2 ring-red-100 bg-red-50/30"
                          : "border-slate-300 focus:border-[#2563EB] focus:ring-4 focus:ring-blue-100"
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
                      <span>⚠️ Incorrect passcode. Try &apos;mobius&apos; or click Quick Unlock below.</span>
                    </motion.p>
                  )}

                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-[11px] font-mono text-blue-900"
                    >
                      💡 Passkey: <code className="font-bold text-[#2563EB] bg-white px-1.5 py-0.5 rounded border border-blue-200">mobius</code> or <code className="font-bold text-[#2563EB] bg-white px-1.5 py-0.5 rounded border border-blue-200">design</code>
                    </motion.div>
                  )}
                </div>

                {/* Primary Decrypt Button */}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#2563EB] hover:bg-blue-700 active:scale-95 text-white font-mono font-bold text-xs uppercase tracking-wider rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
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

              {/* 8. Live Figma Multiplayer Cursor Badge on Bottom-Right */}
              <div className="absolute -bottom-4 -right-4 pointer-events-none z-40 hidden sm:flex items-start">
                <svg className="w-4 h-4 text-[#E62E9B] drop-shadow-sm -mr-0.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5.5 3.5l14 7-6.5 2-2 6.5-5.5-15.5z"/>
                </svg>
                <div className="bg-[#E62E9B] px-2.5 py-1 rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-md flex flex-col text-left leading-none ml-0.5">
                  <span className="text-[9px] font-sans font-medium text-white/85">Yash (Designer)</span>
                  <span className="text-[11px] font-sans font-bold text-white mt-0.5">entering passcode 🔒</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`flex-1 flex flex-col overflow-hidden ${isLocked ? "filter blur-sm pointer-events-none select-none" : ""}`}>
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
            <span className="font-bold text-slate-900">Unified Canvas</span>
            <span>/</span>
            <span>ML Pipeline Execution &amp; Inspection</span>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <button
            onClick={() => scrollToSection("key-screens")}
            className="px-3.5 py-1.5 bg-[#0F172A] hover:bg-[#2563EB] text-white rounded-full font-bold transition-all flex items-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer"
          >
            <span>Final Screens ➔</span>
          </button>

          <span className="text-slate-400 font-bold hidden md:inline">9-Week Case Study</span>
          <span className="px-3.5 py-1 rounded-full bg-blue-50 text-[#2563EB] font-bold border border-blue-100 shadow-2xs">
            Senior Product Designer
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
          className="hidden lg:flex w-72 xl:w-80 shrink-0 my-3 ml-4 mr-2 h-[calc(100%-1.5rem)] overflow-y-auto custom-scrollbar select-none p-5 flex-col justify-between z-20 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-lg shadow-slate-900/5 ring-1 ring-slate-900/5"
        >
          <div className="space-y-3.5">
            {/* Minimal Accessible Index Header */}
            <div className="space-y-1 pb-3 border-b border-slate-100">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span>CASE STUDY INDEX</span>
                <span className="text-[#2563EB]">20 SECTIONS</span>
              </div>
              <h3 className="font-sans text-sm font-black text-slate-900 tracking-tight">Unified Canvas ML Pipeline</h3>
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
                              : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 font-medium"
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
                              isActive ? "text-[#2563EB] font-bold" : "text-slate-500 font-bold"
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
            <span>UNIFIED CANVAS</span>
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
          {/* ─── 01. COVER & HERO ─── */}
          <motion.section
            id="cover"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-2"
          >
            {/* Header Metadata */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                <span className="px-3 py-1 bg-blue-50 border border-blue-200 text-[#1E40AF] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
                  <Sparkles size={12} className="text-[#2563EB]" />
                  <span>ML TOOLING // 9-WEEK SPRINT</span>
                </span>
                <span className="text-slate-400">· PRODUCT DESIGNER · UNIFIED CANVAS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.06]">
                Building, Versioning &amp; Debugging ML Pipelines in One Workspace
              </h1>

              <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2 shadow-sm border border-slate-800">
                <div className="flex items-center gap-2 font-mono text-xs text-blue-400 font-bold uppercase">
                  <Workflow size={14} />
                  <span>THE CORE SHIFT</span>
                </div>
                <p className="text-sm sm:text-base font-sans text-slate-200 leading-relaxed">
                  From manually defining nodes in YAML, building workflows in Elyra and monitoring runs in Kubeflow — to <strong className="text-white underline decoration-blue-500 decoration-2">one continuous ML pipeline workflow</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500 pt-1">
                <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 font-bold">PM</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 font-bold">ML Eng</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 font-bold">Frontend Eng</span>
                <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 font-bold">Backend Eng</span>
                <span className="text-slate-400">· Product Designer</span>
              </div>
            </div>

            {/* Visual Workflow Transformation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-red-50/50 border border-red-200 space-y-2">
                <span className="font-mono text-xs font-bold text-red-600 uppercase flex items-center gap-1.5">
                  <X size={14} className="text-red-500" />
                  <span>Before: Fragmented Tooling</span>
                </span>
                <div className="grid grid-cols-2 gap-2 font-mono text-xs text-slate-700">
                  <div className="p-2 bg-white rounded-lg border border-red-100 shadow-2xs">YAML Files</div>
                  <div className="p-2 bg-white rounded-lg border border-red-100 shadow-2xs">Elyra Canvas</div>
                  <div className="p-2 bg-white rounded-lg border border-red-100 shadow-2xs">Kubeflow Runs</div>
                  <div className="p-2 bg-white rounded-lg border border-red-100 shadow-2xs">Orphaned Logs</div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-2">
                <span className="font-mono text-xs font-bold text-[#2563EB] uppercase flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-blue-600" />
                  <span>After: Unified Canvas</span>
                </span>
                <div className="grid grid-cols-2 gap-2 font-mono text-xs text-slate-800 font-bold">
                  <div className="p-2 bg-white rounded-lg border border-blue-100 shadow-2xs text-[#2563EB]">Structured Node I/O</div>
                  <div className="p-2 bg-white rounded-lg border border-blue-100 shadow-2xs text-[#2563EB]">Pre-flight Linting</div>
                  <div className="p-2 bg-white rounded-lg border border-blue-100 shadow-2xs text-[#2563EB]">Pinned Cockpit Panel</div>
                  <div className="p-2 bg-white rounded-lg border border-blue-100 shadow-2xs text-[#2563EB]">Node-Anchored Errors</div>
                </div>
              </div>
            </div>

            {/* Hero Original Screenshot */}
            <div className="relative pt-2 space-y-2">
              <div className="relative overflow-hidden rounded-2xl shadow-xl border border-slate-200">
                <img
                  src="/images/case-study/unified-canvas/hero_thumbnail.jpg"
                  alt="Unified Canvas Workspace"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="flex items-center justify-between font-mono text-[11px] text-slate-500 pt-1 border-b border-slate-100 pb-2">
                <span className="font-bold text-slate-900">PRODUCTION CANVAS // AROUND v2.10</span>
                <span className="text-blue-600 font-bold">0 ALT-TABS · 18m ➔ 2m DIAGNOSIS</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://www.figma.com"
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

          {/* ─── 02. WHERE THIS SITS ─── */}
          <motion.section
            id="context"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                02 // WHERE THIS SITS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                One Canvas, Multiple Engines
              </h2>
            </div>

            <p className="text-slate-600 font-sans leading-relaxed text-sm sm:text-base">
              Mobius was building a common workspace for creating and running enterprise workflows across multiple orchestration engines. Unified Canvas gave builders one visual environment instead of requiring a different interaction model for every underlying engine.
            </p>

            {/* 4 Engine Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <Workflow className="w-5 h-5 text-slate-400" />
                <span className="font-mono text-xs font-bold text-slate-700 block">BPMN Workflows</span>
                <span className="text-[10px] font-mono text-slate-400">Business Processes</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <Database className="w-5 h-5 text-slate-400" />
                <span className="font-mono text-xs font-bold text-slate-700 block">ETL Pipelines</span>
                <span className="text-[10px] font-mono text-slate-400">Data Engineering</span>
              </div>
              <div className="p-4 rounded-xl bg-blue-50/80 border-2 border-[#2563EB] shadow-xs space-y-2">
                <Sparkles className="w-5 h-5 text-[#2563EB]" />
                <span className="font-mono text-xs font-bold text-[#2563EB] block">ML Pipelines</span>
                <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-[9px] font-bold inline-block">THIS CASE STUDY</span>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <Network className="w-5 h-5 text-slate-400" />
                <span className="font-mono text-xs font-bold text-slate-700 block">LLM &amp; Agents</span>
                <span className="text-[10px] font-mono text-slate-400">Autonomous Flows</span>
              </div>
            </div>

            {/* Core Focus Horizontal Pipeline Flow */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <span className="font-mono text-xs font-bold text-slate-900 uppercase block border-b border-slate-100 pb-2">
                Core Focus: The ML Pipeline Lifecycle
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 font-mono text-[11px] text-center">
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 font-bold">1. Create Node</div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 font-bold">2. Configure I/O</div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 font-bold">3. Write Logic</div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 font-bold">4. Version Node</div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 font-bold">5. Build DAG</div>
                <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-700 font-bold">6. Run Cockpit</div>
                <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">7. Understand</div>
              </div>
            </div>
          </motion.section>

          {/* ─── 03. USER DISCOVERY ─── */}
          <motion.section
            id="current-journey"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-slate-400 font-bold uppercase tracking-wider">
                03 // USER DISCOVERY
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                I Followed the Pipeline, Not Just the Canvas
              </h2>
            </div>

            {/* 5-Step Fragmented Workflow Visual Diagram */}
            <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4 shadow-lg border border-slate-800">
              <span className="font-mono text-xs font-bold text-red-400 uppercase tracking-wider block border-b border-slate-800 pb-2 flex items-center gap-2">
                <AlertTriangle size={14} />
                <span>Observed Fragmented User Workflow (5 Context Jumps)</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 font-mono text-xs text-center">
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                  <span className="text-red-400 font-bold block text-[10px]">STEP 01</span>
                  <span>YAML + Python</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                  <span className="text-red-400 font-bold block text-[10px]">STEP 02</span>
                  <span>Elyra DAG</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                  <span className="text-amber-400 font-bold block text-[10px]">STEP 03</span>
                  <span>Run Pipeline</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                  <span className="text-red-400 font-bold block text-[10px]">STEP 04</span>
                  <span>Kubeflow</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                  <span className="text-red-400 font-bold block text-[10px]">STEP 05</span>
                  <span>Terminal Logs</span>
                </div>
              </div>
            </div>

            {/* 3 Visual Problem Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-mono text-xs font-bold text-slate-900 uppercase">01 · Repetitive</span>
                  <Code2 className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Node creation was repetitive</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  YAML held predictable metadata (name, inputs, outputs, version) while Python held logic. Both were treated as code even though only one required programming.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-mono text-xs font-bold text-slate-900 uppercase">02 · Duplication</span>
                  <Copy className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Experimentation created duplicates</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Editing an existing component created another node instead of preserving identity. The system treated an iteration as a new object instead of a version.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-mono text-xs font-bold text-slate-900 uppercase">03 · Canvas Silent</span>
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Canvas stopped being useful at Run</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Building happened visually, but execution moved users into Kubeflow and logs. The spatial context they had while building disappeared.
                </p>
              </div>
            </div>

            {/* Framing Shift Banner */}
            <div className="p-5 rounded-2xl bg-blue-50/70 border-2 border-[#2563EB] space-y-2">
              <span className="font-mono text-[11px] text-blue-700 font-bold uppercase tracking-wider block">
                THE CORE QUESTION SHIFT
              </span>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-1">
                <span className="text-xs font-mono text-slate-400 line-through">How do I design a better canvas?</span>
                <span className="text-blue-600 font-bold hidden sm:inline">➔</span>
                <span className="text-base sm:text-lg font-serif italic font-bold text-slate-900">
                  &ldquo;How do I preserve the engineer's context through the entire pipeline lifecycle?&rdquo;
                </span>
              </div>
            </div>
          </motion.section>

          {/* ─── 04. THE EVIDENCE & DATA VIZ ─── */}
          <motion.section
            id="the-numbers"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                04 // THE EVIDENCE &amp; DATA VIZ
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Three Breaks in One Workflow
              </h2>
            </div>

            {/* 3 Bottleneck Spec Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase block">YAML + Python</span>
                <span className="text-xs font-bold text-slate-800 block">Two responsibilities treated as one coding task</span>
                <p className="text-xs text-slate-500 font-sans">Predictable metadata and actual program logic were authored the same way.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase block">Repeated Node Creation</span>
                <span className="text-xs font-bold text-slate-800 block">Iteration had no clear version model</span>
                <p className="text-xs text-slate-500 font-sans">Changing a component produced another node instead of preserving evolution.</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="font-mono text-xs font-bold text-[#2563EB] uppercase block">4+ Tool Context</span>
                <span className="text-xs font-bold text-slate-800 block">Execution broke away from authoring</span>
                <p className="text-xs text-slate-500 font-sans">Built visually but required separate environments to understand runtime.</p>
              </div>
            </div>

            {/* Visual Metric Callout Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-red-50/60 border border-red-200 space-y-1">
                <div className="text-4xl font-black font-mono tracking-tight text-red-600">5 / 7</div>
                <div className="text-xs font-bold text-slate-900">Could Not Identify Failing Brick</div>
                <div className="text-[11px] text-slate-600 leading-tight">Execution errors were disconnected from the visual component responsible.</div>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-1">
                <div className="text-4xl font-black font-mono tracking-tight text-emerald-600">0</div>
                <div className="text-xs font-bold text-slate-900">External Log Switches</div>
                <div className="text-[11px] text-slate-600 leading-tight">Participants inspected tested failure scenario without leaving workspace.</div>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-1">
                <div className="text-lg font-black font-mono tracking-tight text-[#2563EB]">Continuous Model</div>
                <div className="text-xs font-bold text-slate-900">One Continuous Mental Model</div>
                <div className="text-[11px] text-slate-600 leading-tight">Make config, logic, versioning and runtime feel like states of the same system.</div>
              </div>
            </div>
          </motion.section>

          {/* ─── 05. 9-WEEK TIMELINE TRACK ─── */}
          <motion.section
            id="scope"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                05 // 9-WEEK TIMELINE TRACK
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                From Code Anatomy to Runtime Testing
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {timelineWeeks.map((tw, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedTimelineWeek(idx)}
                  className={`p-3 rounded-xl text-left font-mono transition-all ${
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

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
              <div className="flex items-center justify-between font-mono text-xs border-b border-slate-100 pb-2">
                <span className="font-bold text-slate-900">{timelineWeeks[selectedTimelineWeek].week} · {timelineWeeks[selectedTimelineWeek].title}</span>
                <span className="text-blue-600 font-bold">{timelineWeeks[selectedTimelineWeek].phase}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                {timelineWeeks[selectedTimelineWeek].desc}
              </p>
            </div>
          </motion.section>

          {/* ─── 06. COMPETITIVE TEARDOWNS ─── */}
          <motion.section
            id="research"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                06 // COMPETITIVE TEARDOWNS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What Each Tool Did Well — and Where the Workflow Broke
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "Elyra", desc: "Strong visual pipeline authoring. But node creation still depended heavily on manually defined components, and execution moved users away.", kept: "visual DAG mental model", changed: "authoring & execution no longer separate products" },
                { name: "Kubeflow", desc: "Strong pipeline execution and runtime visibility. But users had to relocate the same pipeline inside another system after building it.", kept: "execution depth", changed: "runtime information connected back to canvas" },
                { name: "MLflow / Artifact Tools", desc: "Useful run, artifact and experiment information. But organised around runs/artifacts rather than the active node.", kept: "history & artifact inspection", changed: "selected-node context follows the user" },
                { name: "Logs / Terminal", desc: "Maximum technical detail, minimum spatial context. Explains failure without making location obvious in pipeline.", kept: "technical depth", changed: "errors remain attached to source node" },
              ].map((t, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
                  <span className="font-mono text-xs font-bold text-slate-900 uppercase block border-b border-slate-100 pb-1">{t.name}</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">{t.desc}</p>
                  <div className="space-y-1 font-mono text-[11px] pt-1">
                    <div className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                      ✓ Kept: {t.kept}
                    </div>
                    <div className="px-2.5 py-1 rounded bg-blue-50 text-[#1E40AF] font-bold border border-blue-200">
                      ⚡ Changed: {t.changed}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 07. THE CORE INSIGHT ─── */}
          <motion.section
            id="insights"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                07 // THE CORE INSIGHT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Engineers Thought in Components &amp; Pipelines — Tooling Forced Files &amp; Run IDs
              </h2>
            </div>

            {/* Model Transformation Diagram */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-5 shadow-lg border border-slate-800">
              <span className="font-mono text-xs font-bold text-blue-400 uppercase tracking-wider block border-b border-slate-800 pb-2">
                Visual Model Mapping: Tooling vs Real Mental Model
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
                  <span className="text-slate-400 block text-[10px]">TOOLING BROKE TO</span>
                  <span className="text-red-400">YAML + Python</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
                  <span className="text-slate-400 block text-[10px]">TOOLING BROKE TO</span>
                  <span className="text-red-400">Duplicate Node</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
                  <span className="text-slate-400 block text-[10px]">TOOLING BROKE TO</span>
                  <span className="text-red-400">Kubeflow App</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 space-y-1">
                  <span className="text-slate-400 block text-[10px]">TOOLING BROKE TO</span>
                  <span className="text-red-400">Orphan Log</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-blue-950/60 border border-blue-500/60">
                <p className="text-base sm:text-lg font-serif italic text-blue-300">
                  &ldquo;Keep the node and pipeline as the user's source of truth, and let configuration, code, versions and runtime information attach to that model.&rdquo;
                </p>
              </div>
            </div>
          </motion.section>

          {/* ─── 08. FIVE GROUNDED RULES ─── */}
          <motion.section
            id="design-principles"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                08 // FIVE GROUNDED RULES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Five Rules That Shaped the System
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {[
                { id: "P01", title: "Form Metadata", desc: "Predictable config doesn't require hand-written code." },
                { id: "P02", title: "Code for Logic", desc: "Keep code where code provides real control." },
                { id: "P03", title: "Node Versioning", desc: "An iteration is a version, not a new identity." },
                { id: "P04", title: "Live Graph", desc: "Canvas stays source of truth through execution." },
                { id: "P05", title: "Node Context", desc: "Runtime info stays attached to source node." },
              ].map((rule) => (
                <div key={rule.id} className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2">
                  <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 inline-block">{rule.id}</span>
                  <strong className="text-xs font-bold text-slate-900 block">{rule.title}</strong>
                  <p className="text-[11px] text-slate-600 font-sans leading-normal">{rule.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 09. ARCHITECTURAL COMPARISON ─── */}
          <motion.section
            id="before-after"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                09 // ARCHITECTURAL COMPARISON
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Before &amp; After: One Pipeline, Fewer Context Breaks
              </h2>
            </div>

            {/* Visual Side-by-Side Flowcharts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-red-50/40 border border-red-200 space-y-3">
                <span className="font-mono text-xs font-bold text-red-600 uppercase flex items-center gap-1.5 border-b border-red-200 pb-2">
                  <X size={14} />
                  <span>Before: 13 Fragmented Steps</span>
                </span>
                <div className="space-y-1.5 font-mono text-xs text-slate-700">
                  <div className="p-2 bg-white rounded border border-red-100">Create component ➔ Write YAML manually</div>
                  <div className="p-2 bg-white rounded border border-red-100">Write Python logic ➔ Edit component</div>
                  <div className="p-2 bg-white rounded border border-red-100">Create duplicate node ➔ Build Elyra DAG</div>
                  <div className="p-2 bg-white rounded border border-red-100">Run pipeline ➔ Move to Kubeflow</div>
                  <div className="p-2 bg-white rounded border border-red-100">Find run ➔ Open logs ➔ Debug failure</div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-blue-50/40 border border-blue-200 space-y-3">
                <span className="font-mono text-xs font-bold text-[#2563EB] uppercase flex items-center gap-1.5 border-b border-blue-200 pb-2">
                  <CheckCircle2 size={14} />
                  <span>After: One Continuous Workflow</span>
                </span>
                <div className="space-y-1.5 font-mono text-xs text-slate-800 font-bold">
                  <div className="p-2 bg-white rounded border border-blue-200 text-[#2563EB]">Create node ➔ Form metadata ➔ Python logic</div>
                  <div className="p-2 bg-white rounded border border-blue-200 text-[#2563EB]">Save version ➔ Build visual DAG</div>
                  <div className="p-2 bg-white rounded border border-blue-200 text-[#2563EB]">Pre-run validation ➔ Execute in workspace</div>
                  <div className="p-2 bg-white rounded border border-blue-200 text-[#2563EB]">Brick status ➔ Pinned Cockpit telemetry</div>
                  <div className="p-2 bg-white rounded border border-blue-200 text-[#2563EB]">Click node ➔ Inspect logs ➔ Fix &amp; re-run</div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 10. THE CORE INNOVATION ─── */}
          <motion.section
            id="the-cockpit"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                10 // THE CORE INNOVATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Building the Cockpit
              </h2>
            </div>

            {/* Panel vs Page Rationale */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase">Canvas = Where</span>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Preserves spatial orientation, pipeline topology, and upstream/downstream connections.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="font-mono text-xs font-bold text-[#2563EB] uppercase">Cockpit = What</span>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Pinned bottom drawer answers what is happening without destroying graph context.
                </p>
              </div>
            </div>

            {/* 7 Visual Tab Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {[
                { tab: "Logs", desc: "Terminal stdout", icon: "📋" },
                { tab: "Files", desc: "Generated outputs", icon: "📁" },
                { tab: "Metrics", desc: "SLA performance", icon: "📊" },
                { tab: "Artifacts", desc: "Persisted models", icon: "📦" },
                { tab: "Errors", desc: "Root cause & line", icon: "✖" },
                { tab: "History", desc: "Previous runs", icon: "🕒" },
                { tab: "Overview", desc: "Full pipeline", icon: "🌐" },
              ].map((t, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 font-mono text-xs space-y-1 shadow-2xs">
                  <div className="flex items-center gap-1">
                    <span>{t.icon}</span>
                    <strong className="text-slate-900">{t.tab}</strong>
                  </div>
                  <span className="text-[10px] text-slate-400 block">{t.desc}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-blue-50/80 text-[#1E40AF] text-xs font-mono border border-blue-200">
              <strong>BRICK-SELECTION FILTERING:</strong> Selecting a node automatically scopes the Cockpit to that node. The node you're looking at is the node the Cockpit tells you about.
            </div>

            {/* Production Cockpit Screenshot Showcase */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-slate-900 font-bold">COCKPIT LIVE RUNTIME ARCHITECTURE</span>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto font-mono text-xs">
                  {[
                    { id: "run-activity", label: "● Live Runtime" },
                    { id: "issues", label: "✖ Issues & Failures" },
                    { id: "logs", label: "📋 Logs & Severity" },
                    { id: "artifacts", label: "📦 Artifacts & History" },
                    { id: "clone-run", label: "⎘ Clone Run Modal" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setActiveCockpitTab(t.id as any)}
                      className={`px-3 py-1 rounded-lg transition-all shrink-0 font-mono text-xs ${
                        activeCockpitTab === (t.id as any) || (activeCockpitTab === "logs" && t.id === "run-activity")
                          ? "bg-slate-900 text-white font-bold"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-200/60">
                <img
                  src={
                    activeCockpitTab === "issues"
                      ? "/images/case-study/unified-canvas/14_cockpit_issues_failures_view.png"
                      : activeCockpitTab === "logs"
                      ? "/images/case-study/unified-canvas/12_cockpit_logs_view.png"
                      : activeCockpitTab === "artifacts"
                      ? "/images/case-study/unified-canvas/13_cockpit_artifacts_view.png"
                      : activeCockpitTab === "clone-run"
                      ? "/images/case-study/unified-canvas/11_clone_run_modal.png"
                      : "/images/case-study/unified-canvas/10_cockpit_live_runtime.png"
                  }
                  alt="Cockpit View"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </motion.section>

          {/* ─── 11. INFORMATION ARCHITECTURE ─── */}
          <motion.section
            id="final-experience"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                11 // INFORMATION ARCHITECTURE &amp; VISUAL FLOWCHART
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                One Node, Multiple States of the Same Object
              </h2>
            </div>

            {/* 6-Facet Node Identity Spec Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[#2563EB] font-bold block">1. Config</span>
                <span className="text-[10px] text-slate-500 block">Name &amp; Category</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[#2563EB] font-bold block">2. Contract</span>
                <span className="text-[10px] text-slate-500 block">Inputs &amp; Outputs</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[#2563EB] font-bold block">3. Logic</span>
                <span className="text-[10px] text-slate-500 block">Python Code</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[#2563EB] font-bold block">4. Version</span>
                <span className="text-[10px] text-slate-500 block">Iteration State</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[#2563EB] font-bold block">5. Runtime</span>
                <span className="text-[10px] text-slate-500 block">Execution Status</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[#2563EB] font-bold block">6. Evidence</span>
                <span className="text-[10px] text-slate-500 block">Logs &amp; Artifacts</span>
              </div>
            </div>

            {/* SVG Live DAG Topology */}
            <div className="p-6 rounded-3xl bg-[#090D16] border border-slate-800 text-white space-y-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-white font-bold">LIVE DAG TOPOLOGY</span>
                </div>
                <span>Selecting any node moves into detail without losing graph</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-blue-400 font-bold">01 // INGEST</span>
                    <span className="text-emerald-400">✓ Done</span>
                  </div>
                  <strong className="text-sm text-white block">S3 Parquet Reader</strong>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-blue-400 font-bold">02 // NORMALIZE</span>
                    <span className="text-emerald-400">✓ Done</span>
                  </div>
                  <strong className="text-sm text-white block">Tokenizer &amp; Scale</strong>
                </div>

                <div className="p-4 rounded-2xl bg-blue-950/40 border-2 border-blue-500 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-blue-300 font-bold">03 // TRAIN</span>
                    <span className="text-blue-400 animate-pulse">● Running</span>
                  </div>
                  <strong className="text-sm text-white block">Transformer A100</strong>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2 opacity-60">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-400 font-bold">04 // REGISTER</span>
                    <span className="text-slate-500">Queued</span>
                  </div>
                  <strong className="text-sm text-white block">ML Flow Registry</strong>
                </div>
              </div>
            </div>
          </motion.section>
{/* ─── 12. CORE ML PIPELINE PRODUCT SYSTEM SHOWCASE ─── */}
          <motion.section
            id="key-screens"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 relative"
          >
            {/* Header with View Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#2563EB] rounded-full animate-pulse" />
                  <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                    12 // 14 Production Screens Showcase
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-sans">
                  The complete ML pipeline workspace architecture across 4 engineering pillars.
                </p>
              </div>

              {/* View Controls */}
              <div className="flex items-center gap-2 font-mono text-xs">
                <button
                  onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                  className={`px-3.5 py-1.5 rounded-full font-medium transition-all flex items-center gap-1.5 ${
                    isAutoPlaying
                      ? "bg-slate-900 text-white font-bold shadow-xs"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isAutoPlaying ? "Pause" : "Auto-Play"}</span>
                </button>

                <button
                  onClick={() => setIsZoomModalOpen(true)}
                  className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition-all flex items-center gap-1.5"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Fullscreen</span>
                </button>

                <button
                  onClick={() => setProductViewMode(productViewMode === "mockup" ? "interactive" : "mockup")}
                  className={`px-3.5 py-1.5 rounded-full font-medium transition-all flex items-center gap-1.5 ${
                    productViewMode === "interactive"
                      ? "bg-blue-600 text-white font-bold"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{productViewMode === "interactive" ? "Exit Simulator" : "Live Simulator"}</span>
                </button>
              </div>
            </div>

            {/* Clean 4-Pillar Filter Bar */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs border-b border-slate-100 pb-3">
              <span className="text-[11px] text-slate-400 font-bold px-1 uppercase">Pillar:</span>
              {[
                { id: "all", label: "All (14)", target: 0 },
                { id: "pillar1", label: "Pillar 1: Canvas & Config (01–02)", target: 0 },
                { id: "pillar2", label: "Pillar 2: Node Creation & AI (03–07)", target: 2 },
                { id: "pillar3", label: "Pillar 3: Discovery & Hub (08–09)", target: 7 },
                { id: "pillar4", label: "Pillar 4: Cockpit Runtime (10–14)", target: 9 },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePhaseFilter(p.id as any);
                    setProductShowcaseIndex(p.target);
                  }}
                  className={`px-3 py-1 rounded-full transition-all shrink-0 cursor-pointer ${
                    activePhaseFilter === p.id
                      ? "bg-slate-900 text-white font-bold shadow-xs"
                      : "text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* ─── SHOWCASE DISPLAY CONTAINER ─── */}
            {productViewMode === "mockup" ? (
              <div className="space-y-6">
                {/* Screen Showcase Layout: Editorial Left + Sleek Production Desktop Right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
                  {/* Left Editorial Rationale Column */}
                  <div className="lg:col-span-5 space-y-5">
                    {/* Screen Position Badge */}
                    <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                      <span className="font-bold text-slate-900 px-2.5 py-0.5 rounded-full bg-slate-100 text-[11px]">
                        Screen {pipelineScreens[productShowcaseIndex].step} of 14
                      </span>
                    </div>

                    {/* Main Headline */}
                    <div className="space-y-1">
                      <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                        {pipelineScreens[productShowcaseIndex].headline}
                      </h3>
                      <span className="font-mono text-xs text-slate-400 block">
                        {pipelineScreens[productShowcaseIndex].url}
                      </span>
                    </div>

                    {/* UX Description */}
                    <p className="text-sm text-slate-600 leading-relaxed font-sans">
                      {pipelineScreens[productShowcaseIndex].description}
                    </p>

                    {/* 3-Part Editorial Rationales (Open Non-Boxy Layout) */}
                    <div className="space-y-3 pt-2 border-t border-slate-100 text-xs font-sans">
                      <div className="border-l-2 border-slate-300 pl-4 py-1 space-y-0.5">
                        <span className="font-mono text-[10px] text-slate-400 uppercase font-bold block">Research Anchor</span>
                        <p className="text-slate-700 leading-relaxed">
                          {pipelineScreens[productShowcaseIndex].researchAnchor}
                        </p>
                      </div>

                      <div className="border-l-2 border-[#2563EB] pl-4 py-1 space-y-0.5">
                        <span className="font-mono text-[10px] text-[#2563EB] uppercase font-bold block">Why This Design</span>
                        <p className="text-slate-800 leading-relaxed">
                          {pipelineScreens[productShowcaseIndex].whyThisDesign}
                        </p>
                      </div>

                      <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-0.5">
                        <span className="font-mono text-[10px] text-slate-500 uppercase font-bold block">What I Avoided</span>
                        <p className="text-slate-700 leading-relaxed">
                          {pipelineScreens[productShowcaseIndex].whatItAvoids}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Viewport: Large Production Desktop Image (Light Theme & Natural Fit) */}
                  <div className="lg:col-span-7 space-y-3">
                    <div
                      className="relative rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all bg-white border border-slate-200 group cursor-pointer"
                      onClick={() => setIsZoomModalOpen(true)}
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
                              {pipelineScreens[productShowcaseIndex].url}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0 whitespace-nowrap pl-2">
                          <span className="text-slate-400 font-mono text-[10px]">v2.10 PROD</span>
                          <ZoomIn className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800 transition-colors" />
                        </div>
                      </div>

                      {/* Screen Image with 100% Complete Natural Fit (No Cropping) */}
                      <div className="relative bg-slate-50 w-full overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={productShowcaseIndex}
                            src={pipelineScreens[productShowcaseIndex].image}
                            alt={pipelineScreens[productShowcaseIndex].title}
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

                    {/* Navigation Buttons Directly Below Key Screens */}
                    <div className="flex items-center justify-between font-mono text-xs pt-1">
                      <button
                        onClick={() => setProductShowcaseIndex((prev) => Math.max(0, prev - 1))}
                        disabled={productShowcaseIndex === 0}
                        className="px-4 py-2 rounded-full bg-slate-100 text-slate-800 hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Previous Screen</span>
                      </button>

                      <span className="text-slate-400 font-bold">
                        {productShowcaseIndex + 1} / {pipelineScreens.length}
                      </span>

                      <button
                        onClick={() => setProductShowcaseIndex((prev) => Math.min(pipelineScreens.length - 1, prev + 1))}
                        disabled={productShowcaseIndex === pipelineScreens.length - 1}
                        className="px-5 py-2 rounded-full bg-slate-900 text-white hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                      >
                        <span>Next Screen</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Fluid Timeline Scrubber Ribbon (All 14 Screens — Zero Boxiness) */}
                <div className="pt-6 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-500">
                    <span className="font-bold text-slate-800 uppercase flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                      <span>Interactive Pipeline Scrubber // All 14 Production Screens</span>
                    </span>
                    <span className="font-['Caveat'] text-base text-blue-600 hidden sm:inline">
                      Click any pill to scrub ✦
                    </span>
                  </div>

                  {/* Horizontal Flowing Pill Scrubber */}
                  <div className="flex gap-2 overflow-x-auto pb-3 pt-1 scrollbar-thin">
                    {pipelineScreens.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => setProductShowcaseIndex(idx)}
                        className={`flex-shrink-0 px-4 py-2.5 rounded-full text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                          productShowcaseIndex === idx
                            ? "bg-slate-900 text-white shadow-md scale-105 font-bold"
                            : "bg-white text-slate-700 hover:bg-slate-100 shadow-2xs hover:shadow-xs border border-slate-200/60"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            productShowcaseIndex === idx ? "bg-blue-400 animate-pulse" : "bg-slate-300"
                          }`}
                        />
                        <span className="font-mono text-xs">#{s.step}</span>
                        <span className="text-xs font-sans whitespace-nowrap">{s.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
                /* ─── INTERACTIVE LIVE SIMULATOR MODE ─── */
                <div className="p-6 rounded-3xl bg-[#090D16] border border-slate-800 text-white space-y-6 shadow-2xl">
                  {/* Top Bar with Dynamic Pipeline Tabs & +10 Overflow Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 font-mono text-xs">
                    <div className="flex items-center gap-2 overflow-x-auto max-w-[650px] pb-1">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">
                        <span className="font-bold">Aether Cascade Business Flow</span>
                        <ChevronDown size={12} />
                      </div>

                      {/* Open Pipeline Tabs */}
                      {[
                        { id: "tab-1", title: "Table Data Augmentation", dirty: true },
                        { id: "tab-2", title: "JSON Data Shaping", dirty: false },
                        { id: "tab-3", title: "Salesforce Data Fetch", dirty: true },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setActiveCanvasTab(t.id)}
                          className={`px-3 py-1 rounded text-xs transition-all flex items-center gap-1.5 shrink-0 ${
                            activeCanvasTab === t.id
                              ? "bg-blue-600/30 text-blue-300 font-bold border border-blue-500/50"
                              : "text-slate-400 hover:bg-slate-800"
                          }`}
                        >
                          {t.dirty && <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />}
                          <span className="truncate max-w-[140px]">{t.title}</span>
                          <X size={11} className="opacity-60 hover:opacity-100" />
                        </button>
                      ))}

                      {/* ─── +10 OVERFLOW TAB DROPDOWN BUTTON ─── */}
                      <div className="relative">
                        <button
                          onClick={() => setTabOverflowOpen(!tabOverflowOpen)}
                          className="px-2.5 py-1 bg-blue-950/80 hover:bg-blue-900 text-blue-300 font-bold border border-blue-600/40 rounded transition-all flex items-center gap-1"
                        >
                          <span>+12</span>
                          <ChevronDown size={12} />
                        </button>

                        {/* Interactive Tab Overflow Modal Menu */}
                        {tabOverflowOpen && (
                          <div className="absolute top-8 left-0 w-80 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-3 z-50 space-y-2 font-mono text-xs">
                            <div className="flex items-center gap-2 px-2 py-1.5 bg-slate-950 rounded-lg border border-slate-800">
                              <Search size={12} className="text-slate-400" />
                              <input
                                type="text"
                                placeholder="Search 15 open tabs..."
                                value={tabSearchQuery}
                                onChange={(e) => setTabSearchQuery(e.target.value)}
                                className="bg-transparent border-none text-white focus:outline-none w-full text-xs"
                              />
                            </div>

                            <div className="max-h-56 overflow-y-auto space-y-1">
                              {[
                                { id: "tab-1", title: "Table Data Augmentation", status: "Active", memory: "1.2 GB" },
                                { id: "tab-2", title: "JSON Data Shaping", status: "Idle", memory: "420 MB" },
                                { id: "tab-3", title: "Salesforce Data Fetch", status: "Streaming", memory: "890 MB" },
                                { id: "tab-4", title: "Feature Normalizer v2", status: "Idle", memory: "2.1 GB" },
                                { id: "tab-5", title: "Model Training (A100)", status: "Running", memory: "18.4 GB" },
                                { id: "tab-6", title: "Validation Loss Sweep", status: "Queued", memory: "650 MB" },
                                { id: "tab-7", title: "Embeddings Cache Ingest", status: "Idle", memory: "3.4 GB" },
                                { id: "tab-8", title: "Transformer Classifier", status: "Active", memory: "4.8 GB" },
                                { id: "tab-9", title: "Tensor Export Pipeline", status: "Idle", memory: "1.1 GB" },
                                { id: "tab-10", title: "Model Evaluator (DCGAN)", status: "Complete", memory: "780 MB" },
                                { id: "tab-11", title: "Drift Detector (Production)", status: "Monitoring", memory: "2.9 GB" },
                                { id: "tab-12", title: "Inference Endpoint Sync", status: "Idle", memory: "510 MB" },
                              ]
                                .filter((t) => t.title.toLowerCase().includes(tabSearchQuery.toLowerCase()))
                                .map((t) => (
                                  <button
                                    key={t.id}
                                    onClick={() => {
                                      setActiveCanvasTab(t.id);
                                      setTabOverflowOpen(false);
                                    }}
                                    className="w-full text-left p-2 rounded-lg hover:bg-slate-800 flex items-center justify-between text-slate-300 hover:text-white"
                                  >
                                    <span className="truncate">{t.title}</span>
                                    <span className="text-[10px] text-slate-500">{t.memory}</span>
                                  </button>
                                ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-emerald-400 font-bold">● Operations View (v2.10)</span>
                      <span className="text-slate-400">Tulika Pandey</span>
                    </div>
                  </div>

                  {/* ─── 1. VISUAL CANVAS PILLAR ─── */}
                  {productShowcaseIndex === 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                      {/* Left Palette */}
                      <div className="md:col-span-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 font-mono text-xs">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                          <span className="font-bold text-white">Palette</span>
                          <span className="text-slate-400">Variables</span>
                        </div>
                        <div className="space-y-1.5">
                          <div className="text-blue-400 font-bold uppercase text-[10px]">▼ Data Ingestion</div>
                          {[
                            "Aether Data Cleansing",
                            "Aether Data Enrichment",
                            "Aether Feature Scaling",
                            "Aether Feature Encoding",
                            "Aether Data Balancing",
                          ].map((b, i) => (
                            <div key={i} className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-center gap-2 hover:border-blue-500 transition-colors cursor-grab">
                              <span className="text-blue-400">⚛</span>
                              <span className="text-slate-200 text-[11px] truncate">{b}</span>
                            </div>
                          ))}
                          <div className="text-slate-500 text-[10px] pt-1">▶ Data Validation</div>
                          <div className="text-slate-500 text-[10px]">▶ Feature Engineering</div>
                          <div className="text-slate-500 text-[10px]">▶ Model Selection</div>
                          <div className="text-slate-500 text-[10px]">▶ Hyperparameter Tuning</div>
                          <div className="text-slate-500 text-[10px]">▶ Model Evaluation</div>
                        </div>
                      </div>

                      {/* Center Canvas with Wired Nodes */}
                      <div className="md:col-span-8 p-6 rounded-2xl bg-[#06090F] border border-slate-800 relative min-h-[340px] flex items-center justify-center overflow-hidden">
                        {/* Dot Grid Background */}
                        <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />

                        {/* Visual SVG Connecting Curves */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none">
                          <path
                            d="M 230 170 C 310 170, 310 110, 380 110"
                            fill="none"
                            stroke="#2563EB"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                          />
                          <path
                            d="M 230 170 C 310 170, 310 230, 380 230"
                            fill="none"
                            stroke="#2563EB"
                            strokeWidth="2"
                          />
                        </svg>

                        {/* Nodes */}
                        <div className="relative z-10 flex items-center justify-between w-full max-w-lg">
                          {/* Source Node */}
                          <div className="p-3.5 rounded-2xl bg-white text-slate-900 border-2 border-blue-500 shadow-xl space-y-1 w-52">
                            <div className="flex items-center gap-2 font-bold text-xs">
                              <span className="text-blue-600">⚛</span>
                              <span>Data Integrity Verification</span>
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-100 pt-1">
                              <span>Port: Tensor[512]</span>
                              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 ring-2 ring-blue-200 cursor-pointer" />
                            </div>
                          </div>

                          {/* Downstream Targets */}
                          <div className="space-y-6">
                            <div className="p-3.5 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-md space-y-1 w-52 opacity-90">
                              <div className="flex items-center gap-2 font-bold text-xs">
                                <span className="text-emerald-600">⚛</span>
                                <span>Data Integrity Verification</span>
                              </div>
                              <div className="text-[10px] font-mono text-slate-500">Input: Tensor[512]</div>
                            </div>

                            <div className="p-3.5 rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-md space-y-1 w-52 opacity-90">
                              <div className="flex items-center gap-2 font-bold text-xs">
                                <span className="text-purple-600">⚛</span>
                                <span>Data Integrity Verification</span>
                              </div>
                              <div className="text-[10px] font-mono text-slate-500">Input: Tensor[512]</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ─── 2. NODE CONFIGURATION RIGHT DRAWER PILLAR ─── */}
                  {productShowcaseIndex === 1 && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      <div className="md:col-span-7 p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
                        <span className="text-blue-400 font-bold uppercase text-[11px]">Selected Canvas Node</span>
                        <div className="p-4 rounded-xl bg-slate-900 border border-slate-700 space-y-2">
                          <strong className="text-white text-sm block">Continual Tasks Generator - FIXED</strong>
                          <div className="text-slate-400 text-xs">Brick ID: 019c89dc-41b0-7795-909a-571e4ba5056f</div>
                          <div className="text-emerald-400 font-bold">● V 1.2 Current · Updated 12/19/2023 10:58 PM</div>
                        </div>
                        <p className="text-slate-400 text-xs leading-relaxed">
                          Selecting any brick on the canvas keeps spatial context while the configuration drawer opens directly beside it without obscuring neighbors.
                        </p>
                      </div>

                      {/* The Actual Flyout Drawer UI */}
                      <div className="md:col-span-5 p-5 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-4 font-sans text-xs">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                          <strong className="font-bold text-sm text-slate-900 truncate">Continual Tasks Generator - FIXED</strong>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setNodeConfigMenuOpen(!nodeConfigMenuOpen)}
                              className="p-1 rounded hover:bg-slate-100"
                            >
                              <MoreVertical size={14} className="text-slate-500" />
                            </button>
                            <X size={14} className="text-slate-400 cursor-pointer" />
                          </div>
                        </div>

                        {/* Context Action Menu */}
                        {nodeConfigMenuOpen && (
                          <div className="p-2 rounded-xl bg-slate-900 text-white shadow-xl space-y-1 font-mono text-[11px]">
                            <div className="p-1.5 rounded hover:bg-slate-800 cursor-pointer">Update Node Configuration</div>
                            <div className="p-1.5 rounded hover:bg-slate-800 cursor-pointer">Export Node Configuration</div>
                            <div className="p-1.5 rounded hover:bg-red-950 text-red-400 cursor-pointer">Delete Node</div>
                          </div>
                        )}

                        {/* Tabs */}
                        <div className="flex items-center gap-4 border-b border-slate-100 font-mono text-xs">
                          <button
                            onClick={() => setNodeDrawerTab("properties")}
                            className={`pb-2 border-b-2 font-bold ${
                              nodeDrawerTab === "properties" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400"
                            }`}
                          >
                            Node Properties
                          </button>
                          <button
                            onClick={() => setNodeDrawerTab("versions")}
                            className={`pb-2 border-b-2 ${
                              nodeDrawerTab === "versions" ? "border-blue-600 text-blue-600 font-bold" : "border-transparent text-slate-400"
                            }`}
                          >
                            Node Versions (12)
                          </button>
                        </div>

                        {/* Inputs Mappings */}
                        <div className="space-y-1.5 font-mono text-[11px]">
                          <span className="font-bold text-slate-700 uppercase block">Inputs</span>
                          <div className="flex justify-between py-1 border-b border-slate-100 text-slate-600">
                            <span>splitting_strategy</span>
                            <span className="text-slate-900 font-bold">parameter / splitting_strategy</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-100 text-slate-600">
                            <span>splitting_strategy</span>
                            <span className="text-blue-600 font-bold">artifact / val_set_v2</span>
                          </div>
                          <div className="flex justify-between py-1 border-b border-slate-100 text-slate-600">
                            <span>config</span>
                            <span className="text-blue-600 font-bold">artifact / val_set_v2</span>
                          </div>
                        </div>

                        {/* Outputs Purple Chips */}
                        <div className="space-y-1.5">
                          <span className="font-mono font-bold text-slate-700 uppercase text-[11px] block">Outputs</span>
                          <div className="flex gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 font-mono font-bold text-[11px]">
                              tasks_pickle
                            </span>
                            <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 font-mono font-bold text-[11px]">
                              task_descriptions
                            </span>
                          </div>
                        </div>

                        {/* Pod Annotations */}
                        <div className="space-y-1 font-mono text-[10px] bg-slate-50 p-2.5 rounded-xl text-slate-600">
                          <div>cluster-autoscaler: <span className="font-bold text-red-600">false</span></div>
                          <div>karpenter.sh/do-not-evict: <span className="font-bold text-emerald-600">true</span></div>
                          <div>prometheus.io/scrape: <span className="font-bold text-emerald-600">true</span></div>
                        </div>

                        <button className="w-full py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all">
                          Edit Node Interface
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ─── 3. CREATE NEW NODE WIZARD (STEP 1) PILLAR ─── */}
                  {productShowcaseIndex === 2 && (
                    <div className="p-6 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 font-sans">
                      {/* Left 4-Step Stepper */}
                      <div className="md:col-span-4 border-r border-slate-100 pr-6 space-y-6">
                        <h3 className="font-black text-lg text-slate-900">Create New Node</h3>
                        <div className="space-y-4 font-mono text-xs">
                          {[
                            { num: 1, title: "Create New Node", desc: "Start by defining what this node does." },
                            { num: 2, title: "Inputs & Outputs", desc: "These define how your node connects with others." },
                            { num: 3, title: "Node Logic", desc: "Write only the logic. I/O handled for you." },
                            { num: 4, title: "Review & Publish", desc: "Configure environments and variables." },
                          ].map((st) => (
                            <button
                              key={st.num}
                              onClick={() => setWizardStep(st.num)}
                              className={`w-full text-left flex items-start gap-3 p-2 rounded-xl transition-all ${
                                wizardStep === st.num ? "bg-blue-50 text-blue-900 font-bold" : "text-slate-500 hover:bg-slate-50"
                              }`}
                            >
                              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                                wizardStep === st.num ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-700"
                              }`}>
                                {st.num}
                              </span>
                              <div>
                                <strong className="block text-xs text-slate-900">{st.title}</strong>
                                <span className="text-[10px] text-slate-500 font-normal">{st.desc}</span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Right Form Step 1 */}
                      <div className="md:col-span-8 space-y-4 text-xs">
                        <div className="space-y-1">
                          <label className="font-mono font-bold text-slate-700 block">Node Name</label>
                          <input
                            type="text"
                            value={wizardNodeName}
                            onChange={(e) => setWizardNodeName(e.target.value)}
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-900 focus:outline-blue-600"
                          />
                          <span className="text-[10px] font-mono text-slate-400">Unique name shown in the node palette.</span>
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-bold text-slate-700 block">Category</label>
                          <select
                            value={wizardCategory}
                            onChange={(e) => setWizardCategory(e.target.value)}
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-900 focus:outline-blue-600"
                          >
                            <option>Data Ingestion</option>
                            <option>Data Validation</option>
                            <option>Feature Engineering</option>
                            <option>Model Selection</option>
                            <option>Hyperparameter Tuning</option>
                            <option>Model Evaluation</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-bold text-slate-700 block">Description</label>
                          <textarea
                            defaultValue="This policy ensures Terraform plan costs remain within the approved budget."
                            rows={3}
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-sans text-slate-900 focus:outline-blue-600"
                          />
                        </div>

                        <div className="flex justify-end pt-4">
                          <button
                            onClick={() => setProductShowcaseIndex(3)}
                            className="px-5 py-2.5 bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-sm"
                          >
                            Next: Inputs &amp; Outputs ➔
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ─── 4. INPUTS & OUTPUTS SCHEMA (STEP 2) PILLAR ─── */}
                  {productShowcaseIndex === 3 && (
                    <div className="p-6 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-6 font-sans">
                      {/* Blue Info Callout Banner */}
                      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-xs space-y-1">
                        <strong className="font-bold text-sm block">About Inputs &amp; Outputs</strong>
                        <p className="leading-relaxed">
                          Inputs are values this node needs to run, and outputs are the results it produces. You'll be able to use these inputs directly in your node logic, and assign values to outputs without worrying about file paths or wiring.
                        </p>
                      </div>

                      {/* Inputs Table */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <strong className="font-bold text-slate-900">Inputs ({inputsList.length})</strong>
                          <button
                            onClick={() =>
                              setInputsList([
                                ...inputsList,
                                { id: `in-${Date.now()}`, name: "new_tensor_param", type: "Tensor", required: true, defaultVal: "shape(256)" },
                              ])
                            }
                            className="px-3 py-1 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg font-bold flex items-center gap-1"
                          >
                            <Plus size={12} />
                            <span>Add Input</span>
                          </button>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs text-left font-mono">
                            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 text-[11px]">
                              <tr>
                                <th className="p-2.5">Name</th>
                                <th className="p-2.5">Type</th>
                                <th className="p-2.5">Required</th>
                                <th className="p-2.5">Default Value</th>
                                <th className="p-2.5 text-right">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {inputsList.map((inp) => (
                                <tr key={inp.id}>
                                  <td className="p-2.5 font-bold text-slate-900">{inp.name}</td>
                                  <td className="p-2.5 text-blue-600">{inp.type}</td>
                                  <td className="p-2.5">{inp.required ? "✓ Required" : "Optional"}</td>
                                  <td className="p-2.5 text-slate-500">{inp.defaultVal}</td>
                                  <td className="p-2.5 text-right">
                                    <button
                                      onClick={() => setInputsList(inputsList.filter((x) => x.id !== inp.id))}
                                      className="text-red-500 hover:text-red-700"
                                    >
                                      <Trash2 size={13} />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      {/* Outputs Table */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <strong className="font-bold text-slate-900">Outputs ({outputsList.length})</strong>
                          <button
                            onClick={() =>
                              setOutputsList([
                                ...outputsList,
                                { id: `out-${Date.now()}`, name: "evaluated_metrics_json", type: "JSON", desc: "Final accuracy results" },
                              ])
                            }
                            className="px-3 py-1 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg font-bold flex items-center gap-1"
                          >
                            <Plus size={12} />
                            <span>Add Output</span>
                          </button>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-xs text-left font-mono">
                            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 text-[11px]">
                              <tr>
                                <th className="p-2.5">Name</th>
                                <th className="p-2.5">Type</th>
                                <th className="p-2.5">Description</th>
                                <th className="p-2.5 text-right">Action</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {outputsList.map((out) => (
                                <tr key={out.id}>
                                  <td className="p-2.5 font-bold text-slate-900">{out.name}</td>
                                  <td className="p-2.5 text-purple-600">{out.type}</td>
                                  <td className="p-2.5 text-slate-500">{out.desc}</td>
                                  <td className="p-2.5 text-right">
                                    <button
                                      onClick={() => setOutputsList(outputsList.filter((x) => x.id !== out.id))}
                                      className="text-red-500 hover:text-red-700"
                                    >
                                      <Trash2 size={13} />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          onClick={() => setProductShowcaseIndex(2)}
                          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                        >
                          ← Previous
                        </button>
                        <button
                          onClick={() => setProductShowcaseIndex(4)}
                          className="px-5 py-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-sm"
                        >
                          Next: Node Logic ➔
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ─── 5. NODE LOGIC & RUN COMMANDS (STEP 3) PILLAR ─── */}
                  {productShowcaseIndex === 4 && (
                    <div className="p-6 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-5 font-sans">
                      {/* Blue Banner */}
                      <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-xs space-y-1">
                        <strong className="font-bold text-sm block">Write Only the Logic</strong>
                        <p className="leading-relaxed">
                          Inputs are injected and outputs are collected automatically at runtime. Ensure that input and output references in the code align with the node interface to avoid runtime failures.
                        </p>
                      </div>

                      <div className="space-y-1 font-mono text-xs">
                        <label className="font-bold text-slate-700 block">Upload Image / Docker Runtime</label>
                        <input
                          type="text"
                          readOnly
                          value="python-code.png (AWS ECR 3.10-slim-cuda)"
                          className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800"
                        />
                      </div>

                      {/* Commands */}
                      <div className="space-y-1 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <label className="font-bold text-slate-700">Add Command</label>
                          <span className="text-slate-400 text-[10px]">Auto-executed in container</span>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900 text-emerald-400 text-xs space-y-0.5 shadow-inner">
                          <div>1 npm install</div>
                          <div>2 python setup.py</div>
                          <div>3 pip install -r requirements.txt</div>
                          <div>4 pip install -r image</div>
                        </div>
                      </div>

                      {/* Code Editor */}
                      <div className="space-y-1 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <label className="font-bold text-slate-700">Code Editor (YAML / Python Contract)</label>
                          <button
                            onClick={() => {
                              setCopiedCode(true);
                              setTimeout(() => setCopiedCode(false), 1500);
                            }}
                            className="text-blue-600 hover:text-blue-800 text-[11px] flex items-center gap-1"
                          >
                            <Copy size={12} />
                            <span>{copiedCode ? "Copied!" : "Copy Code"}</span>
                          </button>
                        </div>
                        <pre className="p-4 rounded-2xl bg-[#0B0F19] text-slate-200 text-xs font-mono overflow-x-auto shadow-inner">
{`name: Download DCGAN Data From CDN v4 - COMPLETE
Description: Downloads complete dataset set from CDN for pipeline continuation
inputs: raw_train_data_url
# Input URLs from Upload Data To CDN v12 (COMPLETE SET)

- name: raw_train_data_url
  type: String
  description: "URL to raw train dataset"

outputs:
- name: tasks_pickle
  type: Artifact
  description: "Processed training matrix"`}
                        </pre>
                      </div>
                    </div>
                  )}

                  {/* ─── 6. NODE CODE VIEW (EVERY NODE IS PYTHON CODE) ─── */}
                  {productShowcaseIndex === 5 && (
                    <div className="p-6 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-6 font-sans">
                      <div className="md:col-span-5 space-y-4">
                        <div className="space-y-1">
                          <span className="font-mono text-xs text-blue-600 font-bold uppercase">Split-Screen Architecture</span>
                          <h4 className="text-xl font-black text-slate-900">Every Node is Python Code</h4>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                          A visual node is never an opaque binary block. Engineers can click <strong>Code Editor</strong> at any moment to inspect, edit, or copy the exact Python and YAML contract that executes under the hood.
                        </p>
                        <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 space-y-1 font-mono text-xs">
                          <span className="font-bold text-blue-900">● 100% Round-Trip Sync</span>
                          <p className="text-blue-800 text-[11px]">
                            Changing a parameter in the code updates the visual ports instantly on the canvas.
                          </p>
                        </div>
                      </div>

                      {/* Right Code View Split Screen */}
                      <div className="md:col-span-7 rounded-2xl bg-[#090D16] border border-slate-800 p-5 space-y-3 font-mono text-xs text-white shadow-xl">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                          <div className="flex items-center gap-2 text-slate-300 font-bold">
                            <FileCode size={14} className="text-blue-400" />
                            <span>Data Integrity Verification.py</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button className="px-3 py-1 rounded bg-blue-600 text-white font-bold hover:bg-blue-500">
                              Edit
                            </button>
                            <button className="p-1 rounded text-slate-400 hover:text-white">
                              <Copy size={13} />
                            </button>
                            <button className="p-1 rounded text-slate-400 hover:text-white">
                              <X size={13} />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1 text-slate-300 text-xs font-mono max-h-64 overflow-y-auto">
                          <div className="text-slate-500"># 01 // Data Integrity Verification Python Logic</div>
                          <div className="text-blue-400">name: <span className="text-white">Download DCGAN Data From CDN v4</span></div>
                          <div className="text-slate-400">Description: Downloads complete dataset set from CDN</div>
                          <div className="text-purple-400">inputs: <span className="text-white">raw_train_data_url</span></div>
                          <div className="pl-3 text-slate-400">- name: raw_train_data_url</div>
                          <div className="pl-3 text-blue-300">  type: String</div>
                          <div className="pl-3 text-slate-500">  description: "URL to raw train dataset"</div>
                          <div className="text-emerald-400 pt-2">outputs:</div>
                          <div className="pl-3 text-slate-400">- name: verified_dataset_tensor</div>
                          <div className="pl-3 text-blue-300">  type: Tensor[256, 1024]</div>
                          <div className="pl-3 text-slate-500">  description: "Normalized training array"</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ─── 7. MULTI-TAB SWITCHER (10-15+ TABS) PILLAR ─── */}
                  {productShowcaseIndex === 6 && (
                    <div className="p-6 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl space-y-4 font-sans">
                      <div className="space-y-1">
                        <span className="font-mono text-xs text-blue-600 font-bold uppercase">Tab Scalability &amp; Memory Isolation</span>
                        <h4 className="text-xl font-black text-slate-900">Handling 15+ Concurrent Enterprise Pipelines</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        Data scientists work across up to 15 pipelines simultaneously. Instead of wrapping or breaking the UI, the top bar intelligently shows the 3 most active tabs and consolidates the rest into an instant-search <strong>+12 Overflow Menu</strong> with live memory telemetry.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs pt-2">
                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                          <span className="text-slate-400 font-bold block uppercase text-[10px]">Instant Fuzzy Search</span>
                          <strong className="text-slate-900 block">Zero-Lag Filter</strong>
                          <p className="text-slate-600 text-[11px]">Jump to any tab in under 200ms without scrolling.</p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                          <span className="text-blue-600 font-bold block uppercase text-[10px]">Dirty State Tracing</span>
                          <strong className="text-slate-900 block">● Unsaved Changes</strong>
                          <p className="text-slate-600 text-[11px]">Blue pulse indicator warns before closing uncommitted drafts.</p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                          <span className="text-emerald-600 font-bold block uppercase text-[10px]">Memory Telemetry</span>
                          <strong className="text-slate-900 block">Per-Tab VRAM / Heap</strong>
                          <p className="text-slate-600 text-[11px]">Highlights memory leaks before canvas freezes.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ─── 8. AI-ASSISTED NODE CREATION (V2 AEON COPILOT) PILLAR ─── */}
                  {productShowcaseIndex === 7 && (
                    <div className="p-6 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
                      {/* Left: Full Form Scaffolding */}
                      <div className="lg:col-span-7 space-y-4 text-xs border-r border-slate-100 pr-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <span className="font-mono text-xs text-blue-600 font-bold uppercase">
                            ← Brick Library &gt; Create New ML Brick
                          </span>
                          <span className="text-emerald-600 font-mono font-bold text-[11px] bg-emerald-50 px-2 py-0.5 rounded">
                            ● Aeon Synchronized
                          </span>
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-bold text-slate-700 block">
                            Node Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={wizardNodeName}
                            onChange={(e) => setWizardNodeName(e.target.value)}
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-900 focus:outline-blue-600 font-bold"
                          />
                          <span className="text-[10px] font-mono text-slate-400">Unique name shown in the node palette.</span>
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-bold text-slate-700 block">
                            Category <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={wizardCategory}
                            onChange={(e) => setWizardCategory(e.target.value)}
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-900 focus:outline-blue-600 font-bold"
                          >
                            <option>Data Ingestion</option>
                            <option>Data Validation</option>
                            <option>Feature Engineering</option>
                            <option>Model Selection</option>
                            <option>Hyperparameter Tuning</option>
                            <option>Model Evaluation</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono font-bold text-slate-700 block">Description</label>
                          <textarea
                            defaultValue="This policy ensures Terraform plan costs remain within the approved budget and enforces schema integrity."
                            rows={3}
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-sans text-slate-900 focus:outline-blue-600"
                          />
                        </div>

                        <div className="space-y-1 font-mono text-xs">
                          <label className="font-bold text-slate-700 block">Execution Type</label>
                          <select
                            value={wizardExecType}
                            onChange={(e) => setWizardExecType(e.target.value)}
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-blue-600"
                          >
                            <option>Python Batch Operator</option>
                            <option>Streaming Event Consumer</option>
                            <option>Distributed PyTorch GPU Worker</option>
                          </select>
                        </div>
                      </div>

                      {/* Right: Aeon AI Assistant Copilot Panel */}
                      <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-blue-50/80 to-slate-50/50 border border-blue-200 p-5 space-y-4 text-xs font-sans flex flex-col justify-between">
                        <div className="space-y-3.5">
                          <div className="flex items-center justify-between border-b border-blue-200/60 pb-2">
                            <span className="font-mono text-[11px] font-bold text-blue-900 uppercase">Suggested Revenue</span>
                            <button className="px-2.5 py-0.5 rounded-md bg-blue-600 text-white font-mono text-[10px] font-bold">
                              Select
                            </button>
                          </div>

                          <div className="flex flex-col items-center text-center space-y-2 py-3">
                            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                              <Sparkles size={20} />
                            </div>
                            <strong className="text-sm font-black text-slate-900 block">
                              Ask anything or prompt with Aeon
                            </strong>
                            <p className="text-[11px] text-slate-500 leading-relaxed font-sans max-w-xs">
                              Aeon can assist with defining and organising your requirements in your Digital Simulation Journey
                            </p>
                          </div>

                          {/* Prompt Ideas Card */}
                          <div className="p-3.5 rounded-xl bg-white border border-blue-200/80 shadow-2xs space-y-1.5 font-sans">
                            <span className="font-mono text-[10px] font-bold uppercase text-slate-400">Prompt Ideas</span>
                            <ul className="text-[11px] text-slate-700 space-y-1 list-disc list-inside">
                              <li
                                onClick={() => setWizardNodeName("Customer KYC Risk Scorer")}
                                className="cursor-pointer hover:text-blue-600 transition-colors"
                              >
                                Define the key entities and their attributes
                              </li>
                              <li
                                onClick={() => setWizardCategory("Data Ingestion")}
                                className="cursor-pointer hover:text-blue-600 transition-colors"
                              >
                                Design a high-level ontology structure
                              </li>
                              <li
                                onClick={() => setWizardExecType("Distributed PyTorch GPU Worker")}
                                className="cursor-pointer hover:text-blue-600 transition-colors"
                              >
                                Map the connections between entities within
                              </li>
                            </ul>
                          </div>

                          {/* Quick Action Chips */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {["Ontology", "Customer KYC", "Set constraints", "Clean Missing Data"].map((chip, ci) => (
                              <button
                                key={ci}
                                onClick={() => {
                                  setWizardNodeName(`Aether ${chip} Operator`);
                                  setWizardCategory("Feature Engineering");
                                }}
                                className="px-2.5 py-1 rounded-full bg-white border border-blue-200 hover:border-blue-500 text-blue-900 text-[10px] font-mono font-bold transition-all shadow-2xs"
                              >
                                + {chip}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Prompt Input Bar */}
                        <div className="pt-3">
                          <div className="p-2.5 bg-white border border-blue-300 rounded-xl shadow-sm flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 w-full">
                              <Search size={14} className="text-blue-500 shrink-0" />
                              <input
                                type="text"
                                placeholder="Ask Aeon anything..."
                                className="w-full text-xs font-sans text-slate-800 placeholder:text-slate-400 focus:outline-none bg-transparent"
                              />
                            </div>
                            <span className="text-slate-400 font-mono text-[10px]">🎙️</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {/* ─── 9. NODE & ML BRICK LIBRARY PILLAR ─── */}
                  {productShowcaseIndex === 8 && (
                    <div className="p-6 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans text-xs">
                      {/* Left: Search, Activity Summary & Marketplace */}
                      <div className="lg:col-span-3 space-y-4 border-r border-slate-100 pr-4">
                        <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2">
                          <Search size={13} className="text-slate-400" />
                          <input
                            type="text"
                            placeholder="Search library..."
                            className="bg-transparent border-none text-slate-800 text-xs focus:outline-none w-full"
                          />
                        </div>

                        {/* Activity Summary */}
                        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 font-mono">
                          <span className="font-bold text-[10px] uppercase text-slate-500 block">Activity Summary</span>
                          <div className="space-y-1 text-slate-700 text-[11px]">
                            <div className="flex justify-between">
                              <span>Active Workflows</span>
                              <strong className="text-slate-900">12</strong>
                            </div>
                            <div className="flex justify-between">
                              <span>Files Created Today</span>
                              <strong className="text-slate-900">3</strong>
                            </div>
                            <div className="flex justify-between">
                              <span>Team Members</span>
                              <strong className="text-slate-900">24</strong>
                            </div>
                            <div className="flex justify-between">
                              <span>Deployed Processes</span>
                              <strong className="text-slate-900">24</strong>
                            </div>
                          </div>
                        </div>

                        {/* Holacracy Marketplace Card */}
                        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-900 to-purple-900 text-white space-y-2">
                          <div className="flex items-center justify-between text-[10px] font-mono">
                            <span className="text-purple-300 font-bold uppercase">Marketplace</span>
                            <span>➔</span>
                          </div>
                          <strong className="text-xs block font-bold">Trending Style Libraries</strong>
                          <div className="p-2 rounded-xl bg-white/10 text-[11px] font-mono flex items-center justify-between">
                            <span>Orion Library</span>
                            <span className="text-purple-200 font-bold">$12.06</span>
                          </div>
                        </div>
                      </div>

                      {/* Center: Brick Grid with Scope Filter */}
                      <div className="lg:col-span-5 space-y-4">
                        {/* Scope Filter Tabs */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-100 font-mono text-[11px]">
                          {(["all", "private", "org", "marketplace"] as const).map((filter) => (
                            <button
                              key={filter}
                              onClick={() => setLibraryFilter(filter)}
                              className={`px-3 py-1 rounded-lg transition-all capitalize ${
                                libraryFilter === filter
                                  ? "bg-slate-900 text-white font-bold"
                                  : "text-slate-500 hover:bg-slate-100"
                              }`}
                            >
                              {filter === "org" ? "Published to Org" : filter}
                            </button>
                          ))}
                        </div>

                        {/* Brick Cards */}
                        <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                          {[
                            {
                              id: "b-1",
                              name: "Predictive Maintenance BPMN",
                              author: "by Anya Petrova, July 2023",
                              version: "124",
                              runs: "124",
                              used: "9",
                              type: "Data Integrity Verification",
                            },
                            {
                              id: "b-2",
                              name: "Customer Profiling Pipeline",
                              author: "by Anya Petrova, July 2023",
                              version: "124",
                              runs: "124",
                              used: "9",
                              type: "Analytics Dashboard",
                            },
                            {
                              id: "b-3",
                              name: "Sentiment Analysis ML Pipeline",
                              author: "by Anya Petrova, July 2023",
                              version: "124",
                              runs: "124",
                              used: "9",
                              type: "Data Integrity Verification",
                            },
                            {
                              id: "b-4",
                              name: "Claims Processing BPMN Model",
                              author: "by Anya Petrova, July 2023",
                              version: "124",
                              runs: "124",
                              used: "9",
                              type: "Analytics Dashboard",
                            },
                          ].map((brick) => (
                            <div
                              key={brick.id}
                              onClick={() => setSelectedLibraryBrick(brick.name)}
                              className={`p-3 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                                selectedLibraryBrick === brick.name
                                  ? "bg-blue-50/50 border-blue-500 shadow-sm"
                                  : "bg-slate-50/70 border-slate-200 hover:border-slate-300"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="px-2 py-0.5 rounded bg-white text-slate-600 font-mono text-[9px] font-bold border border-slate-200">
                                  👥 Published to Org
                                </span>
                                <span className="font-mono text-[10px] text-slate-400">v{brick.version}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-blue-600 font-bold">⚛</span>
                                <strong className="text-slate-900 text-xs block">{brick.name}</strong>
                              </div>
                              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-slate-200/60 pt-1.5">
                                <span>{brick.author}</span>
                                <span>Used in {brick.used} · {brick.runs} Runs</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Selected Brick Detail Drawer */}
                      <div className="lg:col-span-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 font-sans">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                          <strong className="text-slate-900 text-xs truncate">{selectedLibraryBrick}</strong>
                          <X size={14} className="text-slate-400 cursor-pointer" />
                        </div>

                        {/* Tabs */}
                        <div className="flex items-center gap-3 border-b border-slate-200 font-mono text-[10px]">
                          {(["overview", "access", "versions"] as const).map((tab) => (
                            <button
                              key={tab}
                              onClick={() => setLibraryDrawerTab(tab)}
                              className={`pb-1 capitalize ${
                                libraryDrawerTab === tab
                                  ? "border-b-2 border-blue-600 text-blue-600 font-bold"
                                  : "text-slate-400"
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>

                        <p className="text-[11px] text-slate-600 leading-relaxed">
                          Sends an approval request to Slack and waits for a response from the named approver. Supports threaded follow-ups.
                        </p>

                        <div className="p-2.5 rounded-xl bg-white border border-slate-200 space-y-1 font-mono text-[10px]">
                          <div className="flex items-center justify-between">
                            <span className="text-emerald-600 font-bold">● V 1.2 Current</span>
                            <span className="text-slate-400">12/19/2023</span>
                          </div>
                          <div className="text-slate-500 truncate">ID: 019c89dc-41b0-7795-909a</div>
                          <div className="text-slate-700 font-bold">Author: Deborah Tjokrowinoto</div>
                        </div>

                        {/* Metric Boxes */}
                        <div className="grid grid-cols-2 gap-2 font-mono text-center">
                          <div className="p-2 rounded-xl bg-white border border-slate-200">
                            <span className="text-[9px] text-slate-400 uppercase block">Used In</span>
                            <strong className="text-sm text-slate-900">2 Workflows</strong>
                          </div>
                          <div className="p-2 rounded-xl bg-white border border-slate-200">
                            <span className="text-[9px] text-slate-400 uppercase block">Total Runs</span>
                            <strong className="text-sm text-emerald-600">2 Completed</strong>
                          </div>
                        </div>

                        {/* Inputs */}
                        <div className="space-y-1 font-mono text-[10px]">
                          <span className="font-bold text-slate-600 uppercase block">Inputs Mappings</span>
                          <div className="text-slate-700 bg-white p-1.5 rounded border border-slate-200 truncate">
                            splitting_strategy ➔ parameter
                          </div>
                          <div className="text-blue-700 bg-white p-1.5 rounded border border-slate-200 truncate">
                            val_set_v2 ➔ artifact
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button className="w-full py-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-xs">
                            Confirm
                          </button>
                          <button className="px-3 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold rounded-xl">
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ─── 10. HOME TAB & ALL WORKFLOWS PILLAR ─── */}
                  {productShowcaseIndex === 9 && (
                    <div className="p-6 rounded-3xl bg-white text-slate-900 border border-slate-200 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-6 font-sans text-xs">
                      {/* Left Sidebar: Search, Actions, Summary & Activity Log */}
                      <div className="lg:col-span-4 space-y-4 border-r border-slate-100 pr-4">
                        <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2">
                          <Search size={13} className="text-slate-400" />
                          <input
                            type="text"
                            placeholder="Search workflows..."
                            className="bg-transparent border-none text-slate-800 text-xs focus:outline-none w-full"
                          />
                        </div>

                        {/* Action Quick Links */}
                        <div className="space-y-1.5 font-mono text-[11px]">
                          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-blue-50 transition-colors flex items-center justify-between cursor-pointer">
                            <div className="flex items-center gap-2">
                              <span className="text-blue-600 font-bold">📥</span>
                              <div>
                                <strong className="block text-slate-900 text-xs font-sans">Import File</strong>
                                <span className="text-slate-400 text-[10px]">Upload existing work</span>
                              </div>
                            </div>
                            <span>➔</span>
                          </div>

                          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-blue-50 transition-colors flex items-center justify-between cursor-pointer">
                            <div className="flex items-center gap-2">
                              <span className="text-purple-600 font-bold">🧱</span>
                              <div>
                                <strong className="block text-slate-900 text-xs font-sans">Brick Library</strong>
                                <span className="text-slate-400 text-[10px]">Browse 124 components</span>
                              </div>
                            </div>
                            <span>➔</span>
                          </div>

                          <div className="p-2.5 rounded-xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white flex items-center justify-between cursor-pointer shadow-xs">
                            <div className="flex items-center gap-2">
                              <span className="text-blue-300 font-bold">🌐</span>
                              <div>
                                <strong className="block text-white text-xs font-sans">Explore in Marketplace</strong>
                                <span className="text-blue-200 text-[10px]">Start from a pattern</span>
                              </div>
                            </div>
                            <ExternalLink size={12} className="text-blue-300" />
                          </div>
                        </div>

                        {/* Activity Summary */}
                        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5 font-mono text-[11px]">
                          <span className="font-bold text-[10px] uppercase text-slate-500 block">Activity Summary</span>
                          <div className="flex justify-between text-slate-700">
                            <span>Active Workflows</span>
                            <strong className="text-slate-900">12</strong>
                          </div>
                          <div className="flex justify-between text-slate-700">
                            <span>Files Created Today</span>
                            <strong className="text-slate-900">3</strong>
                          </div>
                          <div className="flex justify-between text-slate-700">
                            <span>Team Members</span>
                            <strong className="text-slate-900">24</strong>
                          </div>
                          <div className="flex justify-between text-slate-700">
                            <span>Deployed Processes</span>
                            <strong className="text-slate-900">24</strong>
                          </div>
                        </div>

                        {/* Activity Log Timeline */}
                        <div className="space-y-2 font-mono text-[10px] bg-slate-50 p-3 rounded-2xl border border-slate-200">
                          <span className="font-bold uppercase text-slate-500 block">Activity Log</span>
                          <div className="space-y-2 border-l-2 border-slate-200 pl-2">
                            <div>
                              <span className="text-slate-400 block">2024-05-20 10:05 AM</span>
                              <span className="text-slate-700">Seller agrees to free onboarding &amp; net-60 terms.</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block">2024-11-25 10:05 AM</span>
                              <span className="text-slate-700">DataEdge delivered updated AI algorithm for testing.</span>
                            </div>
                            <div>
                              <span className="text-slate-400 block">2024-11-25 10:02 AM</span>
                              <span className="text-slate-700">StreamTech proposed timeline adjustments.</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Main Workflows Area */}
                      <div className="lg:col-span-8 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-base font-black text-slate-900">🏠 All Workflows</span>
                          </div>

                          <button className="px-4 py-2 bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-all">
                            <span>+ Create New</span>
                            <ChevronDown size={13} />
                          </button>
                        </div>

                        {/* Scope Filter Pills */}
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          {(["all", "published", "deployed", "drafts"] as const).map((hf) => (
                            <button
                              key={hf}
                              onClick={() => setHomeFilter(hf)}
                              className={`px-3 py-1 rounded-lg capitalize transition-all ${
                                homeFilter === hf
                                  ? "bg-slate-900 text-white font-bold"
                                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                              }`}
                            >
                              {hf}
                            </button>
                          ))}
                        </div>

                        {/* Workflows 2x2 Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[480px] overflow-y-auto pr-1">
                          {[
                            {
                              id: "wf-1",
                              title: "Customer KYC Workflow 1",
                              desc: "Customer onboarding flow with KYC, identity checks, and secure approval steps.",
                              iconColor: "text-pink-600",
                              icon: "⚛",
                              success: "98%",
                              latency: "96ms",
                              issues: "02",
                              runs: "124",
                              updated: "Today, 10:21",
                            },
                            {
                              id: "wf-2",
                              title: "Supplier Onboarding Flow",
                              desc: "Automated vendor risk scoring, catalog ingestion, and compliance verification.",
                              iconColor: "text-purple-600",
                              icon: "☊",
                              success: "98%",
                              latency: "96ms",
                              issues: "02",
                              runs: "124",
                              updated: "Today, 10:21",
                            },
                            {
                              id: "wf-3",
                              title: "Mobius Project 1",
                              desc: "Multi-modal feature transformation and distributed embedding indexing.",
                              iconColor: "text-blue-600",
                              icon: "⚡",
                              success: "98%",
                              latency: "96ms",
                              issues: "02",
                              runs: "124",
                              updated: "Today, 10:21",
                            },
                            {
                              id: "wf-4",
                              title: "Expense Reimbursement Process",
                              desc: "Real-time receipt OCR parsing, GL code classification, and automated approval DAG.",
                              iconColor: "text-cyan-600",
                              icon: "⟲",
                              success: "98%",
                              latency: "96ms",
                              issues: "02",
                              runs: "124",
                              updated: "Today, 10:21",
                            },
                          ].map((wf) => (
                            <div
                              key={wf.id}
                              className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all space-y-3 font-sans"
                            >
                              {/* Mini-Map DAG Preview Box */}
                              <div className="h-20 rounded-xl bg-slate-900 border border-slate-800 p-2 relative flex items-center justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:8px_8px] opacity-40" />
                                <div className="flex items-center gap-2 z-10">
                                  <span className="w-4 h-4 rounded-full bg-blue-500/80 ring-2 ring-blue-400/40" />
                                  <span className="w-8 h-0.5 bg-blue-500" />
                                  <span className="w-4 h-4 rounded-full bg-purple-500/80 ring-2 ring-purple-400/40" />
                                  <span className="w-8 h-0.5 bg-purple-500" />
                                  <span className="w-4 h-4 rounded-full bg-emerald-500/80 ring-2 ring-emerald-400/40" />
                                </div>
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <span className={`font-bold ${wf.iconColor}`}>{wf.icon}</span>
                                    <strong className="text-slate-900 text-xs block">{wf.title}</strong>
                                  </div>
                                  <button className="text-slate-400 hover:text-slate-600">
                                    <MoreVertical size={13} />
                                  </button>
                                </div>
                                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{wf.desc}</p>
                              </div>

                              {/* Telemetry Stats Bar */}
                              <div className="grid grid-cols-4 gap-1 p-2 rounded-xl bg-slate-50 text-[10px] font-mono text-center border border-slate-100">
                                <div>
                                  <span className="text-slate-400 block text-[9px]">Success</span>
                                  <strong className="text-emerald-600">{wf.success}</strong>
                                </div>
                                <div>
                                  <span className="text-slate-400 block text-[9px]">Latency</span>
                                  <strong className="text-slate-800">{wf.latency}</strong>
                                </div>
                                <div>
                                  <span className="text-slate-400 block text-[9px]">Issues</span>
                                  <strong className="text-amber-600">{wf.issues}</strong>
                                </div>
                                <div>
                                  <span className="text-slate-400 block text-[9px]">Runs</span>
                                  <strong className="text-slate-800">{wf.runs}</strong>
                                </div>
                              </div>

                              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-slate-100 pt-2">
                                <div className="flex items-center gap-1">
                                  <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center text-[8px] font-bold">
                                    Y
                                  </span>
                                  <span className="w-4 h-4 rounded-full bg-purple-600 text-white flex items-center justify-center text-[8px] font-bold">
                                    A
                                  </span>
                                  <span>+10</span>
                                </div>
                                <span>{wf.updated}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
          </motion.section>

          {/* ─── 13. DESIGN DECISIONS & TRADE-OFFS ─── */}
          <motion.section
            id="critique"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                13 // DESIGN DECISIONS &amp; TRADE-OFFS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Eight Decisions That Changed the Workflow
              </h2>
            </div>

            {/* 8 Visual Decision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { dec: "Form-based metadata, not full YAML authoring", why: "Much of YAML followed a predictable schema.", alt: "Asking engineers to manually recreate known structure.", res: "System handles repetitive configuration while user focuses on decisions." },
                { dec: "Python stays editable", why: "Node logic genuinely requires engineering control.", alt: "Abstracting all code behind visual builder.", res: "Simplification without removing technical flexibility." },
                { dec: "Version the node, don't duplicate it", why: "Experimentation is an evolution of same component.", alt: "Every edit becoming another independent node.", res: "Clearer R&D history and reuse." },
                { dec: "Side panel, not modal", why: "Configuration makes sense when pipeline remains visible.", alt: "Full-screen node editing.", res: "Users retain upstream and downstream context." },
                { dec: "Validate before Run", why: "Port and schema mismatches knowable before compute spent.", alt: "Run first, discover problem later.", res: "Preventable failures are moved earlier in workflow." },
                { dec: "Brick-level runtime state", why: "“Pipeline running” doesn't explain what is happening.", alt: "One global execution status.", res: "Users can see progress spatially." },
                { dec: "Cockpit panel, not runtime page", why: "Leaving canvas destroys context users built.", alt: "Separate execution destination.", res: "Runtime information remains beside graph." },
                { dec: "Node-level recovery", why: "Late-stage failure shouldn't force full re-run.", alt: "Pipeline-level restart as only recovery option.", res: "Iteration happens closer to actual failure." },
              ].map((d, i) => (
                <div key={i} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-2">
                  <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-1">{d.dec}</h3>
                  <div className="space-y-1 font-mono text-[11px]">
                    <div className="text-slate-600">💡 <strong>Why:</strong> {d.why}</div>
                    <div className="text-red-500">❌ <strong>Rejected:</strong> {d.alt}</div>
                    <div className="text-emerald-700 font-bold">✅ <strong>Result:</strong> {d.res}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 14. 14 UX STATES MATRIX ─── */}
          <motion.section
            id="edge-cases"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                14 // UX STATES MATRIX
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Designing Beyond the Happy Path
              </h2>
            </div>

            {/* 14 Visual UX State Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {uxStates.map((st) => (
                <div key={st.id} className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${st.dot}`} />
                    <span className="font-mono text-xs font-bold text-slate-900">{st.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 font-sans leading-snug">{st.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 15. MICROCOPY & SYSTEM MESSAGES ─── */}
          <motion.section
            id="microcopy"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                15 // MICROCOPY &amp; SYSTEM MESSAGES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                The Interface Explains What the System Knows
              </h2>
            </div>

            {/* Visual Microcopy Message Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { cat: "Node metadata", action: "Create node", copy: "Configure the reusable information for this component. You'll add its Python logic next." },
                { cat: "Versioning", action: "Save as new version", copy: "Keep the current version available and save these changes as the next iteration." },
                { cat: "Pipeline validation", action: "Connection mismatch", copy: "train_model expects Tensor[1024], but normalizer outputs Tensor[512]. Update port or upstream node." },
                { cat: "Ready", action: "Pipeline ready", copy: "Everything checks out. Ready to run." },
                { cat: "Runtime", action: "Training is running", copy: "3 of 4 nodes have completed." },
                { cat: "Failure", action: "Node failed", copy: "This node failed during execution. The related error and runtime logs are shown below." },
                { cat: "Cockpit filtering", action: "Filtered view", copy: "Showing runtime information for Training. Select another node to inspect its logs, artifacts and history." },
                { cat: "Completed", action: "Pipeline completed", copy: "Pipeline completed successfully. Review this run or compare it with a previous version." },
              ].map((m, i) => (
                <div key={i} className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-1 font-mono text-xs">
                    <span className="font-bold text-slate-500 uppercase">{m.cat}</span>
                    <span className="text-[#2563EB] font-bold">{m.action}</span>
                  </div>
                  <div className="p-2.5 rounded bg-blue-50/60 font-mono text-xs text-blue-900 border border-blue-100">
                    &ldquo;{m.copy}&rdquo;
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 16. VISUAL DESIGN NOTES ─── */}
          <motion.section
            id="design-system"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                16 // VISUAL DESIGN NOTES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Visual Density Followed the Task
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {[
                { title: "Canvas", desc: "Prioritises topology, state & relationships." },
                { title: "Node Config", desc: "Structured fields reduce syntax parsing." },
                { title: "Code", desc: "Monospace & standard editor behavior." },
                { title: "Runtime Status", desc: "Colour reserved for execution state." },
                { title: "Cockpit", desc: "Intentionally denser for technical debugging." },
              ].map((v, i) => (
                <div key={i} className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <span className="font-mono text-xs font-bold text-slate-900 block">{v.title}</span>
                  <p className="text-xs text-slate-600 font-sans leading-snug">{v.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 17. IMPACT & HONEST REFLECTION ─── */}
          <motion.section
            id="reflection"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pb-16"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
                17 // IMPACT &amp; HONEST REFLECTION
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What Changed
              </h2>
            </div>

            {/* Dark Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-1 shadow-lg border border-slate-800">
                <div className="text-4xl font-black font-mono text-emerald-400">6 / 7</div>
                <div className="text-sm font-bold text-slate-200">Identified Failed Node</div>
                <p className="text-xs text-slate-400 font-sans">Participants identified the failed node without assistance.</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-1 shadow-lg border border-slate-800">
                <div className="text-4xl font-black font-mono text-blue-400">0</div>
                <div className="text-sm font-bold text-slate-200">External Log Switches</div>
                <p className="text-xs text-slate-400 font-sans">No participant needed to leave tested workflow to open external logs.</p>
              </div>
            </div>

            {/* What I Would Improve Next */}
            <div className="space-y-3 pt-2">
              <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider block border-b border-slate-200 pb-1">
                What I Would Improve Next
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <span className="font-mono text-xs font-bold text-slate-900">Version Comparison</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    Better way to compare what changed between versions: config, code, inputs and runtime results.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                  <span className="font-mono text-xs font-bold text-slate-900">Parallel Failure Handling</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    Add a pipeline-level failure summary before asking users to investigate individual nodes in parallel branches.
                  </p>
                </div>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white space-y-4 shadow-lg border border-slate-800">
              <span className="font-mono text-xs font-bold text-blue-400 uppercase tracking-wider block">
                WHAT I LEARNED
              </span>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
                My first instinct was to think of this as a canvas problem. It wasn't. It was a <strong className="text-white underline decoration-blue-500">continuity problem</strong>.
              </p>
              <div className="p-4 rounded-2xl bg-blue-950/80 border border-blue-500/60 font-mono text-xs text-blue-200 font-bold">
                Structure the repetitive work. Preserve the technical work. Keep context attached to the object the user already understands.
              </div>
            </div>
          </motion.section>
</main>
      </div>

      {/* ─── FULLSCREEN PRODUCTION SCREEN ZOOM MODAL ─── */}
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
                <span className="bg-[#2563EB] text-white px-2.5 py-1 rounded font-bold">
                  Screen {pipelineScreens[productShowcaseIndex].step} / 14
                </span>
                <span className="text-white font-bold text-sm hidden sm:inline">
                  {pipelineScreens[productShowcaseIndex].title}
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
                src={pipelineScreens[productShowcaseIndex].image}
                alt={pipelineScreens[productShowcaseIndex].title}
                className="max-h-full max-w-full object-contain rounded-xl shadow-2xl border border-white/10"
              />
            </div>

            {/* Modal Bottom Controls */}
            <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-white/70">
              <button
                onClick={() => setProductShowcaseIndex((prev) => Math.max(0, prev - 1))}
                disabled={productShowcaseIndex === 0}
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition-all flex items-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Screen</span>
              </button>

              <div className="text-center hidden sm:block">
                <span className="text-white font-bold block">{pipelineScreens[productShowcaseIndex].headline}</span>
                <span className="text-white/40 text-[11px]">{pipelineScreens[productShowcaseIndex].url}</span>
              </div>

              <button
                onClick={() => setProductShowcaseIndex((prev) => Math.min(pipelineScreens.length - 1, prev + 1))}
                disabled={productShowcaseIndex === pipelineScreens.length - 1}
                className="px-5 py-2 rounded-full bg-[#2563EB] hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition-all flex items-center gap-2 shadow-lg"
              >
                <span>Next Screen</span>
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
