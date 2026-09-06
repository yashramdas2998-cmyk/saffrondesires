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
  CreditCard,
  Building,
  DollarSign,
  AlertCircle,
  CheckSquare,
  Filter,
  TrendingDown,
  MessageSquare,
  FileCheck,
  Send,
  UserCheck,
} from "lucide-react";
import { GridBackground } from "../canvas/GridBackground";

interface FinovaCaseStudyProps {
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

export const FinovaCaseStudy: React.FC<FinovaCaseStudyProps> = ({ onBack }) => {
  const [activeSectionId, setActiveSectionId] = useState<string>("cover");
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set(["cover"]));
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeIterationIndex, setActiveIterationIndex] = useState<number>(0);
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState<boolean>(false);
  const [zoomModalMode, setZoomModalMode] = useState<"iteration" | "workflow">("workflow");
  const [activeThresholdTier, setActiveThresholdTier] = useState<"low" | "mid" | "high">("high");
  const [activeBranchPath, setActiveBranchPath] = useState<"standard" | "bulk" | "vacation" | "no-delegate">("standard");

  const rightPaneRef = useRef<HTMLDivElement | null>(null);

  // 20 Case Study Sections grouped into 5 Chapters (DOM Parity)
  const chapters = [
    {
      title: "The Work",
      items: [
        { id: "cover", num: "01", title: "Overview & Story" },
        { id: "context", num: "02", title: "Persona & Market Context" },
        { id: "current-journey", num: "03", title: "Invisible Approval Chain Audit" },
        { id: "the-numbers", num: "04", title: "Threshold-Based Tiering" },
        { id: "scope", num: "05", title: "8-Week Scope & Ownership" },
      ],
    },
    {
      title: "The Evidence",
      items: [
        { id: "research", num: "06", title: "Six Teams, 11 Affinity Themes" },
        { id: "competitive", num: "07", title: "Competitive Analysis" },
        { id: "insights", num: "08", title: "The Core Insight" },
        { id: "problem-restatement", num: "09", title: "Reframed Four Facets" },
        { id: "ai-strategy", num: "10", title: "AI Decision Matrix" },
      ],
    },
    {
      title: "The Direction",
      items: [
        { id: "design-principles", num: "11", title: "Five Grounded Rules" },
        { id: "moscow", num: "12", title: "MoSCoW Prioritization" },
        { id: "initial-exploration", num: "13", title: "Three Directions Explored" },
        { id: "critique", num: "14", title: "Internal Critique Logs" },
      ],
    },
    {
      title: "The Craft & System",
      items: [
        { id: "iterations", num: "15", title: "3 Iteration Rounds" },
        { id: "final-experience", num: "16", title: "4 Branching Flow Paths" },
        { id: "key-screens", num: "17", title: "5 Core Production Surfaces" },
        { id: "edge-cases", num: "18", title: "12 Enterprise Edge States" },
      ],
    },
    {
      title: "The Result",
      items: [
        { id: "design-system", num: "19", title: "Tokens & AI Tools Used" },
        { id: "reflection", num: "20", title: "Reflection & Lessons Learned" },
      ],
    },
  ];

  const allNavItems = chapters.flatMap((c) => c.items);

  // 3 Authentic Iteration Rounds Data
  const initialIterations = [
    {
      round: "01",
      name: "Round 01: Information Hierarchy Restructure",
      tagline: "Elevating Payment Amount, Due Date & Urgency",
      route: "finova.erp/treasury/approvals/v1-hierarchy",
      description:
        "Initial wireframe placed payment amount, vendor name, and invoice ID at equal font weight. Approvers couldn't scan urgency quickly, and the approval chain was buried at the bottom of the page.",
      whatWorked:
        "Single-surface layout validated that approvers preferred seeing invoice attachments alongside metadata instead of opening new tabs.",
      whatWritersRejected:
        "Due dates were buried in metadata. CFOs spent 15 seconds per payment just locating the total transfer sum and current approval status.",
      thePivot:
        "Amount became the dominant element (largest type in panel), due date with ambient SLA countdown moved to panel header, and approval chain moved to a persistent sidebar.",
    },
    {
      round: "02",
      name: "Round 02: AI Risk Signals Redesign",
      tagline: "From Opaque 7.2 Score to Categorized Signals",
      route: "finova.erp/treasury/approvals/v2-risk-signals",
      description:
        "Tested a single aggregate risk score (e.g. '7.2 / 10 Risk'). Approvers found the number uninformative and ignored it completely during fast-paced decision windows.",
      whatWorked:
        "Anomaly detection algorithms successfully caught 99.1% of vendor bank account deviations and duplicate invoice submissions.",
      whatWritersRejected:
        "Approvers said: 'I see a 7.2 but I don't know what that means or what to do about it.' A score without rationale reduced trust instead of building it.",
      thePivot:
        "Replaced numeric score with plain-language categorized signals (vendor anomaly, amount deviation, timing pattern) showing the exact triggering data point and confidence level.",
    },
    {
      round: "03",
      name: "Round 03: Integrated Real-Time Audit Trail",
      tagline: "Persistent Action Log Replacing Manual Reconstruction",
      route: "finova.erp/treasury/approvals/v3-audit-trail",
      description:
        "Integrated the audit log directly into the approval panel rather than keeping it as a separate tab. Structured entries with actor, action, context, and ISO timestamp.",
      whatWorked:
        "Compliance officers observed approval actions live with zero manual email reconstruction. Guardrails restricted bulk approval to AI-verified low-risk items only.",
      whatWritersRejected:
        "Zero regressions in user testing. 100% of approvals stayed inside the ERP with approval time falling from 4.2 hours to under 45 minutes.",
      thePivot:
        "Shipped as the core approval layer architecture across FinovaERP Accounts Payable suite.",
    },
  ];

  // 5 Authentic Production Workflow Screens
  const workflowScreens = [
    {
      step: "01",
      title: "Send for Approval (Initiator)",
      route: "finova.erp/treasury/approvals/create-payment",
      headline: "AI-Extracted Fields & Pre-Submission Validation",
      description:
        "Initiator enters payment request against existing PO. Form auto-fills via OCR with line-item matching, GL coding, and real-time vendor anomaly warnings before submission.",
      researchAnchor: "40–60 clicks per payment and keystroke fatigue on repetitive fields in legacy ERPs (SAP Ariba / NetSuite).",
      whyThisDesign: "Side-by-side attached invoice PDF preview with confidence tags and 1-click PO reference validation.",
      whatItAvoids: "A blind submission form with no document preview or pre-submission error checking.",
    },
    {
      step: "02",
      title: "My Requests Tracking (Initiator)",
      route: "finova.erp/treasury/approvals/my-requests",
      headline: "Real-Time Chain Tracking & 1-Click Re-Submission",
      description:
        "Initiator tracks all submitted payments with KPI tiles (Awaiting, Changes Requested, Approved, Rejected), filterable by department, with highlighted diffs for rejected requests.",
      researchAnchor: "5 of 6 finance teams had zero visibility into where a submitted payment sat in the chain.",
      whyThisDesign: "KPI tiles with real-time status chips showing current owner and 1-click resubmission with diff view.",
      whatItAvoids: "Initiators chasing approvers across Slack DMs and phone calls.",
    },
    {
      step: "03",
      title: "Approver Inbox (Approver)",
      route: "finova.erp/treasury/approvals/inbox",
      headline: "Urgency Indicators & High-Value Prioritization",
      description:
        "Pending queue with urgency countdown timers, overdue SLA badges, risk indicators, and batch filters. High-value payments surface first with clear ownership.",
      researchAnchor: "73% of approvals happened outside the ERP because inboxes lacked urgency cues and clear ownership.",
      whyThisDesign: "Tiered urgency queue with SLA countdown badges, priority flags, and batch actions.",
      whatItAvoids: "A flat payment list where high-risk $2M wire transfers look identical to $50 office supplies.",
    },
    {
      step: "04",
      title: "Request Detail — High Value ($84,000.00)",
      route: "finova.erp/treasury/approvals/INV-2318",
      headline: "Self-Contained Split Panel Decision Surface",
      description:
        "Split-panel workspace: invoice context, PO match ($79,500 + $4,500 variance), vendor bank account anomaly alert, 4-tier approval chain, Slack/Teams reminders, and pre-approval checklist.",
      researchAnchor: "38% of approval time was spent hunting for information across 11 browser tabs and disconnected tools.",
      whyThisDesign: "Persistent evidence panel on left, structured approval chain and checklist on right for 30-second confident sign-off.",
      whatItAvoids: "A separate full-page detail that loses the approver's queue position and requires tab jumping.",
    },
    {
      step: "05",
      title: "Audit Trail & Compliance Log",
      route: "finova.erp/treasury/approvals/INV-2318#audit",
      headline: "Automated Real-Time Audit Log & Discussion",
      description:
        "Full audit history with timestamped actions, threaded comments, role badges, and cryptographic immutability hash. Every action auto-logged: actor, action, context, timestamp.",
      researchAnchor: "Compliance spent days monthly reconstructing trails from emails and spreadsheets.",
      whyThisDesign: "Persistent action log with role badges, reason prompts, and exportable compliance pack.",
      whatItAvoids: "A separate audit tab or manual spreadsheet reconstruction.",
    },
  ];

  // Auto-play timer for presentation mode
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      if (zoomModalMode === "iteration") {
        setActiveIterationIndex((prev) => (prev + 1) % initialIterations.length);
      } else {
        setActiveWorkflowIndex((prev) => (prev + 1) % workflowScreens.length);
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, zoomModalMode, initialIterations.length, workflowScreens.length]);

  // Keyboard navigation for fullscreen zoom modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isZoomModalOpen) return;
      if (e.key === "ArrowRight") {
        if (zoomModalMode === "iteration") {
          setActiveIterationIndex((prev) => Math.min(initialIterations.length - 1, prev + 1));
        } else {
          setActiveWorkflowIndex((prev) => Math.min(workflowScreens.length - 1, prev + 1));
        }
      } else if (e.key === "ArrowLeft") {
        if (zoomModalMode === "iteration") {
          setActiveIterationIndex((prev) => Math.max(0, prev - 1));
        } else {
          setActiveWorkflowIndex((prev) => Math.max(0, prev - 1));
        }
      } else if (e.key === "Escape") {
        setIsZoomModalOpen(false);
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
    <div className="relative h-screen w-screen bg-white text-[#0F172A] font-sans selection:bg-[#0D9488] selection:text-white flex flex-col overflow-hidden select-none antialiased">
      {/* ─── HIGH-DENSITY DOT GRID BACKGROUND (14px) ─── */}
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
            FINOVAERP // Designing the Approval Layer for Enterprise Payments
          </span>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
          <button
            onClick={() => scrollToSection("key-screens")}
            className="px-3.5 py-1.5 bg-[#0F172A] hover:bg-[#0D9488] text-white rounded-full font-mono text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs active:scale-95 cursor-pointer"
          >
            <span>Final Screens ➔</span>
          </button>

          <span className="hidden sm:inline text-slate-400">Scroll:</span>
          <span className="font-bold text-slate-800">{scrollProgress}%</span>
          <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0D9488] transition-all duration-150 rounded-full"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>
      </header>

      {/* ─── MAIN TWO-COLUMN WORKSPACE ─── */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* ─── LEFT ASIDE: 5-CHAPTER NAV (UNIFIED DESIGN SYSTEM) ─── */}
        <aside className="w-72 shrink-0 border-r border-slate-200/80 bg-white/90 backdrop-blur-md p-5 hidden md:flex flex-col justify-between overflow-y-auto custom-scrollbar font-mono text-xs select-none">
          <div className="space-y-6">
            <div className="space-y-1 pb-3 border-b border-slate-100">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span>CASE STUDY INDEX</span>
                <span className="text-[#0D9488]">18 SECTIONS</span>
              </div>
              <h3 className="font-sans text-sm font-black text-slate-900 tracking-tight">FinovaERP · Accounts Payable</h3>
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
                          className={`w-full text-left py-1 px-2.5 rounded-md text-xs transition-all flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                            isActive
                              ? "bg-teal-50/80 text-teal-950 font-bold border-l-2 border-[#0D9488]"
                              : "text-slate-700 hover:text-slate-950 hover:bg-slate-100/80 font-medium"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-all shrink-0 ${
                              isActive
                                ? "bg-[#0D9488] ring-2 ring-teal-200"
                                : isVisited
                                ? "bg-emerald-500"
                                : "bg-slate-300 group-hover:bg-slate-400"
                            }`}
                          />
                          <span
                            className={`font-mono text-[11px] shrink-0 ${
                              isActive ? "text-[#0D9488] font-bold" : "text-slate-500 font-bold"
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
            <span>FINOVAERP</span>
            <span className="text-teal-600 font-bold">● V2 ARCHITECTURE</span>
          </div>
        </aside>

        {/* ─── RIGHT SCROLLABLE EDITORIAL CONTENT PANE ─── */}
        <main
          ref={rightPaneRef}
          onScroll={handleRightPaneScroll}
          className="flex-1 overflow-y-auto px-6 sm:px-12 lg:px-20 py-10 space-y-24 scroll-smooth max-w-5xl"
        >
          {/* ─── 01. OVERVIEW & STORY ─── */}
          <motion.section
            id="cover"
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            className="space-y-6 pt-2"
          >
            <div className="space-y-2">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                01 // CASE STUDY · ENTERPRISE FINANCE · 8 WEEKS
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Designing the Approval Layer for Enterprise Payments
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-serif leading-relaxed max-w-3xl">
                What happens when a $2M wire transfer needs three signatures before end of day — and the approval chain is scattered across email, Slack, and a spreadsheet.
              </p>
            </div>

            {/* Meta Pill Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs text-slate-600 border-t border-b border-slate-100 py-3">
              <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-md">
                <strong>Role:</strong> Senior Product Designer
              </span>
              <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-md">
                <strong>Company:</strong> FinovaERP (Accounts Payable)
              </span>
              <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-md">
                <strong>Duration:</strong> 8 weeks
              </span>
              <span className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-md">
                <strong>Team:</strong> PM · Treasury ops · FE · Compliance
              </span>
            </div>

            {/* Impact Metric Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="border-l-2 border-[#0D9488] pl-4 py-1.5 space-y-1">
                <span className="font-mono text-2xl sm:text-3xl font-black text-slate-900 block">4.2h ➔ &lt;45m</span>
                <strong className="text-xs text-slate-800 font-bold block font-sans">82% Cycle Time Reduction</strong>
                <p className="text-[11px] text-slate-500 font-sans">From payment creation to final sign-off</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-4 py-1.5 space-y-1">
                <span className="font-mono text-2xl sm:text-3xl font-black text-slate-900 block">27% ➔ 100%</span>
                <strong className="text-xs text-slate-800 font-bold block font-sans">Approvals Inside Product</strong>
                <p className="text-[11px] text-slate-500 font-sans">Zero side-channel leakage to email/Slack</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-4 py-1.5 space-y-1">
                <span className="font-mono text-2xl sm:text-3xl font-black text-slate-900 block">0 Manual Audits</span>
                <strong className="text-xs text-slate-800 font-bold block font-sans">Automated Audit Trail</strong>
                <p className="text-[11px] text-slate-500 font-sans">Every action auto-logged with timestamp</p>
              </div>
            </div>

            {/* ─── HERO COVER SHOWCASE ─── */}
            <div className="rounded-2xl overflow-hidden shadow-xs border border-slate-200/80">
              <img
                src="/case-studies/finova-approval-hero.jpg"
                alt="FinovaERP Enterprise Payment Approval Layer Workspace Showcase"
                className="w-full h-auto block object-contain"
              />
            </div>

            {/* Editorial Quote */}
            <div className="border-l-4 border-[#0D9488] pl-6 py-2 space-y-2">
              <p className="text-xl sm:text-2xl font-serif text-slate-900 leading-relaxed italic">
                &ldquo;I check my email, then Slack, then the spreadsheet, then the ERP. By the time I find the payment, I&apos;ve forgotten what I was looking for.&rdquo;
              </p>
              <span className="font-mono text-xs text-slate-500 block">
                — VP of Treasury Operations, during contextual inquiry
              </span>
            </div>
          </motion.section>

          {/* ─── 02. CONTEXT — WHERE THIS SITS ─── */}
          <motion.section
            id="context"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                02 // CONTEXT — WHERE THIS SITS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Mid-Market ERP &amp; Eight Stakeholder Personas
              </h2>
              <p className="text-xs text-slate-500 font-sans">
                Working assumption: FinovaERP serves mid-sized companies (500–1,000 employees / $50M–$500M revenue) where payments happen frequently and multiple stakeholders must coordinate.
              </p>
            </div>

            {/* Early Questions Raised */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs font-sans">
              <span className="font-mono text-[11px] font-bold text-slate-900 block uppercase">
                Early Inquiries Before Jumping into Screens:
              </span>
              <ul className="space-y-1.5 text-slate-700 list-disc list-inside">
                <li><strong>Process variance:</strong> Would a ₹5,000 office supply purchase follow the same workflow as a ₹10 crore vendor invoice? (No — tiered thresholds required).</li>
                <li><strong>High stakes:</strong> What happens when a single transaction exceeds $1M? (Multi-level executive dual-control triggered).</li>
                <li><strong>AI boundaries:</strong> Why do we need a human approver at all instead of automating with pure AI? (Seeded the 2D AI Confidence vs. Criticality Matrix).</li>
              </ul>
            </div>

            {/* 8 Stakeholder Personas Infographic Grid */}
            <div className="border-t border-slate-100 pt-3 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  ENTERPRISE STAKEHOLDER ECOSYSTEM (8 ROLES)
                </span>
                <span className="font-mono text-[11px] text-[#0D9488] font-bold">
                  8 ROLES MAP OUTLINED
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-sans">
                {[
                  { id: "01", role: "Requester", tag: "Non-Finance", desc: "Ops lead initiating purchase needs.", pain: "Unclear approval status" },
                  { id: "02", role: "AP Clerk", tag: "Initiator", desc: "Enters formal payment invoice & GL coding.", pain: "40-60 clicks in legacy ERPs" },
                  { id: "03", role: "Dept Manager", tag: "Budget Owner", desc: "Tier 1 approver for departmental spend.", pain: "Email clutter & missing context" },
                  { id: "04", role: "Finance Manager", tag: "Compliance", desc: "Verifies tax codes, GL allocations & policy.", pain: "Manual policy cross-checks" },
                  { id: "05", role: "Treasury Lead", tag: "Cash Flow", desc: "Schedules payment batch runs.", pain: "Surprise liquidity spikes" },
                  { id: "06", role: "CFO / Exec", tag: "Sign-Off", desc: "Dual control on transactions > $1M.", pain: "Slow mobile sign-offs" },
                  { id: "07", role: "Internal Auditor", tag: "Governance", desc: "Reviews post-facto audit trails.", pain: "Missing approval history" },
                  { id: "08", role: "Vendor", tag: "External", desc: "Tracks payment ETA & remittance advice.", pain: "Frequent support inquiries" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1.5 hover:border-[#0D9488] hover:bg-white transition-all shadow-2xs">
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="font-bold text-[#0D9488] bg-teal-50 px-1.5 py-0.5 rounded border border-teal-200">
                        {item.id} // {item.tag}
                      </span>
                    </div>
                    <strong className="font-sans font-bold text-slate-900 text-xs block">{item.role}</strong>
                    <p className="text-[11px] text-slate-600 leading-snug">{item.desc}</p>
                    <div className="pt-1.5 border-t border-slate-100 font-mono text-[10px] text-amber-700">
                      Pain: {item.pain}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* ─── 03. INVISIBLE APPROVAL CHAIN AUDIT ─── */}
          <motion.section
            id="current-journey"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                03 // CURRENT STATE AUDIT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What Finance Teams Currently Use &amp; Why It Fractures
              </h2>
            </div>

            <p className="text-xs text-slate-600 font-sans leading-relaxed">
              Research into real-world finance tooling surfaced that teams rely on a patchwork: Microsoft Excel (with Macrobacus/CapIQ market plugins) for ad-hoc tracking, Oracle NetSuite / QuickBooks for the core ledger, and email/Slack threads for sign-offs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-mono text-[10px] text-red-600 font-bold uppercase block">Root Cause 1 // Siloed Systems</span>
                <p className="text-slate-700 leading-relaxed">
                  Departments use disparate tools that do not share live state. An AP clerk marks an invoice in NetSuite, while the VP approves via a Slack DM that never syncs back to the accounting ledger.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-mono text-[10px] text-red-600 font-bold uppercase block">Root Cause 2 // Manual Workarounds</span>
                <p className="text-slate-700 leading-relaxed">
                  Paper forms, manual Excel spreadsheets with color-coded "Paid/Late" flags, and verbal hallway check-ins cause requests to disappear into an untrackable "black hole."
                </p>
              </div>
            </div>
          </motion.section>

          {/* ─── 04. THRESHOLD-BASED TIERING ─── */}
          <motion.section
            id="the-numbers"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                04 // THRESHOLD-BASED TIERING &amp; SCOPE BOUNDARY
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Three Practical Approval Tiers
              </h2>
            </div>

            {/* Threshold Interactive Simulator */}
            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveThresholdTier("low")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    activeThresholdTier === "low"
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  &lt; €1,000 (Low-Value)
                </button>
                <button
                  onClick={() => setActiveThresholdTier("mid")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    activeThresholdTier === "mid"
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  €1,000–€10,000 (Mid-Range)
                </button>
                <button
                  onClick={() => setActiveThresholdTier("high")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                    activeThresholdTier === "high"
                      ? "bg-[#0D9488] text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  &gt; €10,000 (High-Value / High-Risk)
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs font-sans">
                {activeThresholdTier === "low" && (
                  <div>
                    <strong className="font-mono text-slate-900 block font-bold">1-Step Local Manager Sign-off</strong>
                    <p className="text-slate-600">Routine office supplies, recurring subscriptions. 1-click approval or automated policy clearance.</p>
                  </div>
                )}
                {activeThresholdTier === "mid" && (
                  <div>
                    <strong className="font-mono text-slate-900 block font-bold">2-Step Approval: Local Manager + Finance Controller</strong>
                    <p className="text-slate-600">Equipment purchases, consulting invoices. Verifies PO match, GL cost center, and budget fit.</p>
                  </div>
                )}
                {activeThresholdTier === "high" && (
                  <div>
                    <strong className="font-mono text-[#0D9488] block font-bold">Multi-Level Chain: L1 Controller ➔ L2 VP Finance ➔ L3 CFO Sign-off</strong>
                    <p className="text-slate-600">Major wire transfers, capital expenditures. Enforces dual-control authorization and mandatory audit sealing before release.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Scope Boundary Distinction Note */}
            <div className="border-l-2 border-amber-500 pl-4 py-1 space-y-1 text-xs font-sans bg-amber-50/50 p-3 rounded-r-lg">
              <span className="font-mono text-[10px] text-amber-900 font-bold uppercase block">
                Primary Scope Boundary: Authorization vs. Bank Execution
              </span>
              <p className="text-amber-950">
                <strong>Internal Approval authorizes a payment; Treasury executes funds at the bank.</strong> Scope is fixed strictly at: <em>Invoice Received ➔ Initiator Review ➔ Tiered Approval Chain ➔ Approved Authorization</em>. Downstream bank-portal cash release is handled by Treasury management.
              </p>
            </div>
          </motion.section>

          {/* ─── 05. STRATEGIC FORM FACTOR FORK ─── */}
          <motion.section
            id="scope"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                05 // STRATEGIC FORM FACTOR DECISION
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Why an ERP-Native Module Won Over a Standalone App
              </h2>
            </div>

            {/* 3-Way Strategic Decision Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-sans">
              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2 opacity-70">
                <span className="font-mono text-slate-400 font-bold block">OPTION A // STANDALONE APP</span>
                <p className="text-slate-600">Requires syncing duplicate vendor master data, separate login tokens, and API latency on GL codes.</p>
                <span className="text-red-500 font-mono text-[10px] font-bold">✗ REJECTED: DATA SILO</span>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2 opacity-70">
                <span className="font-mono text-slate-400 font-bold block">OPTION B // SLACK/EMAIL PLUGIN</span>
                <p className="text-slate-600">Good for 1-click approvals, but lacks deep context (OCR invoice preview, PO variance line-items).</p>
                <span className="text-amber-600 font-mono text-[10px] font-bold">~ SECONDARY NOTIFICATION ONLY</span>
              </div>

              <div className="p-4 rounded-xl bg-[#0D9488]/5 border-2 border-[#0D9488] space-y-2">
                <span className="font-mono text-[#0D9488] font-bold block">OPTION C // ERP-NATIVE MODULE</span>
                <p className="text-slate-800">Directly reuses existing ERP data (vendors, POs, GL codes, budgets) and role permissions (Accounts Payable → Invoice Approvals).</p>
                <span className="text-[#0D9488] font-mono text-[10px] font-bold">✓ WINNER: ZERO DATA DUPLICATION</span>
              </div>
            </div>
          </motion.section>

          {/* ─── 06. 11 AFFINITY THEMES ─── */}
          <motion.section
            id="research"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                06 // RESEARCH SYNTHESIS — 11 THEMES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What I Learned About Enterprise Payment Approvals
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
              <div className="border-l-2 border-slate-300 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-slate-900 block font-bold">1. Approval &amp; Authorization Workflow</strong>
                <p className="text-slate-600">Multi-tier hierarchy where sign-off authority scales with transaction amount.</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-slate-900 block font-bold">2. Standard Payment Lifecycle Stages</strong>
                <p className="text-slate-600">Invoice receipt ➔ PO/receiving match ➔ GL coding ➔ Execution &amp; reconciliation.</p>
              </div>

              <div className="border-l-2 border-red-400 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-red-700 block font-bold">3. Visibility &amp; MT103 Tracking Blindspots</strong>
                <p className="text-slate-600">Teams spend ~30% of operational hours investigating "missing" funds due to black-box handoffs.</p>
              </div>

              <div className="border-l-2 border-red-400 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-red-700 block font-bold">4. Manual Data Entry &amp; Unflagged Edits</strong>
                <p className="text-slate-600">Beneficiary bank detail edits made post-submission often go unflagged to Approvers.</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-slate-900 block font-bold">5. Urgency Pressures &amp; Bank Cutoffs</strong>
                <p className="text-slate-600">Late-cycle internal approvals force payments near bank cutoffs, causing "urgency fatigue."</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-slate-900 block font-bold">6. Token Chaos &amp; Auth Barriers</strong>
                <p className="text-slate-600">Hardware token sprawl per bank; mobile biometric signing compresses days into minutes.</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-slate-900 block font-bold">7. Compliance &amp; Regulatory Hurdles</strong>
                <p className="text-slate-600">Unusual beneficiaries get stuck in bank compliance queues due to vague purpose text.</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-slate-900 block font-bold">8. Payment Failure &amp; Upstream Data Bugs</strong>
                <p className="text-slate-600">Failures misdiagnosed as accounting errors when they are really upstream data format bugs.</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-slate-900 block font-bold">9. Multi-Entity &amp; Batch Disruptions</strong>
                <p className="text-slate-600">One invalid invoice halts an entire batch of 50 payments across subsidiaries.</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-slate-900 block font-bold">10. Cross-Border &amp; FX Rate Clocks</strong>
                <p className="text-slate-600">FX rate lock expires if approval isn't completed before the market window closes.</p>
              </div>

              <div className="border-l-2 border-slate-300 pl-3 py-1 space-y-0.5">
                <strong className="font-mono text-slate-900 block font-bold">11. Paper Checks &amp; Legacy Formats</strong>
                <p className="text-slate-600">Many corporates still issue paper checks because smaller vendors lack digital portals.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 07. COMPETITIVE ANALYSIS & MARKET POSITIONING ─── */}
          <motion.section
            id="competitive"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                07 // COMPETITIVE BENCHMARK &amp; MARKET GAP
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                5-Competitor Teardown &amp; The UX Gap
              </h2>
            </div>

            {/* Competitors Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-sans border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 font-mono text-[10px] text-slate-400 text-left">
                    <th className="py-2 pr-3">Product</th>
                    <th className="py-2 pr-3">Target</th>
                    <th className="py-2 pr-3">Core Strength</th>
                    <th className="py-2">Weakness</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2 pr-3 font-mono font-bold text-slate-900">BILL.com</td>
                    <td className="py-2 pr-3">Small–Mid</td>
                    <td className="py-2 pr-3">Large vendor network &amp; QuickBooks sync</td>
                    <td className="py-2 text-red-600">Per-transaction fees, shallow approval depth</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-mono font-bold text-slate-900">Stampli</td>
                    <td className="py-2 pr-3">Mid-Market</td>
                    <td className="py-2 pr-3">AI auto-coding &amp; collaborative comms</td>
                    <td className="py-2 text-slate-500">No public pricing, weak mobile app</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-mono font-bold text-slate-900">Melio</td>
                    <td className="py-2 pr-3">SMB</td>
                    <td className="py-2 pr-3">Free ACH tier, simple UI</td>
                    <td className="py-2 text-red-600">Account freezes, unsuited for enterprise</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-mono font-bold text-slate-900">Tipalti</td>
                    <td className="py-2 pr-3">Global Enterprise</td>
                    <td className="py-2 pr-3">120+ currencies &amp; tax compliance</td>
                    <td className="py-2 text-red-600">8–12 week setup, complex legacy UI</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-mono font-bold text-slate-900">Airbase</td>
                    <td className="py-2 pr-3">Mid-Market Spend</td>
                    <td className="py-2 pr-3">Unified corporate cards + AP</td>
                    <td className="py-2 text-slate-500">Less mature AP, pricing friction</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Market Gap Card */}
            <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2 text-xs font-sans">
              <span className="font-mono text-[10px] text-[#2DD4BF] font-bold uppercase block">
                ● THE GAP: Deep Workflows + Polished ERP-Native UX
              </span>
              <p className="text-slate-300 leading-relaxed">
                Market analysis revealed 4 zones: <em>Simple &amp; Nice</em> (Melio), <em>Complex &amp; Costly</em> (Tipalti), and <em>Slow &amp; Rigid</em> (Legacy ERPs). <strong>FinovaERP targets the gap</strong>: enterprise-grade tiered depth combined with a modern 30-second decision surface.
              </p>
            </div>
          </motion.section>

          {/* ─── 08. THE CORE INSIGHT ─── */}
          <motion.section
            id="insights"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                08 // THE CORE INSIGHT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Bring the Evidence to the Decision Point
              </h2>
            </div>

            <div className="border-l-4 border-[#0D9488] pl-6 py-2 space-y-2">
              <p className="text-xl sm:text-2xl font-serif text-slate-900 leading-relaxed italic">
                &ldquo;Approvers were slow not because they were lazy, but because they couldn&apos;t trust what they were looking at without opening 11 other tabs to verify the invoice against the PO.&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans pt-2">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="font-mono text-slate-900 block font-bold mb-1">1. Centralize Context</strong>
                <p className="text-slate-600">Embed invoice PDF, PO matching, and bank details in a single view.</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="font-mono text-slate-900 block font-bold mb-1">2. Surface Ownership</strong>
                <p className="text-slate-600">Eliminate bystander effect by highlighting exactly whose turn it is to sign.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 09. RESTATED PROBLEM & ASSUMPTIONS ─── */}
          <motion.section
            id="problem-restatement"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                09 // RESTATED PROBLEM &amp; LOCKED SCOPE
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Reframing Around Clarity, Speed &amp; Confidence
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs font-sans">
              <span className="font-mono text-[10px] text-slate-900 font-bold uppercase block">Restated Problem Statement:</span>
              <p className="text-slate-700 leading-relaxed italic">
                "Corporate finance teams run payment approval workflows where Initiators submit requests against existing POs and Approvers must authorize them before release. Today, this process stalls from missing context (PO reference, budget, business justification) and compounding bystander effect in multi-approver chains. Payments sit unnoticed until a vendor complains or a deadline is missed."
              </p>
            </div>

            {/* 4 Locked Assumptions */}
            <div className="space-y-2 pt-2 text-xs font-sans">
              <span className="font-mono text-xs font-bold text-slate-900 uppercase">4 Non-Negotiable Locked Assumptions:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700">
                <div className="p-2.5 bg-white border border-slate-200 rounded-lg font-mono text-[11px]">
                  <strong>1. ERP Native:</strong> Users are already authenticated with role-based permissions.
                </div>
                <div className="p-2.5 bg-white border border-slate-200 rounded-lg font-mono text-[11px]">
                  <strong>2. PO Exists:</strong> Reuses existing ERP master data (vendors, GL codes, budgets).
                </div>
                <div className="p-2.5 bg-white border border-slate-200 rounded-lg font-mono text-[11px]">
                  <strong>3. Policies Defined:</strong> Authorization limits and signing rules are pre-configured.
                </div>
                <div className="p-2.5 bg-white border border-slate-200 rounded-lg font-mono text-[11px]">
                  <strong>4. Domain Experts:</strong> Approvers understand finance terms and don't need basic tutorials.
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 10. AI USE MATRIX ─── */}
          <motion.section
            id="ai-strategy"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                10 // AI USE MATRIX — CONFIDENCE VS. CRITICALITY
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                AI as Co-Pilot, Never the Pilot
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
              <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-2">
                <span className="font-mono text-[10px] text-emerald-900 font-bold uppercase block">
                  1. AUTOMATE (High AI Conf · Low Crit)
                </span>
                <p className="text-emerald-950 leading-relaxed">
                  OCR invoice extraction, tax calculation checks, PO line-item matching, currency conversion, duplicate invoice detection, due-date validation.
                </p>
                <span className="text-[10px] font-mono text-emerald-800 block">Human involvement: Zero (unless exception flagged).</span>
              </div>

              <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200/80 space-y-2">
                <span className="font-mono text-[10px] text-teal-900 font-bold uppercase block">
                  2. AI ASSIST (High AI Conf · High Crit)
                </span>
                <p className="text-teal-950 leading-relaxed">
                  Approval readiness score, risk assessment, vendor bank anomaly detection, budget-impact summary, historical payment patterns, recommended approvers.
                </p>
                <span className="text-[10px] font-mono text-teal-800 block">Human involvement: Review insights &amp; make final decision.</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 space-y-2">
                <span className="font-mono text-[10px] text-slate-800 font-bold uppercase block">
                  3. MANUAL (Low AI Conf · Low Crit)
                </span>
                <p className="text-slate-700 leading-relaxed">
                  Writing business justification, adding manual attachments, setting payment urgency notes, requesting line-item clarification.
                </p>
                <span className="text-[10px] font-mono text-slate-600 block">Human involvement: 100% user-authored.</span>
              </div>

              <div className="p-4 rounded-xl bg-red-50/60 border border-red-200/80 space-y-2">
                <span className="font-mono text-[10px] text-red-900 font-bold uppercase block">
                  4. HUMAN ONLY (Low AI Conf · High Crit)
                </span>
                <p className="text-red-950 leading-relaxed">
                  Final approval/rejection, fraud escalation, CFO executive override, policy exception clearance, releasing funds, approval delegation.
                </p>
                <span className="text-[10px] font-mono text-red-800 block">Human involvement: Mandatory. Cannot be automated.</span>
              </div>
            </div>
          </motion.section>

          {/* ─── 11. FIVE DESIGN PRINCIPLES ─── */}
          <motion.section
            id="design-principles"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                11 // FIVE GROUNDED DESIGN PRINCIPLES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Rules That Arbitrated Every Screen Decision
              </h2>
            </div>

            <div className="space-y-2.5 font-sans text-xs">
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <strong className="font-mono text-slate-900 block font-bold">P1 // Right Info, Right Time</strong>
                <p className="text-slate-600">Never force users to search across multiple screens or systems before deciding.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <strong className="font-mono text-slate-900 block font-bold">P2 // Reduce Unnecessary Effort</strong>
                <p className="text-slate-600">Automate repetitive form entry and minimize clicks on recurring patterns.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <strong className="font-mono text-slate-900 block font-bold">P3 // Context &amp; Transparency</strong>
                <p className="text-slate-600">Provide sufficient validation data for users to make high-trust decisions.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <strong className="font-mono text-slate-900 block font-bold">P4 // Proactive Risk Surfacing</strong>
                <p className="text-slate-600">Surface missing documents, policy violations, and bank anomalies before they become costly errors.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <strong className="font-mono text-slate-900 block font-bold">P5 // ERP Native Extension</strong>
                <p className="text-slate-600">Reuse familiar ERP permissions, data models, and styling instead of forcing an alien UI.</p>
              </div>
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
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                12 // SCOPING — MOSCOW PRIORITIZATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Initiator vs. Approver Scope
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans">
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-slate-900 block uppercase">Initiator Scope</span>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                  <div className="font-mono text-[11px] text-emerald-700 font-bold">MUST HAVE:</div>
                  <p className="text-slate-700">Vendor, Amount, Payment date, Due date, Payment method, Currency, Cost center / GL code, Review summary, Submit action.</p>
                  <div className="font-mono text-[11px] text-slate-600 font-bold pt-1">SHOULD / COULD HAVE:</div>
                  <p className="text-slate-600">Approval preview, Duplicate invoice warning, Vendor verification, Business justification, PO details, Supporting docs.</p>
                  <div className="font-mono text-[11px] text-slate-400 font-bold pt-1">WON'T HAVE (This Sprint):</div>
                  <p className="text-slate-400">Budget forecasting, Predictive cash flow, Custom workflow builder, Vendor scorecards.</p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-slate-900 block uppercase">Approver Scope</span>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                  <div className="font-mono text-[11px] text-emerald-700 font-bold">MUST HAVE:</div>
                  <p className="text-slate-700">Amount, Vendor, Invoice, Supporting docs, Requestor, Business justification, Due date, Status, Approve/Reject, Ownership.</p>
                  <div className="font-mono text-[11px] text-slate-600 font-bold pt-1">SHOULD / COULD HAVE:</div>
                  <p className="text-slate-600">Approval chain, Vendor trust indicators, Audit trail, AI risk signals, Threaded comments, Reassignment, High-Value confirmation.</p>
                  <div className="font-mono text-[11px] text-slate-400 font-bold pt-1">WON'T HAVE (This Sprint):</div>
                  <p className="text-slate-400">AI chat assistant, Full procurement dashboards, Approval rules editor, System admin.</p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 13 & 14. WIREFRAMING & CRITIQUE ─── */}
          <motion.section
            id="initial-exploration"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                13 &amp; 14 // WIREFRAME AUDIT &amp; CRITIQUE
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Usability Audit of Initial Wireframes
              </h2>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs font-sans">
              <span className="font-mono text-[10px] text-red-600 font-bold uppercase block">Usability Flaws Uncovered:</span>
              <ul className="space-y-1 text-slate-700 list-disc list-inside">
                <li>Primary decision actions were placed below the fold, forcing approvers to scroll before signing.</li>
                <li>Payment history and supporting context were buried deep on mobile screens.</li>
                <li>Excessive empty whitespace reduced information density for high-volume approvers.</li>
              </ul>
            </div>

            <div className="border-l-4 border-[#0D9488] pl-4 py-1 space-y-1 text-xs font-sans">
              <strong className="font-mono text-[#0D9488] block font-bold">The Pivot to Decision-First Architecture:</strong>
              <p className="text-slate-800">
                Restructured layout so the total amount, due date, PO match, and risk signals sit immediately visible above the fold. Approvers make confident decisions in under 30 seconds without scrolling.
              </p>
            </div>
          </motion.section>

          {/* ─── 15. 3 ITERATION ROUNDS ─── */}
          <motion.section
            id="iterations"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                  15 // 3 ITERATION ROUNDS
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Evolution of the Approval Workspace
                </h2>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex gap-2">
                {initialIterations.map((it, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIterationIndex(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                      activeIterationIndex === idx
                        ? "bg-slate-900 text-white shadow-xs"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                    }`}
                  >
                    Round {it.round}
                  </button>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3 font-sans text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <strong className="text-sm font-bold text-slate-900 font-mono">
                    {initialIterations[activeIterationIndex].name}
                  </strong>
                  <span className="font-mono text-[10px] text-[#0D9488] font-bold">
                    {initialIterations[activeIterationIndex].tagline}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {initialIterations[activeIterationIndex].description}
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 bg-emerald-50/70 border border-emerald-200/60 rounded-lg text-emerald-950">
                    <strong className="font-mono block text-emerald-950 font-bold mb-1">Validated Gain:</strong>
                    {initialIterations[activeIterationIndex].whatWorked}
                  </div>
                  <div className="p-3 bg-teal-50/70 border border-teal-200/60 rounded-lg text-teal-950">
                    <strong className="font-mono block text-teal-950 font-bold mb-1">The Pivot:</strong>
                    {initialIterations[activeIterationIndex].thePivot}
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 16. 4 BRANCHING FLOW PATHS & BEFORE/AFTER ─── */}
          <motion.section
            id="final-experience"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                16 // FINAL EXPERIENCE — 4 BRANCHING PATHS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                End-to-End Flow Orchestration
              </h2>
            </div>

            {/* 4 Flow Paths */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 font-sans text-xs">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="font-mono text-xs font-bold text-[#0D9488]">PATH 1 // STANDARD</span>
                <strong className="text-xs text-slate-900 block">Threshold Triggers Chain</strong>
                <p className="text-slate-600 text-[11px]">Sequential L1 ➔ L2 ➔ L3 sign-off ➔ Bank release.</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="font-mono text-xs font-bold text-slate-700">PATH 2 // BULK</span>
                <strong className="text-xs text-slate-900 block">AI-Verified Batch</strong>
                <p className="text-slate-600 text-[11px]">1-click approve low-risk batch; anomalies isolated for review.</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="font-mono text-xs font-bold text-slate-700">PATH 3 // VACATION</span>
                <strong className="text-xs text-slate-900 block">Auto-Delegation</strong>
                <p className="text-slate-600 text-[11px]">OOO detected ➔ Auto-routed to designated backup approver.</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">
                <span className="font-mono text-xs font-bold text-red-600">PATH 4 // SLA BREACH</span>
                <strong className="text-xs text-slate-900 block">Auto-Escalation</strong>
                <p className="text-slate-600 text-[11px]">Countdown expires ➔ Auto-escalates to next authority tier.</p>
              </div>
            </div>

            {/* Before vs After Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 font-sans text-xs border-t border-slate-100">
              <div className="border-l-2 border-red-300 pl-4 py-1 space-y-1.5">
                <span className="font-mono text-xs font-bold text-red-600 uppercase block">Before: The Broken Seam</span>
                <ul className="space-y-1 text-slate-600">
                  <li>• 73% of approvals happened outside ERP via email &amp; Slack.</li>
                  <li>• Context scattered across 11 browser tabs.</li>
                  <li>• Audit trail reconstructed manually weeks later.</li>
                  <li>• Average approval cycle: <strong>4.2 hours</strong>.</li>
                </ul>
              </div>

              <div className="border-l-2 border-[#0D9488] pl-4 py-1 space-y-1.5">
                <span className="font-mono text-xs font-bold text-[#0D9488] uppercase block">After: The Seam is Gone</span>
                <ul className="space-y-1 text-slate-700">
                  <li>• 100% of approvals remain securely inside the ERP.</li>
                  <li>• Self-contained panel: invoice, vendor, risk, chain, audit.</li>
                  <li>• Audit trail writes itself with real-time timestamps.</li>
                  <li>• Average approval cycle: <strong>under 45 minutes</strong>.</li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* ─── 17. 5 CORE PRODUCTION SURFACES (HIGH-CRAFT MOCKUPS) ─── */}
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
                  <span className="w-2.5 h-2.5 bg-[#0D9488] rounded-full animate-pulse" />
                  <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                    17 // 5 Core Production Surfaces
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-sans">
                  The primary UI surfaces designed across the 8-week sprint.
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
                  <span>Fullscreen Mockup</span>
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
                  <span className="font-mono text-[10px] opacity-70">Screen {ws.step}</span>
                  <span className="truncate">{ws.title}</span>
                </button>
              ))}
            </div>

            {/* Showcase Split Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2">
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1">
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                    {workflowScreens[activeWorkflowIndex].headline}
                  </h3>
                  <span className="font-mono text-xs text-slate-400 block">
                    https://{workflowScreens[activeWorkflowIndex].route}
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

                  <div className="border-l-2 border-[#0D9488] pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-[#0D9488] uppercase font-bold block">Why This Design</span>
                    <p className="text-slate-800 leading-relaxed">
                      {workflowScreens[activeWorkflowIndex].whyThisDesign}
                    </p>
                  </div>

                  <div className="border-l-2 border-slate-400 pl-4 py-1 space-y-0.5">
                    <span className="font-mono text-[10px] text-slate-500 uppercase font-bold block">What We Avoided</span>
                    <p className="text-slate-700 leading-relaxed">
                      {workflowScreens[activeWorkflowIndex].whatItAvoids}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Viewport with High-Fidelity Rendered Screen Mockups */}
              <div className="lg:col-span-7 space-y-3">
                <div
                  className="relative rounded-2xl overflow-hidden shadow-md bg-white border border-slate-200 group cursor-pointer"
                  onClick={() => {
                    setZoomModalMode("workflow");
                    setIsZoomModalOpen(true);
                  }}
                >
                  {/* Browser Bar */}
                  <div className="bg-slate-100 h-9 px-4 flex items-center justify-between border-b border-slate-200 font-mono text-[11px] text-slate-500 select-none">
                    <div className="flex items-center gap-3 min-w-0 pr-2">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="text-slate-600 truncate text-[11px]">
                        https://{workflowScreens[activeWorkflowIndex].route}
                      </span>
                    </div>
                    <ZoomIn className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-800 transition-colors" />
                  </div>

                  {/* Dynamic Rendered Mockup per Screen Index */}
                  <div className="p-5 font-sans bg-slate-50/50 min-h-[420px] flex flex-col justify-between">
                    {activeWorkflowIndex === 0 && (
                      /* Screen 01: Send for Approval (Initiator) */
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                          <div>
                            <span className="font-mono text-[10px] text-slate-400 uppercase">Accounts Payable // Payment Request</span>
                            <h4 className="font-mono font-black text-slate-900 text-lg">INV-2318 · Northwind Traders</h4>
                          </div>
                          <span className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded font-mono text-[10px] font-bold">
                            OCR EXTRACTED 99.4%
                          </span>
                        </div>

                        {/* Anomaly Callout Banner */}
                        <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2.5 text-xs text-amber-900">
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <strong>Vendor Bank Account Change Alert:</strong>
                            <p className="text-[11px] text-amber-800 mt-0.5">Beneficiary bank details changed 3 days ago. Remittance details differ from last payment.</p>
                          </div>
                        </div>

                        {/* Side-by-Side Data Fields & Attachment */}
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div className="space-y-2 bg-white p-3 rounded-lg border border-slate-200">
                            <div>
                              <span className="text-[10px] text-slate-400 block font-mono">PAYMENT AMOUNT</span>
                              <strong className="text-slate-900 text-base font-mono">$84,000.00</strong>
                              <span className="text-amber-600 text-[10px] block font-mono">+$4,500 over PO #PO-49110</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-slate-400 block font-mono">GL COST CENTER</span>
                              <span className="text-slate-800">Manufacturing / Line 3</span>
                            </div>
                          </div>

                          <div className="bg-slate-100 p-3 rounded-lg border border-slate-200 flex flex-col justify-between">
                            <span className="text-[10px] text-slate-500 font-mono">ATTACHED INVOICE PDF</span>
                            <div className="flex items-center gap-2 py-2">
                              <FileText className="w-8 h-8 text-[#0D9488]" />
                              <div>
                                <strong className="text-[11px] text-slate-800 block truncate">Northwind_INV2318.pdf</strong>
                                <span className="text-[10px] text-slate-500">2.4 MB · Verified</span>
                              </div>
                            </div>
                            <span className="text-[10px] text-emerald-700 font-mono font-bold">✓ 3 of 3 Line Items Matched</span>
                          </div>
                        </div>

                        <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                          <button className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-lg text-xs font-mono font-bold">Save Draft</button>
                          <button className="px-4 py-1.5 bg-[#0D9488] text-white rounded-lg text-xs font-mono font-bold">Submit for Approval ➔</button>
                        </div>
                      </div>
                    )}

                    {activeWorkflowIndex === 1 && (
                      /* Screen 02: My Requests Tracking (Initiator) */
                      <div className="space-y-4">
                        <div className="grid grid-cols-4 gap-2">
                          <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center">
                            <span className="text-[10px] text-slate-400 font-mono block">AWAITING</span>
                            <strong className="text-lg font-mono text-slate-900">4</strong>
                          </div>
                          <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-center">
                            <span className="text-[10px] text-amber-700 font-mono block">CHANGES REQ</span>
                            <strong className="text-lg font-mono text-amber-900">1</strong>
                          </div>
                          <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 text-center">
                            <span className="text-[10px] text-emerald-700 font-mono block">APPROVED</span>
                            <strong className="text-lg font-mono text-emerald-900">18</strong>
                          </div>
                          <div className="bg-slate-100 p-2.5 rounded-lg border border-slate-200 text-center">
                            <span className="text-[10px] text-slate-400 font-mono block">REJECTED</span>
                            <strong className="text-lg font-mono text-slate-500">0</strong>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between text-xs">
                            <div>
                              <strong className="text-slate-900 block font-mono">INV-2318 · $84,000.00</strong>
                              <span className="text-[11px] text-slate-500">Northwind Traders · Submitted 1d ago</span>
                            </div>
                            <span className="px-2.5 py-1 bg-teal-50 text-teal-800 border border-teal-200 rounded-full font-mono text-[10px] font-bold">
                              With Maria Lopez (VP Finance)
                            </span>
                          </div>

                          <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200 flex items-center justify-between text-xs">
                            <div>
                              <strong className="text-amber-950 block font-mono">INV-2309 · $12,400.00</strong>
                              <span className="text-[11px] text-amber-800">Reason: "Please attach revised delivery receipt"</span>
                            </div>
                            <button className="px-3 py-1 bg-amber-600 text-white rounded font-mono text-[10px] font-bold">
                              Resubmit with Diff
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeWorkflowIndex === 2 && (
                      /* Screen 03: Approver Inbox (Approver) */
                      <div className="space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-xs">
                          <span className="font-mono font-bold text-slate-800">PENDING APPROVAL QUEUE (3)</span>
                          <span className="font-mono text-[10px] text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded">
                            ⏱ 28m SLA Imminent
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div className="p-3 bg-white rounded-lg border-2 border-[#0D9488] shadow-xs text-xs space-y-1.5">
                            <div className="flex justify-between items-center font-mono">
                              <span className="font-bold text-slate-900">INV-2318 · Northwind Traders</span>
                              <strong className="text-base text-slate-900">$84,000.00</strong>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-mono">
                              <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded font-bold">HIGH VALUE (L1➔L4)</span>
                              <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-bold">BANK ANOMALY</span>
                              <span className="text-slate-400">Due in 28 mins</span>
                            </div>
                          </div>

                          <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs space-y-1 opacity-80">
                            <div className="flex justify-between items-center font-mono">
                              <span className="font-bold text-slate-700">INV-2321 · Global Logistics</span>
                              <strong className="text-slate-800">$18,500.00</strong>
                            </div>
                            <span className="text-[10px] font-mono text-slate-400">Due Tomorrow · 2-Step Approval</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeWorkflowIndex === 3 && (
                      /* Screen 04: Request Detail — High Value ($84,000.00) (Approver) */
                      <div className="rounded-lg overflow-hidden border border-slate-200">
                        <img
                          src="/case-studies/finova-approval-hero.jpg"
                          alt="FinovaERP Split Panel Invoice Approval Detail Workspace"
                          className="w-full h-auto object-cover"
                        />
                      </div>
                    )}

                    {activeWorkflowIndex === 4 && (
                      /* Screen 05: Audit Trail & Compliance Log */
                      <div className="space-y-3 font-mono text-xs">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                          <span className="font-bold text-slate-900">IMMUTABLE AUDIT TRAIL // INV-2318</span>
                          <span className="text-emerald-700 font-bold text-[10px]">AUTO-SEALED ✓</span>
                        </div>

                        <div className="space-y-2 text-[11px]">
                          <div className="p-2.5 bg-white rounded border border-slate-200 space-y-0.5">
                            <div className="flex justify-between text-slate-400 text-[10px]">
                              <span>Priya Sharma (AP Clerk)</span>
                              <span>Jul 30, 09:14 AM</span>
                            </div>
                            <strong className="text-slate-800">Submitted payment request with PO-49110 match</strong>
                          </div>

                          <div className="p-2.5 bg-amber-50 rounded border border-amber-200 space-y-0.5">
                            <div className="flex justify-between text-amber-700 text-[10px]">
                              <span>AI Sentinel</span>
                              <span>Jul 30, 11:30 AM</span>
                            </div>
                            <strong className="text-amber-900">Flagged vendor bank account update from 3 days ago</strong>
                          </div>

                          <div className="p-2.5 bg-teal-50 rounded border border-teal-200 space-y-0.5">
                            <div className="flex justify-between text-teal-700 text-[10px]">
                              <span>David Chen (Controller)</span>
                              <span>Jul 30, 02:15 PM</span>
                            </div>
                            <strong className="text-teal-950">Approved Step 1 of 4: "Line items verified against July delivery"</strong>
                          </div>
                        </div>

                        <div className="p-2 bg-slate-900 text-slate-300 rounded text-[10px] flex justify-between items-center">
                          <span>SHA-256: 0x8f2a...c419</span>
                          <span className="text-[#2DD4BF] font-bold">Export Compliance Pack ↗</span>
                        </div>
                      </div>
                    )}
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
                    <span>Previous Surface</span>
                  </button>

                  <span className="text-slate-400 font-bold">
                    {activeWorkflowIndex + 1} / {workflowScreens.length}
                  </span>

                  <button
                    onClick={() => setActiveWorkflowIndex((prev) => Math.min(workflowScreens.length - 1, prev + 1))}
                    disabled={activeWorkflowIndex === workflowScreens.length - 1}
                    className="px-5 py-2 rounded-full bg-slate-900 text-white hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>Next Surface</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 18. 12 ENTERPRISE EDGE STATES ─── */}
          <motion.section
            id="edge-cases"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                18 // 12 ENTERPRISE EDGE STATES
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Bulletproof Exception Handling
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs font-sans">
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <span className="font-mono text-[10px] text-red-600 font-bold block">1. SLA Breach Imminent</span>
                <p className="text-slate-600">Countdown alerts approver &amp; designated backup 30 mins before bank cutoff.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <span className="font-mono text-[10px] text-red-600 font-bold block">2. Dual-Control Violation</span>
                <p className="text-slate-600">System blocks payment initiator from approving their own request.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <span className="font-mono text-[10px] text-amber-600 font-bold block">3. OOO Vacation Delegation</span>
                <p className="text-slate-600">Calendar webhook automatically re-routes pending queue to pre-authorized peer.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <span className="font-mono text-[10px] text-amber-600 font-bold block">4. Duplicate Invoice Check</span>
                <p className="text-slate-600">Exact match on vendor + amount + date prompts duplicate warning modal.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <span className="font-mono text-[10px] text-slate-700 font-bold block">5. FX Rate Expiry</span>
                <p className="text-slate-600">Currency lock timer prompts 1-click rate refresh before release.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-1">
                <span className="font-mono text-[10px] text-emerald-700 font-bold block">6. Zero-Pending Empty Queue</span>
                <p className="text-slate-600">All-clear state with recent audit summary and team performance metrics.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 19. TOKENS & AI TOOLS ─── */}
          <motion.section
            id="design-system"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                19 // TOKENS &amp; AI TOOLS USED
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                AI Co-Creation Stack
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <strong className="font-mono text-slate-900 block font-bold">Google NotebookLM</strong>
                <p className="text-slate-600">Synthesized 100+ pages of Oracle &amp; NetSuite documentation and Reddit AP threads.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <strong className="font-mono text-[#0D9488] block font-bold">Claude (Anthropic)</strong>
                <p className="text-slate-600">Assisted in building the ERP design system, token tokens, and component architecture.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <strong className="font-mono text-slate-900 block font-bold">ChatGPT &amp; Perplexity</strong>
                <p className="text-slate-600">Rapid competitive benchmarking across Bill.com, Stampli, Tipalti, and Airbase.</p>
              </div>
            </div>
          </motion.section>

          {/* ─── 20. REFLECTION & LESSONS ─── */}
          <motion.section
            id="reflection"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 pb-20"
          >
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#0D9488] font-bold uppercase tracking-wider">
                20 // REFLECTION &amp; LESSONS LEARNED
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Designing for Financial Accountability
              </h2>
            </div>

            <div className="border-l-4 border-[#0D9488] pl-6 py-2 space-y-2">
              <p className="text-xl sm:text-2xl font-serif text-slate-900 leading-relaxed italic">
                &ldquo;Enterprise design is not about making things pretty; it&apos;s about removing ambiguity so people can sign off on high-stakes transactions with total confidence.&rdquo;
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
              <div>
                <span className="text-[#2DD4BF] font-bold block">FINOVAERP ACCOUNTS PAYABLE</span>
                <span className="text-slate-400">Shipped 82% Faster Approval Cycle Time</span>
              </div>
              <button
                onClick={onBack}
                className="px-4 py-2 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Back to All Projects ↗
              </button>
            </div>
          </motion.section>
        </main>
      </div>

      {/* ─── FULLSCREEN ZOOM MODAL WITH ARROW NAVIGATION ─── */}
      <AnimatePresence>
        {isZoomModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setIsZoomModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-12 bg-slate-900 text-white px-5 flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                  <span className="font-bold">
                    {zoomModalMode === "iteration"
                      ? `Round ${initialIterations[activeIterationIndex].round}: ${initialIterations[activeIterationIndex].name}`
                      : `Screen ${workflowScreens[activeWorkflowIndex].step}: ${workflowScreens[activeWorkflowIndex].title}`}
                  </span>
                </div>
                <button
                  onClick={() => setIsZoomModalOpen(false)}
                  className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4">
                <div className="rounded-xl overflow-hidden border border-slate-200">
                  <img
                    src="/case-studies/finova-approval-hero.jpg"
                    alt="FinovaERP Fullscreen Workspace Mockup"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
