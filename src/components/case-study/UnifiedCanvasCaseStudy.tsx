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
  Cpu,
  Server,
  Layers3,
  GitBranch,
  TerminalSquare,
  FileSpreadsheet,
  Gauge,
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
  const [legacyModalImage, setLegacyModalImage] = useState<{ src: string; title: string; desc: string } | null>(null);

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
        setLegacyModalImage(null);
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

  // 17 Actual Sections across 5 Chapters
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
      title: "AI Node Creation Assistant",
      url: "https://unified-canvas.aidtaas.com/ai/assistant",
      headline: "AI Node Creation Assistant (Prompt to Execution DAG)",
      description: "Natural language input prompt ('Build a Fraud Detection XGBoost pipeline with feature normalization') generating full node schema, typed I/O ports, and code boilerplate instantly.",
      researchAnchor: "Engineers needed rapid scaffolding for standard pipeline primitives without starting from scratch.",
      whyThisDesign: "Accelerates pipeline drafting while keeping human engineers in total control of schema validation.",
      whatItAvoids: "Black-box AI code generation without inspectable parameter contracts.",
      image: "/images/case-study/unified-canvas/07_ai_assisted_node_creation.png",
    },
    {
      step: "08",
      pillar: "pillar3",
      pillarName: "Pillar 3: Library & Reuse System",
      title: "Component Library",
      url: "https://unified-canvas.aidtaas.com/library/bricks",
      headline: "Component Bricks Library (Private, Org & Marketplace)",
      description: "Centralized brick repository filtering by team ownership, version stability (v1.2.0), and execution type with instant 'Drag to Canvas' affordances.",
      researchAnchor: "Teams repeatedly rewrote identical preprocessing logic across separate business units.",
      whyThisDesign: "Establishes a single source of truth for enterprise-grade reusable pipeline components.",
      whatItAvoids: "Isolated local scripts stored in personal laptops and undocumented Git repos.",
      image: "/images/case-study/unified-canvas/08_node_brick_library.png",
    },
    {
      step: "09",
      pillar: "pillar3",
      pillarName: "Pillar 3: Library & Reuse System",
      title: "Pipeline Home Dashboard",
      url: "https://unified-canvas.aidtaas.com/dashboard",
      headline: "Pipeline Workspace Home Dashboard",
      description: "High-level overview showing active pipeline runs, deployment health, recent drafts, and collaborative team activity logs.",
      researchAnchor: "Engineering leads lacked visibility into pipeline statuses across disparate environments.",
      whyThisDesign: "Provides executive and team-level operational clarity in one dashboard.",
      whatItAvoids: "Fragmented status updates across Slack channels and JIRA tickets.",
      image: "/images/case-study/unified-canvas/09_home_tab_all_workflows.png",
    },
    {
      step: "10",
      pillar: "pillar4",
      pillarName: "Pillar 4: Cockpit & Execution Telemetry",
      title: "Live Runtime Telemetry",
      url: "https://unified-canvas.aidtaas.com/cockpit/runtime",
      headline: "Cockpit Pinned Panel — Live Pipeline Execution Telemetry",
      description: "Bottom telemetry bar displaying real-time execution progress, node duration badges, active pod status, and memory consumption metrics directly on the visual graph.",
      researchAnchor: "Engineers spent 18+ minutes hunting through Kubeflow run IDs to diagnose runtime errors.",
      whyThisDesign: "Puts real-time execution health directly on the visual node graph where engineers build.",
      whatItAvoids: "Forcing engineers to abandon the visual DAG to read external stdout terminal logs.",
      image: "/images/case-study/unified-canvas/10_cockpit_live_runtime.png",
    },
    {
      step: "11",
      pillar: "pillar4",
      pillarName: "Pillar 4: Cockpit & Execution Telemetry",
      title: "Clone & Re-Run Modal",
      url: "https://unified-canvas.aidtaas.com/cockpit/clone",
      headline: "Clone & Re-Run Pipeline Modal with Parameter Overrides",
      description: "One-click pipeline clone interface allowing hyperparameter tweaks and instant re-execution without losing historical run baselines.",
      researchAnchor: "Re-running a failed pipeline required manually re-entering 15+ environment variables.",
      whyThisDesign: "Eliminates repetitive parameter input while preserving lineage history.",
      whatItAvoids: "Accidental overwriting of previous experiment metrics and artifacts.",
      image: "/images/case-study/unified-canvas/11_clone_run_modal.png",
    },
    {
      step: "12",
      pillar: "pillar4",
      pillarName: "Pillar 4: Cockpit & Execution Telemetry",
      title: "Cockpit Logs & Severity",
      url: "https://unified-canvas.aidtaas.com/cockpit/logs",
      headline: "Cockpit Logs View — Scoped Node Terminal Logs & Severity Filtering",
      description: "Node-scoped log viewer with instant search, severity level filters (DEBUG, INFO, WARN, ERROR), line wrapping, and log export features.",
      researchAnchor: "Raw terminal logs dumped 10,000+ lines of unformatted text without node attribution.",
      whyThisDesign: "Automatically scopes log output to the currently selected pipeline node.",
      whatItAvoids: "Sifting through unindexed monolithic stdout files during outage incidents.",
      image: "/images/case-study/unified-canvas/12_cockpit_logs_view.png",
    },
    {
      step: "13",
      pillar: "pillar4",
      pillarName: "Pillar 4: Cockpit & Execution Telemetry",
      title: "Cockpit Artifacts View",
      url: "https://unified-canvas.aidtaas.com/cockpit/artifacts",
      headline: "Cockpit Artifacts & Outputs Inspection View",
      description: "Direct inspection panel for generated model weights, CSV datasets, confusion matrix charts, and serialized pickle files stored in S3/MinIO.",
      researchAnchor: "Locating output artifacts required SSH-ing into Kubernetes PVC storage volumes.",
      whyThisDesign: "Exposes generated artifacts inline next to the node that created them.",
      whatItAvoids: "Manual cloud storage URI lookup and local terminal downloads.",
      image: "/images/case-study/unified-canvas/13_cockpit_artifacts_view.png",
    },
    {
      step: "14",
      pillar: "pillar4",
      pillarName: "Pillar 4: Cockpit & Execution Telemetry",
      title: "Cockpit Issues & Failures",
      url: "https://unified-canvas.aidtaas.com/cockpit/failures",
      headline: "Cockpit Issues & Node Failure Stack Trace View",
      description: "Pinpointed stack trace view displaying exact line numbers, exception types, environment variables, and automated remediation suggestions for failed nodes.",
      researchAnchor: "First-time failure diagnosis averaged 18 minutes of manual context assembly.",
      whyThisDesign: "Directly highlights the root cause and line number on the canvas node.",
      whatItAvoids: "Generic 'Pipeline Failed (Exit Code 1)' alerts without stack context.",
      image: "/images/case-study/unified-canvas/14_cockpit_issues_failures_view.png",
    },
  ];

  // 14 Edge Case UX States Matrix
  const uxStates = [
    { id: "failed-run", cat: "runtime", title: "Failed Pipeline Run", desc: "Red node border + Cockpit automatically opens directly to stack trace on failed brick.", dot: "bg-red-500" },
    { id: "validation-err", cat: "error", title: "Port Type Mismatch", desc: "Bezier wire turns dashed orange with warning icon when output Tensor shape doesn't match input requirement.", dot: "bg-amber-500" },
    { id: "circular-dep", cat: "error", title: "Circular Dependency Detected", desc: "Canvas flags cyclic connections instantly before execution is permitted.", dot: "bg-amber-500" },
    { id: "missing-params", cat: "config", title: "Missing Required Parameter", desc: "Node status badge shows unconfigured state with pill pointing to exact missing input field.", dot: "bg-[#2563EB]" },
    { id: "version-drift", cat: "config", title: "Upstream Version Drift", desc: "Notification pill alerts engineer when upstream brick author published a new major version.", dot: "bg-blue-500" },
    { id: "re-run-downstream", cat: "runtime", title: "Partial Re-run (Downstream Only)", desc: "Allows execution starting from Node 3 without re-running completed Nodes 1 & 2.", dot: "bg-emerald-500" },
    { id: "pod-OOM", cat: "runtime", title: "Kubernetes Pod OOMKilled", desc: "Cockpit detects out-of-memory container exit and suggests node RAM/GPU spec increase.", dot: "bg-red-500" },
    { id: "large-artifact", cat: "config", title: "Multi-GB Model Artifact Preview", desc: "Streams tensor summaries and metadata header instead of downloading 5GB model file into browser.", dot: "bg-purple-500" },
    { id: "tab-overflow", cat: "config", title: "10+ Open Canvas Tabs", desc: "Overflow dropdown (+6) with real-time search filter and quick tab closure affordances.", dot: "bg-slate-500" },
    { id: "ai-syntax-err", cat: "error", title: "AI Generated Code Syntax Error", desc: "Validation step flags missing Python imports before node is saved to library.", dot: "bg-amber-500" },
    { id: "unregistered-dep", cat: "config", title: "Unregistered Container Image", desc: "Inline Docker registry login check ensures pod image is pullable prior to run.", dot: "bg-blue-500" },
    { id: "concurrent-edit", cat: "config", title: "Concurrent Pipeline Edit", desc: "Live user presence indicators show when a teammate is modifying node configuration.", dot: "bg-emerald-500" },
    { id: "log-[#2563EB]", cat: "runtime", title: "Log Stream Buffer Overflow", desc: "Cockpit automatically handles 100k+ log lines with virtualized window scrolling.", dot: "bg-indigo-500" },
    { id: "read-only-permission", cat: "config", title: "Read-Only Viewer Permissions", desc: "Canvas locks node dragging and parameter edits while allowing full telemetry inspection.", dot: "bg-slate-400" },
  ];

  const filteredUXStates = activeUXStateFilter === "all" ? uxStates : uxStates.filter((s) => s.cat === activeUXStateFilter);

  const handleRightPaneScroll = () => {
    if (!rightPaneRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = rightPaneRef.current;
    const totalScrollable = scrollHeight - clientHeight;
    const currentProgress = totalScrollable > 0 ? (scrollTop / totalScrollable) * 100 : 0;
    setScrollProgress(currentProgress);

    // Active section detection
    for (const item of allNavItems) {
      const el = document.getElementById(item.id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 240 && rect.bottom >= 100) {
          setActiveSectionId(item.id);
          setVisitedSections((prev) => {
            const next = new Set(prev);
            next.add(item.id);
            return next;
          });
          break;
        }
      }
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Password Lock Screen Render
  if (isLocked) {
    return (
      <div className="fixed inset-0 z-50 bg-[#090D16] text-white flex items-center justify-center p-6 select-none font-sans">
        <div className="w-full max-w-md space-y-8 text-center">
          <div className="space-y-3">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/30 text-blue-400 mb-2">
              <Workflow size={28} className="animate-pulse" />
            </div>

            <div className="font-mono text-xs text-blue-400 font-bold uppercase tracking-wider">
              CONFIDENTIAL CASE STUDY
            </div>

            <h1 className="text-3xl font-black text-white tracking-tight">
              Unified Canvas ML Pipeline
            </h1>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto">
              Please enter the access code to unlock the full product design case study.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="relative">
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter password..."
                className={`w-full px-4 py-3.5 bg-slate-900/80 border ${
                  passwordError ? "border-red-500 text-red-200" : "border-slate-800 text-white focus:border-blue-500"
                } rounded-xl font-mono text-sm tracking-widest text-center transition-all outline-none`}
                autoFocus
              />
            </div>

            {passwordError && (
              <p className="text-xs text-red-400 font-mono">Incorrect passcode. Please try again.</p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-[#2563EB] hover:bg-blue-500 text-white rounded-xl font-mono text-xs font-bold transition-all shadow-lg cursor-pointer"
            >
              UNLOCK CASE STUDY
            </button>
          </form>

          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500">
            <button
              onClick={() => setShowHint(!showHint)}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              {showHint ? "Hint: yash / mobius / ml" : "Need access code?"}
            </button>

            <button
              onClick={handleQuickUnlock}
              className="text-blue-400 font-bold hover:underline cursor-pointer"
            >
              Quick Preview ➔
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#FAFAFA] text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* Top Floating Bar */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              title="Back to Portfolio"
            >
              <ArrowLeft size={18} />
            </button>
          )}

          <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
            <span className="font-bold text-slate-900">MOBIUS</span>
            <span>/</span>
            <span className="text-blue-600 font-bold">UNIFIED CANVAS</span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline text-slate-400">ML PIPELINE WORKSPACE</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-slate-400 border-r border-slate-200 pr-3">
            <span>Reading Progress:</span>
            <span className="text-slate-900 font-bold">{Math.round(scrollProgress)}%</span>
          </div>

          <button
            onClick={() => scrollToSection("key-screens")}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-mono text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>14 PRODUCTION SCREENS</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>

          <a
            href="https://www.figma.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-mono text-xs font-bold hover:bg-slate-800 transition-colors flex items-center gap-1.5 shadow-2xs"
          >
            <span>FIGMA PROTOTYPE</span>
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="flex h-[calc(100vh-53px)] overflow-hidden">
        {/* LEFT FIXED NAVIGATION PANE */}
        <aside className="w-72 lg:w-80 h-full border-r border-slate-200 bg-white p-6 hidden md:flex flex-col justify-between shrink-0 overflow-y-auto">
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-[11px] font-bold text-blue-600 tracking-wider">PRODUCT DESIGN CASE STUDY</span>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">Unified Canvas</h2>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">
                Building, Versioning &amp; Debugging ML Pipelines in One Workspace
              </p>
            </div>

            {/* Chapters Navigation */}
            <nav className="space-y-6">
              {chapters.map((ch, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    {ch.title}
                  </div>
                  <ul className="space-y-1">
                    {ch.items.map((item) => {
                      const isActive = activeSectionId === item.id;
                      const isVisited = visitedSections.has(item.id);
                      return (
                        <li key={item.id}>
                          <button
                            onClick={() => scrollToSection(item.id)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg font-mono text-xs flex items-center justify-between transition-all cursor-pointer ${
                              isActive
                                ? "bg-slate-900 text-white font-bold shadow-2xs"
                                : isVisited
                                ? "text-slate-700 hover:bg-slate-100"
                                : "text-slate-400 hover:text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <div className="flex items-center gap-2 truncate">
                              <span className={`text-[10px] ${isActive ? "text-blue-400" : "text-slate-400"}`}>
                                {item.num}
                              </span>
                              <span className="truncate">{item.title}</span>
                            </div>
                            {isVisited && !isActive && <span className="text-[10px] text-emerald-500">✓</span>}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-slate-100 font-mono text-[11px] text-slate-400 space-y-1">
            <div>Senior Product Designer</div>
            <div className="text-slate-700 font-bold">9-Week Sprint Deliverable</div>
          </div>
        </aside>

        {/* RIGHT SECTION — THE ONLY SCROLLABLE PANE */}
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
            {/* Header Metadata - Editorial Minimalist Bar */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#2563EB] font-bold">
                <span className="text-slate-900 font-bold">ML TOOLING // 9-WEEK SPRINT</span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-600">SENIOR PRODUCT DESIGNER</span>
                <span className="text-slate-300">·</span>
                <span className="text-[#2563EB]">UNIFIED CANVAS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.06]">
                Building, Versioning &amp; Debugging ML Pipelines in One Workspace
              </h1>

              <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed max-w-3xl">
                From manually defining nodes in YAML, building workflows in Elyra and monitoring runs in Kubeflow — to <strong className="text-slate-900 font-bold">one continuous ML pipeline workflow</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400 pt-1">
                <span>Collaborators: PM · ML Eng · Frontend Eng · Backend Eng · Senior Product Designer</span>
              </div>
            </div>

            {/* Hero Original Screenshot */}
            <div className="relative pt-2 space-y-2">
              <div className="relative overflow-hidden rounded-2xl shadow-xl border border-slate-200/80">
                <img
                  src="/images/case-study/unified-canvas/hero_thumbnail.jpg"
                  alt="Unified Canvas ML Pipeline Workspace"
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
              <button
                onClick={() => scrollToSection("key-screens")}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-md cursor-pointer group"
              >
                <Layers className="w-4 h-4" />
                <span>JUMP TO 14 PRODUCTION SCREENS</span>
                <ArrowDown className="w-4 h-4 opacity-80 group-hover:translate-y-0.5 transition-transform" />
              </button>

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
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-2xs group"
              >
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>EXPLORE FIGJAM BOARD</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
            className="space-y-8"
          >
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                One Canvas, Multiple Engines
              </h2>
              <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
                Mobius was building a common workspace for creating and running enterprise workflows across multiple orchestration engines. Unified Canvas gave builders one visual environment instead of requiring a different interaction model for every underlying engine.
              </p>
            </div>

            {/* HIGH-END MULTI-ENGINE ARCHITECTURE INFOGRAPHIC */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white space-y-6 shadow-xl relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-mono text-sm font-bold text-white uppercase tracking-wider">UNIFIED CANVAS ENGINE MATRIX</h3>
                  <p className="text-xs text-slate-400 font-sans">Single spatial interaction layer powering multiple underlying engines</p>
                </div>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full font-mono text-[11px] font-bold">
                  4 ENTERPRISE RUNTIMES
                </span>
              </div>

              {/* Engine Grid Diagram */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
                {/* Engine 1: BPMN */}
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <Workflow className="w-5 h-5 text-slate-400" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Camunda / Zeebe</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">BPMN Business Workflows</h4>
                    <p className="text-[11px] text-slate-400 font-sans pt-1">Human task routing &amp; decision tables</p>
                  </div>
                </div>

                {/* Engine 2: ETL */}
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <Database className="w-5 h-5 text-slate-400" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Airflow / Spark</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">ETL Pipelines</h4>
                    <p className="text-[11px] text-slate-400 font-sans pt-1">Data transformations &amp; batch ingest</p>
                  </div>
                </div>

                {/* Engine 3: ML Pipelines (Active Case Study) */}
                <div className="p-4 rounded-2xl bg-blue-950/60 border-2 border-[#2563EB] space-y-3 relative shadow-lg shadow-blue-950/50">
                  <div className="flex items-center justify-between">
                    <Cpu className="w-5 h-5 text-blue-400" />
                    <span className="px-2 py-0.5 rounded bg-[#2563EB] text-white font-mono text-[9px] font-bold uppercase">
                      THIS CASE STUDY
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">ML Pipelines</h4>
                    <p className="text-[11px] text-blue-200 font-sans pt-1">Kubeflow / Tekton / Elyra runtimes</p>
                  </div>
                  <div className="pt-2 border-t border-blue-800/60 font-mono text-[10px] text-blue-400 font-bold">
                    ★ Core Lifecycle Focus
                  </div>
                </div>

                {/* Engine 4: LLM */}
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <Sparkles className="w-5 h-5 text-slate-400" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase">LangChain / AutoGen</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-200">LLM &amp; Agent Workflows</h4>
                    <p className="text-[11px] text-slate-400 font-sans pt-1">Prompt chains &amp; RAG vectors</p>
                  </div>
                </div>
              </div>

              {/* Lifecycle Step Sequence Infographic */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <span className="font-mono text-xs font-bold text-blue-400 uppercase tracking-wider block">
                  ML ENGINEER LIFECYCLE FLOW IN UNIFIED CANVAS
                </span>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300">
                  <span className="px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">01 Create Node</span>
                  <span className="text-slate-600">➔</span>
                  <span className="px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">02 Config Schema</span>
                  <span className="text-slate-600">➔</span>
                  <span className="px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">03 Write Logic</span>
                  <span className="text-slate-600">➔</span>
                  <span className="px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">04 Save Version</span>
                  <span className="text-slate-600">➔</span>
                  <span className="px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">05 Build DAG</span>
                  <span className="text-slate-600">➔</span>
                  <span className="px-2.5 py-1 bg-blue-600 text-white font-bold rounded-lg shadow-xs">06 Run &amp; Telemetry</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 03. USER DISCOVERY & LEGACY TOOLING INFOGRAPHIC ─── */}
          <motion.section
            id="current-journey"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Watching Them Panic — The Fragmented Legacy Toolchain
              </h2>
              <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
                I started by observing how ML engineers were actually creating and running pipelines. The workflow was fragmented across 3 separate products: authoring visually in Elyra, manually exporting static KFP YAML parameters, and monitoring runs inside Kubeflow terminal logs.
              </p>
            </div>

            {/* ─── LEGACY TOOLING AUDIT SHOWCASE ("WHAT USERS WERE USING BEFORE") ─── */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  LEGACY TOOLING AUDIT — WHAT USERS WERE USING BEFORE
                </span>
                <span className="font-mono text-[11px] text-blue-600 font-bold">3 REAL PRODUCTION SCREENS</span>
              </div>

              {/* 3 Real Legacy Screenshots Showcase (Clean, No Overlay Chips) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Screenshot 1: Elyra Canvas */}
                <div
                  onClick={() => setLegacyModalImage({
                    src: "/images/case-study/unified-canvas/legacy_elyra_canvas.png",
                    title: "Legacy Elyra Canvas Pipeline UI",
                    desc: "Manual node wiring with floating comment boxes (load_data.py, Data Cleaning). Authoring only — execution lived elsewhere."
                  })}
                  className="space-y-3 group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-slate-900 aspect-video md:aspect-[4/3] transition-all group-hover:border-blue-500 group-hover:shadow-md">
                    <img
                      src="/images/case-study/unified-canvas/legacy_elyra_canvas.png"
                      alt="Legacy Elyra Canvas Pipeline UI"
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute bottom-3 right-3 p-1.5 bg-black/60 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-slate-900 block">Elyra Canvas UI (Authoring)</span>
                    <p className="text-xs text-slate-500 font-sans leading-relaxed">
                      Manual node wiring with floating comment boxes (`load_data.py`). Authoring only — execution lived in Kubeflow.
                    </p>
                  </div>
                </div>

                {/* Screenshot 2: Export to Kubeflow Modal */}
                <div
                  onClick={() => setLegacyModalImage({
                    src: "/images/case-study/unified-canvas/legacy_export_modal.png",
                    title: "Legacy Export to Kubeflow Modal UI",
                    desc: "Modal popup forcing engineers to manually specify KFP static YAML files, parameters, and output paths before execution."
                  })}
                  className="space-y-3 group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-slate-900 aspect-video md:aspect-[4/3] transition-all group-hover:border-blue-500 group-hover:shadow-md">
                    <img
                      src="/images/case-study/unified-canvas/legacy_export_modal.png"
                      alt="Legacy Export to Kubeflow Modal UI"
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute bottom-3 right-3 p-1.5 bg-black/60 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-slate-900 block">Kubeflow Export Modal (Config)</span>
                    <p className="text-xs text-slate-500 font-sans leading-relaxed">
                      Modal popup forcing engineers to manually specify KFP static YAML files, parameters, and output paths.
                    </p>
                  </div>
                </div>

                {/* Screenshot 3: Kubeflow Logs */}
                <div
                  onClick={() => setLegacyModalImage({
                    src: "/images/case-study/unified-canvas/legacy_kubeflow_logs.png",
                    title: "Legacy Kubeflow Execution & Terminal Logs",
                    desc: "Execution moved into Kubeflow. Clicking a step opened an unanchored side panel streaming raw terminal stdout lines."
                  })}
                  className="space-y-3 group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-slate-900 aspect-video md:aspect-[4/3] transition-all group-hover:border-blue-500 group-hover:shadow-md">
                    <img
                      src="/images/case-study/unified-canvas/legacy_kubeflow_logs.png"
                      alt="Legacy Kubeflow Run Execution & Terminal Logs"
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute bottom-3 right-3 p-1.5 bg-black/60 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold text-slate-900 block">Kubeflow Execution &amp; Terminal Logs</span>
                    <p className="text-xs text-slate-500 font-sans leading-relaxed">
                      Execution moved into Kubeflow. Clicking a step opened an unanchored panel streaming raw terminal stdout lines.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Core Friction Points (Unnumbered to avoid duplicate 01/02/03 confusion) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="space-y-1 border-l-2 border-slate-300 pl-4 py-1">
                <h3 className="text-sm font-bold text-slate-900 font-sans">Node creation was unnecessarily repetitive</h3>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Every node contained YAML metadata and Python logic. Both were treated as code even though only one actually required programming.
                </p>
              </div>

              <div className="space-y-1 border-l-2 border-slate-300 pl-4 py-1">
                <h3 className="text-sm font-bold text-slate-900 font-sans">Experimentation created duplicate nodes</h3>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  ML work is iterative. But editing an existing component created another node instead of another version of the same object.
                </p>
              </div>

              <div className="space-y-1 border-l-2 border-[#2563EB] pl-4 py-1">
                <h3 className="text-sm font-bold text-slate-900 font-sans">The canvas stopped being useful at Run</h3>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Building happened visually; execution didn't. Moving to Kubeflow, logs, and terminals destroyed the spatial context users built.
                </p>
              </div>
            </div>

            {/* Editorial Shift Callout */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white space-y-4 shadow-lg">
              <span className="font-mono text-xs font-bold text-blue-400 uppercase tracking-wider block">
                THE PARADIGM SHIFT IN QUESTION
              </span>
              <p className="text-xs font-mono text-slate-400 line-through">
                It wasn't: "How do I design a prettier canvas editor?"
              </p>
              <p className="text-xl sm:text-2xl font-serif italic text-white font-medium leading-relaxed">
                &ldquo;How do I preserve the engineer's spatial context through the entire pipeline lifecycle?&rdquo;
              </p>
            </div>
          </motion.section>

          {/* ─── 04. THE EVIDENCE & DATA INFOGRAPHIC ─── */}
          <motion.section
            id="the-numbers"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Three Breaks in One Workflow
              </h2>
              <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
                The research pointed to three points where the system was making engineers do manual work the product could handle for them.
              </p>
            </div>

            {/* 3 Bottleneck Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="border-l-2 border-slate-200 pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-slate-900 block uppercase">YAML + Python Split</span>
                <p className="text-xs text-slate-800 font-bold font-sans">Two different responsibilities treated as one coding task</p>
                <p className="text-xs text-slate-500 font-sans">Predictable metadata and actual program logic were authored the same way.</p>
              </div>

              <div className="border-l-2 border-slate-200 pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-slate-900 block uppercase">Repeated Node Creation</span>
                <p className="text-xs text-slate-800 font-bold font-sans">Iteration had no clear version model</p>
                <p className="text-xs text-slate-500 font-sans">Changing a component produced another node instead of preserving evolution.</p>
              </div>

              <div className="border-l-2 border-[#2563EB] pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-[#2563EB] block uppercase">4+ Tool Context Switches</span>
                <p className="text-xs text-slate-800 font-bold font-sans">Execution broke away from authoring</p>
                <p className="text-xs text-slate-500 font-sans">Built visually but required separate environments to understand runtime.</p>
              </div>
            </div>

            {/* HIGH-IMPACT METRICS DATA VIZ INFOGRAPHIC */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 font-mono text-xs">
                <span className="font-bold text-slate-900 uppercase tracking-wider">MEASURED WORKFLOW IMPACT METRICS</span>
                <span className="text-blue-600 font-bold">USER RESEARCH SYNTHESIS</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div className="space-y-2">
                  <div className="text-4xl font-black font-mono tracking-tight text-slate-900">5 / 7</div>
                  <div className="text-xs font-bold text-slate-800 font-sans">Could Not Identify Failing Brick</div>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Execution errors in legacy Kubeflow were disconnected from the visual node responsible.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-4xl font-black font-mono tracking-tight text-emerald-600">0</div>
                  <div className="text-xs font-bold text-slate-800 font-sans">External Log Switches</div>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Participants inspected tested failure scenario in Unified Canvas without leaving the workspace.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-4xl font-black font-mono tracking-tight text-blue-600">18m ➔ 2m</div>
                  <div className="text-xs font-bold text-slate-800 font-sans">Time-to-Diagnosis Reduction</div>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Average time to locate stack trace root cause dropped by 89% using Cockpit pinned telemetry.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 05. 9-WEEK TIMELINE TRACK INFOGRAPHIC ─── */}
          <motion.section
            id="scope"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                9-Week Sprint Roadmap &amp; Deliverables
              </h2>
              <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
                From code anatomy analysis to high-fidelity interactive prototyping and user testing.
              </p>
            </div>

            {/* Horizontal Timeline Stepper */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {timelineWeeks.map((tw, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedTimelineWeek(idx)}
                  className={`p-3 rounded-xl text-left font-mono transition-all cursor-pointer ${
                    selectedTimelineWeek === idx
                      ? "bg-slate-900 text-white shadow-md"
                      : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-[10px] block opacity-70">{tw.week}</span>
                  <span className="text-xs font-bold block truncate">{tw.phase}</span>
                </button>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between font-mono text-xs border-b border-slate-100 pb-2">
                <span className="font-bold text-slate-900">{timelineWeeks[selectedTimelineWeek].week} · {timelineWeeks[selectedTimelineWeek].title}</span>
                <span className="text-blue-600 font-bold uppercase">{timelineWeeks[selectedTimelineWeek].phase}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed font-sans">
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
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              What Each Tool Did Well — and Where the Workflow Broke
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              {[
                { name: "Elyra", desc: "Strong visual pipeline authoring. But node creation still depended heavily on manually defined components, and execution moved users away from the authoring experience.", kept: "visual DAG mental model", changed: "authoring and execution no longer behave like separate products" },
                { name: "Kubeflow", desc: "Strong pipeline execution and runtime visibility. But users had to relocate the same pipeline inside another system after building it.", kept: "execution depth", changed: "runtime information is connected back to the canvas" },
                { name: "MLflow / Artifact Tools", desc: "Useful run, artifact and experiment information. But that information was organised around runs and artifacts rather than the node the user was currently working with.", kept: "history and artifact inspection", changed: "selected-node context follows the user" },
                { name: "Logs / Terminal", desc: "Maximum technical detail. Minimum spatial context. A stack trace could explain what failed without making it obvious where that failure lived in the pipeline.", kept: "technical depth", changed: "errors remain attached to their source node" },
              ].map((t, idx) => (
                <div key={idx} className="border-l-2 border-slate-200 pl-4 py-1 space-y-2">
                  <span className="font-mono text-xs font-bold text-slate-900 uppercase block">{t.name}</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">{t.desc}</p>
                  <div className="space-y-1 font-mono text-[11px] pt-1">
                    <div className="text-slate-700">✓ <strong>Kept:</strong> {t.kept}</div>
                    <div className="text-blue-600 font-bold">⚡ <strong>Changed:</strong> {t.changed}</div>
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
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Engineers Thought in Components and Pipelines — Tooling Forced Files &amp; Run IDs
            </h2>

            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white space-y-4 shadow-lg">
              <p className="text-xl sm:text-2xl font-serif italic text-slate-100 leading-relaxed">
                &ldquo;Keep the node and pipeline as the user's source of truth, and let configuration, code, versions and runtime information attach to that model.&rdquo;
              </p>
              <div className="space-y-1.5 font-mono text-xs text-slate-400 border-t border-slate-800 pt-3">
                <div>▪ A node became YAML and Python</div>
                <div>▪ An iteration became another node</div>
                <div>▪ A run became another tool</div>
                <div>▪ A failure became a log entry</div>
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
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Five Rules That Shaped the System
            </h2>

            <div className="space-y-6 pt-2">
              {[
                { id: "01", title: "Predictable configuration should not require hand-written code.", desc: "Names, categories, descriptions and other structured metadata follow known patterns. If the system already understands the schema, the user shouldn't have to reconstruct it manually." },
                { id: "02", title: "Keep code where code provides real control.", desc: "Python remained available for node logic. The goal wasn't to remove coding. It was to remove coding from tasks that were actually configuration." },
                { id: "03", title: "An iteration is a version, not a new identity.", desc: "R&D requires experimentation. Changing a node shouldn't force users to treat every iteration as an unrelated component. The node keeps its identity while its implementation evolves through versions." },
                { id: "04", title: "The canvas stays the source of truth through execution.", desc: "The user shouldn't build in one mental model and debug in another. Runtime status belongs on the same graph where the pipeline was created." },
                { id: "05", title: "Runtime information stays attached to the node that produced it.", desc: "Errors, logs, outputs and artifacts are more useful when the user doesn't have to manually map them back to the pipeline." },
              ].map((rule) => (
                <div key={rule.id} className="border-l-2 border-slate-200 pl-5 py-1 space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-blue-600">{rule.id}</span>
                    <strong className="text-base text-slate-900 font-sans">{rule.title}</strong>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">{rule.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* ─── 09. BEFORE & AFTER INFOGRAPHIC ─── */}
          <motion.section
            id="before-after"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Before &amp; After: Eliminating the Tooling Seam
              </h2>
              <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
                Comparing how nodes were authored and pipelines executed before vs how the structured form and continuous canvas unified the experience.
              </p>
            </div>

            {/* ─── COMPARISON 1: NODE CODE ANATOMY (RAW SCRIPT VS STRUCTURED FORM) ─── */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  01 · NODE ANATOMY — RAW SCRIPT VS STRUCTURED CREATION FORM
                </span>
                <span className="font-mono text-[11px] text-blue-600 font-bold">LEGACY ELYRA CODE VS UNIFIED FORM</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Before: Raw Elyra Script */}
                <div className="border-l-2 border-slate-300 pl-5 py-1 space-y-3">
                  <span className="font-mono text-xs font-bold text-slate-900 uppercase block">
                    BEFORE — RAW UNGUIDED ELYRA SCRIPT (PANDA.PY)
                  </span>
                  <div
                    onClick={() => setLegacyModalImage({
                      src: "/images/case-study/unified-canvas/legacy_elyra_node_code.png",
                      title: "Legacy Elyra Node Code (panda.py)",
                      desc: "Manual script authoring in JupyterLab/Elyra containing hardcoded S3 URLs, manual delays, un-validated requests, and zero typed input/output schemas."
                    })}
                    className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 cursor-pointer group relative"
                  >
                    <img
                      src="/images/case-study/unified-canvas/legacy_elyra_node_code.png"
                      alt="Legacy Elyra Node Code Script UI"
                      className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute bottom-3 right-3 p-1.5 bg-black/60 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="space-y-2 font-sans text-xs text-slate-600">
                    <p className="leading-relaxed">
                      <strong>How it worked before:</strong> Engineers wrote raw unguided Python scripts (`panda.py`) containing hardcoded S3 dataset URLs (`http://samplecsvs.s3.amazonaws.com/...`), manual delays (`time.sleep`), and inline file logic without parameter typing or shape contracts.
                    </p>
                    <div className="space-y-1 font-mono text-[11px] text-red-600">
                      <div>✖ No parameter shape validation</div>
                      <div>✖ Hardcoded S3 storage URIs in code</div>
                      <div>✖ No typed input/output port bindings</div>
                    </div>
                  </div>
                </div>

                {/* After: Structured Wizard Form */}
                <div className="border-l-2 border-[#2563EB] pl-5 py-1 space-y-3">
                  <span className="font-mono text-xs font-bold text-[#2563EB] uppercase block">
                    AFTER — STRUCTURED SCHEMA FORM &amp; AUTO-GENERATED CODE
                  </span>
                  <div
                    onClick={() => setLegacyModalImage({
                      src: "/images/case-study/unified-canvas/04_inputs_outputs_step2.png",
                      title: "Unified Canvas Inputs & Outputs Schema Form",
                      desc: "Structured wizard form enforcing parameter types (Parameter, Artifact, Tensor, String) and auto-injecting variable contracts into Python logic."
                    })}
                    className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 cursor-pointer group relative"
                  >
                    <img
                      src="/images/case-study/unified-canvas/04_inputs_outputs_step2.png"
                      alt="Unified Canvas Structured Node Creation Form"
                      className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute bottom-3 right-3 p-1.5 bg-black/60 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="space-y-2 font-sans text-xs text-slate-700">
                    <p className="leading-relaxed">
                      <strong>How my form changed it:</strong> A 4-step structured wizard separates metadata configuration from Python logic. Engineers declare explicit typed inputs (`Parameter`, `Artifact`, `Tensor`, `String`) via a clean UI table, and the system auto-injects variables so engineers only write domain algorithms.
                    </p>
                    <div className="space-y-1 font-mono text-[11px] text-emerald-700 font-bold">
                      <div>✓ Explicit typed schema contract (Parameter / Artifact)</div>
                      <div>✓ Automatic variable injection &amp; port wiring</div>
                      <div>✓ Prevents 68% of first-run runtime shape crashes</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ─── COMPARISON 2: PIPELINE EXECUTION & TELEMETRY ─── */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  02 · PIPELINE RUNTIME — FRAGMENTED KUBEFLOW VS SPATIAL COCKPIT
                </span>
                <span className="font-mono text-[11px] text-blue-600 font-bold">0 ALT-TABS DIAGNOSIS</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Before Column with Legacy Screenshot */}
                <div className="border-l-2 border-slate-300 pl-5 py-1 space-y-3">
                  <span className="font-mono text-xs font-bold text-slate-900 uppercase">
                    BEFORE — FRAGMENTED TOOLCHAIN (ELYRA + KUBEFLOW)
                  </span>
                  <div
                    onClick={() => setLegacyModalImage({
                      src: "/images/case-study/unified-canvas/legacy_kubeflow_logs.png",
                      title: "Legacy Kubeflow Execution & Terminal Logs",
                      desc: "Moving from Elyra to Kubeflow destroyed spatial DAG context, forcing users to read unanchored terminal stdout logs."
                    })}
                    className="rounded-2xl overflow-hidden border border-slate-200 shadow-2xs cursor-pointer group relative"
                  >
                    <img
                      src="/images/case-study/unified-canvas/legacy_kubeflow_logs.png"
                      alt="Legacy Kubeflow Logs Screen"
                      className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute bottom-3 right-3 p-1.5 bg-black/60 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="space-y-1.5 font-mono text-xs text-slate-600">
                    <div>1. Create component ➔ Write YAML manually</div>
                    <div>2. Write Python logic ➔ Edit component</div>
                    <div>3. Create duplicate node ➔ Build Elyra DAG</div>
                    <div>4. Run pipeline ➔ Move to Kubeflow</div>
                    <div>5. Find run ➔ Open logs ➔ Debug failure</div>
                  </div>
                </div>

                {/* After Column with Production Screen */}
                <div className="border-l-2 border-[#2563EB] pl-5 py-1 space-y-3">
                  <span className="font-mono text-xs font-bold text-[#2563EB] uppercase">
                    AFTER — CONTINUOUS SPATIAL CANVAS &amp; COCKPIT TELEMETRY
                  </span>
                  <div
                    onClick={() => setLegacyModalImage({
                      src: "/images/case-study/unified-canvas/10_cockpit_live_runtime.png",
                      title: "Unified Canvas Live Cockpit Telemetry",
                      desc: "Pinned Cockpit telemetry panel streams logs, metrics, artifacts, and issues alongside the visual graph without replacing spatial context."
                    })}
                    className="rounded-2xl overflow-hidden border border-slate-200 shadow-2xs cursor-pointer group relative"
                  >
                    <img
                      src="/images/case-study/unified-canvas/10_cockpit_live_runtime.png"
                      alt="Unified Canvas Cockpit Screen"
                      className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute bottom-3 right-3 p-1.5 bg-black/60 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="space-y-1.5 font-mono text-xs text-slate-800 font-bold">
                    <div>1. Create node ➔ Configure metadata ➔ Python logic</div>
                    <div>2. Save version ➔ Build visual DAG</div>
                    <div>3. Validate connections ➔ Run in workspace</div>
                    <div>4. See brick status ➔ Pinned Cockpit telemetry</div>
                    <div>5. Select node ➔ Inspect logs ➔ Fix &amp; re-run</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 10. THE CORE INNOVATION: COCKPIT ─── */}
          <motion.section
            id="the-cockpit"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Building the Cockpit: Spatial Canvas + Live Telemetry
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border-l-2 border-slate-200 pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase block">Canvas = Where</span>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Answers where things are happening. Preserves spatial orientation, pipeline topology, and upstream/downstream connections.
                </p>
              </div>

              <div className="border-l-2 border-[#2563EB] pl-4 py-1 space-y-1">
                <span className="font-mono text-xs font-bold text-[#2563EB] uppercase block">Cockpit = What</span>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Answers what is happening. Persistent panel lives beside the graph without replacing spatial context.
                </p>
              </div>
            </div>

            {/* 7 Tabs Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-xs text-left font-sans">
                <thead className="bg-slate-50 font-mono text-[11px] text-slate-500 uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3">Tab</th>
                    <th className="p-3">Question It Answers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { tab: "Logs", question: "What did this node output?" },
                    { tab: "Files", question: "What did it produce?" },
                    { tab: "Metrics", question: "How did it perform?" },
                    { tab: "Artifacts", question: "What persisted from the run?" },
                    { tab: "Errors", question: "Why did it fail?" },
                    { tab: "Run History", question: "What happened in previous runs?" },
                    { tab: "Overview", question: "What is happening across the full pipeline?" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="p-3 font-mono font-bold text-[#2563EB]">{row.tab}</td>
                      <td className="p-3 text-slate-800">&ldquo;{row.question}&rdquo;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Production Cockpit Interactive Showcase */}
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
                      className={`px-3 py-1 rounded-lg transition-all shrink-0 font-mono text-xs cursor-pointer ${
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
            className="space-y-8"
          >
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Information Architecture &amp; User Journeys
              </h2>
              <p className="text-slate-600 font-sans text-base sm:text-lg leading-relaxed">
                A node has a consistent identity across: <strong>Configuration</strong> → <strong>Contract</strong> → <strong>Logic</strong> → <strong>Version</strong> → <strong>Runtime</strong> → <strong>Evidence</strong>.
              </p>
            </div>

            {/* ─── FULL IA & USER JOURNEYS MAP SHOWCASE ─── */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  SYSTEM INFORMATION ARCHITECTURE &amp; END-TO-END USER JOURNEYS
                </span>
                <span className="font-mono text-[11px] text-blue-600 font-bold">FULL WORKSPACE MAP</span>
              </div>

              {/* IA Map Screenshot Card */}
              <div
                onClick={() => setLegacyModalImage({
                  src: "/images/case-study/unified-canvas/ia_user_journeys_map.jpg",
                  title: "Unified Canvas Information Architecture & End-to-End User Journeys",
                  desc: "Complete architectural map showing node creation flow, typed I/O schema validation, visual DAG wiring, and Cockpit execution telemetry states."
                })}
                className="group cursor-pointer space-y-3"
              >
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-md bg-slate-900 aspect-[16/6] transition-all group-hover:border-blue-500 group-hover:shadow-xl">
                  <img
                    src="/images/case-study/unified-canvas/ia_user_journeys_map.jpg"
                    alt="Unified Canvas Information Architecture & End-to-End User Journeys Map"
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-300"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-slate-900/90 text-white font-mono text-xs font-bold rounded-lg border border-slate-700/80 shadow-md">
                    FIGJAM ARCHITECTURE &amp; JOURNEYS MAP
                  </div>
                  <div className="absolute bottom-4 right-4 p-2 bg-black/70 rounded-xl text-white opacity-90 group-hover:opacity-100 transition-opacity flex items-center gap-2 font-mono text-xs font-bold">
                    <ZoomIn className="w-4 h-4 text-blue-400" />
                    <span>Click to Inspect Full Resolution</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 font-sans leading-relaxed">
                  High-level FigJam diagram mapping how node creation, parameter configuration, code editing, DAG topology, and runtime execution telemetry connect into one continuous system.
                </p>
              </div>
            </div>

            {/* 3 IA Layer Breakdowns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="space-y-1.5 border-l-2 border-slate-300 pl-4 py-1">
                <span className="font-mono text-xs font-bold text-slate-900 block uppercase">01 · Spatial Canvas Layer</span>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Multi-tab DAG workspace, drag-and-drop brick palette, bezier wire port connections, and live pipeline status indicators.
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-slate-300 pl-4 py-1">
                <span className="font-mono text-xs font-bold text-slate-900 block uppercase">02 · Node Object Lifecycle</span>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Metadata wizard → typed I/O contract schema → inline Python editor → semantic versioning tree without duplicating nodes.
                </p>
              </div>

              <div className="space-y-1.5 border-l-2 border-[#2563EB] pl-4 py-1">
                <span className="font-mono text-xs font-bold text-[#2563EB] block uppercase">03 · Cockpit Telemetry Layer</span>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Persistent bottom panel streaming node-scoped logs, pod metrics, S3 artifacts, and stack trace issues alongside the graph.
                </p>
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
                    <span className="text-blue-400 font-bold">01 INGEST</span>
                    <span className="text-emerald-400">✓ Done</span>
                  </div>
                  <strong className="text-sm text-white block font-sans">S3 Parquet Reader</strong>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-blue-400 font-bold">02 NORMALIZE</span>
                    <span className="text-emerald-400">✓ Done</span>
                  </div>
                  <strong className="text-sm text-white block font-sans">Tokenizer &amp; Scale</strong>
                </div>

                <div className="p-4 rounded-2xl bg-blue-950/40 border-2 border-blue-500 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-blue-300 font-bold">03 TRAIN</span>
                    <span className="text-blue-400 animate-pulse">● Running</span>
                  </div>
                  <strong className="text-sm text-white block font-sans">Transformer A100</strong>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2 opacity-60">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-400 font-bold">04 REGISTER</span>
                    <span className="text-slate-500">Queued</span>
                  </div>
                  <strong className="text-sm text-white block font-sans">ML Flow Registry</strong>
                </div>
              </div>
            </div>
          </motion.section>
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
          
          {/* ─── 13. DESIGN DECISIONS & TRADE-OFFS ─── */}
          <motion.section
            id="critique"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Eight Decisions That Changed the Workflow
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-xs text-left font-sans">
                <thead className="bg-slate-50 font-mono text-[11px] text-slate-500 uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3">Decision</th>
                    <th className="p-3">Why</th>
                    <th className="p-3">Rejected Alternative</th>
                    <th className="p-3">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { dec: "Form-based metadata, not full YAML authoring", why: "Much of YAML followed a predictable schema.", alt: "Asking engineers to manually recreate known structure.", res: "System handles repetitive configuration while user focuses on decisions." },
                    { dec: "Python stays editable", why: "Node logic genuinely requires engineering control.", alt: "Abstracting all code behind visual builder.", res: "Simplification without removing technical flexibility." },
                    { dec: "Version the node, don't duplicate it", why: "Experimentation is an evolution of same component.", alt: "Every edit becoming another independent node.", res: "Clearer R&D history and reuse." },
                    { dec: "Side panel, not modal", why: "Configuration makes sense when pipeline remains visible.", alt: "Full-screen node editing.", res: "Users retain upstream and downstream context." },
                    { dec: "Validate before Run", why: "Port and schema mismatches knowable before compute spent.", alt: "Run first, discover problem later.", res: "Preventable failures are moved earlier in workflow." },
                    { dec: "Brick-level runtime state", why: "“Pipeline running” doesn't explain what is happening.", alt: "One global execution status.", res: "Users can see progress spatially." },
                    { dec: "Cockpit panel, not runtime page", why: "Leaving canvas destroys context users built.", alt: "Separate execution destination.", res: "Runtime information remains beside graph." },
                    { dec: "Node-level recovery", why: "Late-stage failure shouldn't force full re-run.", alt: "Pipeline-level restart as only recovery option.", res: "Iteration happens closer to actual failure." },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3 font-mono font-bold text-slate-900">{row.dec}</td>
                      <td className="p-3 text-slate-700 font-sans">{row.why}</td>
                      <td className="p-3 text-red-600 font-mono">{row.alt}</td>
                      <td className="p-3 text-emerald-700 font-medium font-sans">{row.res}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Designing Beyond the Happy Path
              </h2>

              <div className="flex items-center gap-1 overflow-x-auto font-mono text-xs">
                {[
                  { id: "all", label: "All (14)" },
                  { id: "runtime", label: "Runtime (5)" },
                  { id: "error", label: "Errors (3)" },
                  { id: "config", label: "Config & A11y (6)" },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveUXStateFilter(f.id as any)}
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                      activeUXStateFilter === f.id
                        ? "bg-slate-900 text-white font-bold"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredUXStates.map((st) => (
                <div key={st.id} className="p-3 rounded-lg border-b border-slate-100 flex items-start gap-3">
                  <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${st.dot}`} />
                  <div>
                    <span className="font-mono text-xs font-bold text-slate-900 block">{st.title}</span>
                    <p className="text-xs text-slate-600 font-sans leading-relaxed">{st.desc}</p>
                  </div>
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
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              The Interface Explains What the System Knows
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-xs text-left font-sans">
                <thead className="bg-slate-50 font-mono text-[11px] text-slate-500 uppercase border-b border-slate-200">
                  <tr>
                    <th className="p-3">Category</th>
                    <th className="p-3 font-bold">Action / Context</th>
                    <th className="p-3">Interface Copy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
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
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="p-3 font-mono font-bold text-slate-800">{m.cat}</td>
                      <td className="p-3 font-mono text-slate-600">{m.action}</td>
                      <td className="p-3 font-mono text-blue-700 bg-blue-50/40 rounded">{m.copy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Visual Density Followed the Task
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "Canvas", desc: "Prioritises topology, state and relationships. Configuration detail stays outside nodes until needed." },
                { title: "Node Configuration", desc: "Structured fields reduce the amount of syntax users parse while preserving the technical model." },
                { title: "Code", desc: "Monospace formatting and editor behaviours remain familiar for code editing." },
                { title: "Runtime Status", desc: "Colour reserved primarily for execution state (Running, Success, Failure, Warning)." },
                { title: "Cockpit", desc: "Intentionally denser because users open it when inspecting technical details. Graph stays visible." },
              ].map((v, i) => (
                <div key={i} className="border-l-2 border-slate-200 pl-4 py-1 space-y-1">
                  <span className="font-mono text-xs font-bold text-slate-900 block">{v.title}</span>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">{v.desc}</p>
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
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              What Changed
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-2 border-t border-slate-100">
              <div className="border-l-2 border-slate-200 pl-3 py-1 space-y-1">
                <div className="text-3xl font-black font-mono text-slate-900">6 / 7</div>
                <div className="text-xs font-bold text-slate-800 font-sans">Identified Failed Node</div>
                <div className="text-[11px] text-slate-500 font-sans">Participants identified failed node without assistance.</div>
              </div>

              <div className="border-l-2 border-slate-200 pl-3 py-1 space-y-1">
                <div className="text-3xl font-black font-mono text-emerald-600">0</div>
                <div className="text-xs font-bold text-slate-800 font-sans">External Log Switches</div>
                <div className="text-[11px] text-slate-500 font-sans">No participant needed to open external logs.</div>
              </div>

              <div className="border-l-2 border-blue-500 pl-3 py-1 space-y-1">
                <div className="text-lg font-black font-mono text-blue-600">Preserved Python</div>
                <div className="text-xs font-bold text-slate-800 font-sans">Preserved Implementation Control</div>
                <div className="text-[11px] text-slate-500 font-sans">Removed repetitive metadata code while preserving Python logic.</div>
              </div>
            </div>

            {/* What I Would Improve Next */}
            <div className="space-y-3 pt-2">
              <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider block border-b border-slate-200 pb-1">
                What I Would Improve Next
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="border-l-2 border-slate-200 pl-4 py-1 space-y-1">
                  <span className="font-mono text-xs font-bold text-slate-900">Version Comparison</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    Better way to compare what changed between versions: config, code, inputs and runtime results.
                  </p>
                </div>
                <div className="border-l-2 border-slate-200 pl-4 py-1 space-y-1">
                  <span className="font-mono text-xs font-bold text-slate-900">Parallel Failure Handling</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">
                    Add a pipeline-level failure summary before asking users to investigate individual nodes in parallel branches.
                  </p>
                </div>
              </div>
            </div>

            {/* What I Learned */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white space-y-4 shadow-lg">
              <span className="font-mono text-xs font-bold text-blue-400 uppercase tracking-wider block">
                WHAT I LEARNED
              </span>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                My first instinct was to think of this as a canvas problem. It wasn't. It was a <strong>continuity problem</strong>.
              </p>
              <p className="text-sm text-slate-300 leading-relaxed font-sans">
                The engineers already had a good mental model of nodes, pipelines and runs. The tooling kept breaking that model into YAML files, Python files, duplicate components, execution systems and logs.
              </p>
              <div className="pt-3 border-t border-white/10 font-mono text-xs text-blue-300 font-bold">
                Structure the repetitive work. Preserve the technical work. Keep context attached to the object the user already understands.
              </div>
            </div>
          </motion.section>
        </main>
      </div>

      {/* ─── LEGACY SCREENSHOT ZOOM MODAL ─── */}
      <AnimatePresence>
        {legacyModalImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          >
            <div className="flex items-center justify-between font-mono text-xs text-white/70 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="bg-red-600 text-white px-2.5 py-1 rounded font-bold">
                  LEGACY TOOLING SCREENSHOT
                </span>
                <span className="text-white font-bold text-sm hidden sm:inline">
                  {legacyModalImage.title}
                </span>
              </div>

              <button
                onClick={() => setLegacyModalImage(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center my-4 relative max-h-[80vh]">
              <img
                src={legacyModalImage.src}
                alt={legacyModalImage.title}
                className="max-h-full max-w-full object-contain rounded-xl shadow-2xl border border-white/10"
              />
            </div>

            <div className="border-t border-white/10 pt-4 text-center font-mono text-xs text-white/80">
              <p className="text-slate-300 font-sans max-w-2xl mx-auto">{legacyModalImage.desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition-all flex items-center gap-2 cursor-pointer"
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
                className="px-5 py-2 rounded-full bg-[#2563EB] hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold transition-all flex items-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Next Screen</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
