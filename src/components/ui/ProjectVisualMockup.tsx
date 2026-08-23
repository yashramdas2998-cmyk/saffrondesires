import React, { useState } from "react";
import { 
  CheckCircle2, 
  Activity, 
  Cpu, 
  Workflow,
  Key,
  Database,
  TrendingUp
} from "lucide-react";
import { VisualType } from "../../types/portfolio";

interface ProjectVisualMockupProps {
  type: VisualType;
  isHovered?: boolean;
}

export const ProjectVisualMockup: React.FC<ProjectVisualMockupProps> = ({ type }) => {
  const [activeMobiusNode, setActiveMobiusNode] = useState<string>("llm-copilot");
  const [runrunStep, setRunrunStep] = useState<number>(2);
  const [selectedTicker, setSelectedTicker] = useState<string>("NVDA");

  // 0. PaisaPop Loan Journey Redesign (Fintech / Consumer Lending)
  if (type === "paisapop" || type === "fintech") {
    return (
      <div className="w-full h-full min-h-[360px] bg-[#0A101D] rounded-lg overflow-hidden relative group flex items-center justify-center">
        <img
          src="/case-studies/paisapop-hero-hand.jpg"
          alt="PaisaPop Loan Journey Redesign 3D Hand iPhone Showcase"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white/90 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-xs">
          <div className="flex items-center gap-2">
            <img src="/case-studies/paisapop-logo-light.png" alt="PaisaPop" className="h-4 w-auto object-contain" />
            <span className="font-bold text-emerald-400">// CONSUMER LENDING</span>
          </div>
          <span className="text-emerald-300 font-bold">70% ➔ &lt;30% DROP-OFF · 9➔5 SCREENS ↗</span>
        </div>
      </div>
    );
  }

  // Unified Canvas ML Pipeline Case Study Thumbnail
  if (type === "canvas") {
    return (
      <div className="w-full h-full min-h-[360px] bg-[#0A0D14] rounded-lg overflow-hidden relative group">
        <img
          src="/images/case-study/unified-canvas/hero_thumbnail.jpg"
          alt="Unified Canvas ML Pipeline Thumbnail"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white/90 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
          <span className="font-bold text-blue-400">UNIFIED CANVAS // ML PIPELINE</span>
          <span className="text-emerald-400">0 ALT-TABS · 18m ➔ 2m DIAGNOSIS ↗</span>
        </div>
      </div>
    );
  }

  // Lucio Legal AI Case Study Cover Thumbnail
  if (type === "lucio" || type === "devops") {
    return (
      <div className="w-full h-full min-h-[360px] bg-[#0C102A] rounded-lg overflow-hidden relative group flex items-center justify-center p-2 sm:p-4">
        <img
          src="/case-studies/lucio/lucio-hero-laptop.png"
          alt="Lucio AI Assistant 3D Laptop Cover Showcase"
          className="w-full h-auto max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white/90 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-xs">
          <span className="font-bold text-[#597CEC]">LUCIO AI // LEGAL DOCUMENT ANALYSIS</span>
          <span className="text-[#34B768] font-bold">-60% AUDIT DURATION · CITATION PINS ↗</span>
        </div>
      </div>
    );
  }

  // Ved Enterprise CMS + DITA Builder + PaaS Thumbnail
  if (type === "dita" || type === "ved") {
    return (
      <div className="w-full h-full min-h-[360px] bg-[#FAF8F5] text-[#0F172A] border border-slate-200 rounded-lg p-5 flex flex-col justify-between select-none overflow-hidden relative font-sans">
        <div className="absolute inset-0 canvas-grid-pattern opacity-25 pointer-events-none" />

        {/* Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between pb-3 border-b border-slate-200 font-mono text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#EA580C] animate-pulse" />
            <span className="font-bold text-slate-900">
              VED // ENTERPRISE CMS · DITA BUILDER · PAAS
            </span>
          </div>
          <span className="px-2.5 py-0.5 bg-[#EA580C]/10 text-[#EA580C] border border-[#EA580C]/30 rounded-full font-bold text-[10px]">
            3-IN-1 CANVAS · 0 XML TO TOUCH
          </span>
        </div>

        {/* 3-Pillar Interactive Visual Showcase */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-2.5 my-auto py-2">
          {/* Card 1: DITA Canvas */}
          <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1.5 font-mono text-[11px]">
            <div className="flex justify-between text-slate-400">
              <span>AUTHORING</span>
              <span className="text-emerald-600 font-bold">Valid DTD ✓</span>
            </div>
            <strong className="font-sans text-xs text-slate-900 block truncate">Topic: OAuth 2.0 Task</strong>
            <div className="p-1.5 bg-orange-50 rounded border border-orange-200/60 text-[10px] text-orange-950">
              Conref: <span className="font-bold text-[#EA580C]">auth_token_spec</span>
            </div>
          </div>

          {/* Card 2: Ask Aeon */}
          <div className="bg-white p-3 rounded-lg border border-[#2563EB]/40 shadow-2xs space-y-1.5 font-mono text-[11px]">
            <div className="flex justify-between text-[#2563EB] font-bold">
              <span>ASK AEON</span>
              <span className="text-amber-700 font-bold">★ 4.5/5.0</span>
            </div>
            <strong className="font-sans text-xs text-slate-900 block truncate">Governed Prompt PaaS</strong>
            <div className="p-1.5 bg-blue-50 rounded border border-blue-200/60 text-[10px] text-blue-950 flex justify-between">
              <span>Chips: <strong className="text-[#2563EB]">admin, v2.4</strong></span>
              <span className="text-emerald-700">Entity Linked</span>
            </div>
          </div>

          {/* Card 3: Media & Marketplace */}
          <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1.5 font-mono text-[11px]">
            <div className="flex justify-between text-slate-400">
              <span>MARKETPLACE</span>
              <span className="text-purple-700 font-bold">7 Formats</span>
            </div>
            <strong className="font-sans text-xs text-slate-900 block truncate">Holacracy Assets</strong>
            <div className="p-1.5 bg-purple-50 rounded border border-purple-200/60 text-[10px] text-purple-950 flex justify-between">
              <span>DRM Watermark</span>
              <span className="text-emerald-700 font-bold">AES-256</span>
            </div>
          </div>
        </div>

        {/* Bottom Impact Telemetry */}
        <div className="relative z-10 flex items-center justify-between bg-white/90 p-2.5 rounded border border-slate-200 text-[11px] font-mono shadow-2xs">
          <div className="flex items-center gap-2 text-slate-600">
            <span className="text-[#EA580C] font-bold">● V2 SHIPPED 2026:</span>
            <span>AUTHORING · AI · MONETIZATION ON SINGLE CANVAS</span>
          </div>
          <span className="text-[#EA580C] font-bold">DITA CASE STUDY ↗</span>
        </div>
      </div>
    );
  }

  // FinovaERP Enterprise Payment Approval Layer Thumbnail
  if (type === "finova") {
    return (
      <div className="w-full h-full min-h-[360px] bg-slate-900 rounded-lg overflow-hidden relative group flex items-center justify-center p-2 sm:p-4">
        <img
          src="/case-studies/finova-approval-hero.jpg"
          alt="FinovaERP Enterprise Payment Approval Layer Showcase"
          className="w-full h-auto max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white/90 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-xs">
          <span className="font-bold text-[#2DD4BF]">FINOVAERP // TREASURY APPROVALS</span>
          <span className="text-emerald-400 font-bold">4.2H ➔ &lt;45M · 0 MANUAL AUDITS ↗</span>
        </div>
      </div>
    );
  }

  // 1. Mobius Unified Canvas Mockup (BPMN + ML + LLM + Smart Contracts)
  if (type === "mobius") {
    return (
      <div className="w-full h-full min-h-[360px] bg-[#121316] text-[#FAF8F5] border border-white/10 rounded-lg p-5 flex flex-col justify-between select-none overflow-hidden relative font-sans">
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(37,71,250,0.35) 1px, transparent 1px)",
            backgroundSize: "24px 24px"
          }}
        />

        <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2 font-mono text-xs">
            <div className="w-2.5 h-2.5 rounded-full bg-[#2547FA] animate-pulse" />
            <span className="font-bold tracking-wider text-white">
              MOBIUS // UNIFIED LOW-CODE CANVAS (INR 100Cr+ DEALS)
            </span>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-mono text-white/70">
            <span className="px-2 py-0.5 bg-[#2547FA]/20 text-[#93C5FD] border border-[#2547FA]/40 rounded">
              CLAUDE AI + FIGMA MCP (4h PROTOTYPE)
            </span>
          </div>
        </div>

        {/* Unified 4-Domain Nodes */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-2.5 my-auto py-2 items-center">
          {/* Node 1: BPMN Workflow */}
          <div 
            onClick={() => setActiveMobiusNode("bpmn")}
            className={"p-3 rounded border transition-all cursor-pointer " + (activeMobiusNode === "bpmn" ? "bg-white/10 border-[#2547FA] shadow-lg ring-1 ring-[#2547FA]" : "bg-white/5 border-white/10 hover:border-white/25")}
          >
            <div className="flex items-center justify-between mb-1.5 font-mono text-[9px]">
              <span className="text-[#93C5FD] font-bold flex items-center gap-1">
                <Workflow size={11} /> BPMN LOGIC
              </span>
              <span className="text-white/40">TRIGGER</span>
            </div>
            <div className="text-xs font-bold text-white mb-1">Process Ingestion</div>
            <div className="text-[9px] font-mono text-white/60 bg-black/40 p-1 rounded">
              event: &quot;enterprise_claim&quot;
            </div>
          </div>

          {/* Node 2: ML Pipeline Transform */}
          <div 
            onClick={() => setActiveMobiusNode("ml")}
            className={"p-3 rounded border transition-all cursor-pointer " + (activeMobiusNode === "ml" ? "bg-white/10 border-[#2547FA] shadow-lg ring-1 ring-[#2547FA]" : "bg-white/5 border-white/10 hover:border-white/25")}
          >
            <div className="flex items-center justify-between mb-1.5 font-mono text-[9px]">
              <span className="text-amber-400 font-bold flex items-center gap-1">
                <Database size={11} /> ML PIPELINE
              </span>
              <span className="text-white/40">PYTRANSFORM</span>
            </div>
            <div className="text-xs font-bold text-white mb-1">Feature Vectorize</div>
            <div className="text-[9px] font-mono text-white/60 bg-black/40 p-1 rounded">
              dim: 1536 • latency: 12ms
            </div>
          </div>

          {/* Node 3: LLM Copilot Orchestrator (Center) */}
          <div 
            onClick={() => setActiveMobiusNode("llm-copilot")}
            className={"p-3 rounded border transition-all cursor-pointer relative " + (activeMobiusNode === "llm-copilot" ? "bg-[#2547FA]/20 border-[#2547FA] shadow-canvas-lift ring-1 ring-[#2547FA]" : "bg-white/5 border-white/10 hover:border-white/25")}
          >
            <div className="flex items-center justify-between mb-1.5 font-mono text-[9px]">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Cpu size={11} /> LLM COPILOT
              </span>
              <span className="text-white/40">CLAUDE 3.5</span>
            </div>
            <div className="text-xs font-bold text-white mb-1">Agentic Resolver</div>
            <div className="text-[9px] font-mono text-emerald-300 bg-black/40 p-1 rounded">
              Confidence: 99.2% (Validated)
            </div>
          </div>

          {/* Node 4: Smart Contract Deployment */}
          <div 
            onClick={() => setActiveMobiusNode("smart-contract")}
            className={"p-3 rounded border transition-all cursor-pointer " + (activeMobiusNode === "smart-contract" ? "bg-white/10 border-[#2547FA] shadow-lg ring-1 ring-[#2547FA]" : "bg-white/5 border-white/10 hover:border-white/25")}
          >
            <div className="flex items-center justify-between mb-1.5 font-mono text-[9px]">
              <span className="text-purple-400 font-bold flex items-center gap-1">
                <Key size={11} /> ZERO-CODE SC
              </span>
              <span className="text-white/40">AUTO-DEPLOY</span>
            </div>
            <div className="text-xs font-bold text-white mb-1">Contract Execution</div>
            <div className="text-[9px] font-mono text-purple-300 bg-black/40 p-1 rounded">
              Tx: 0x8F92... (Verified)
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between bg-white/5 p-2.5 rounded border border-white/10 text-[11px] font-mono">
          <div className="flex items-center gap-3 text-white/70">
            <span className="text-[#2547FA] font-bold">● NODE: {activeMobiusNode.toUpperCase()}</span>
            <span className="text-white/40">|</span>
            <span>6 CLIENTS ADOPTED IN 3 MONTHS</span>
          </div>
          <span className="text-emerald-400 font-bold">INR 100Cr+ DEAL VALUE ↗</span>
        </div>
      </div>
    );
  }

  // 2. RunRun DevSecOps Admin Mockup (60% Setup Reduction)
  if (type === "runrun") {
    return (
      <div className="w-full h-full min-h-[360px] bg-[#0F172A] text-[#FAF8F5] border border-white/10 rounded-lg p-5 flex flex-col justify-between select-none overflow-hidden relative font-sans">
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(to right, rgba(255,87,34,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,87,34,0.2) 1px, transparent 1px)",
            backgroundSize: "32px 32px"
          }}
        />

        <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5722] animate-pulse" />
            <span className="font-bold text-white tracking-wider">
              RUNRUN // DEVSECOPS NO-CODE ADMIN (60% SETUP TIME SAVED)
            </span>
          </div>
          <span className="px-2 py-0.5 bg-[#FF5722]/20 text-[#FF8A65] border border-[#FF5722]/40 rounded text-[10px]">
            12 STEPS → 3 GUIDED STAGES
          </span>
        </div>

        {/* 3 Guided Stages */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3 my-auto py-2">
          <div 
            onClick={() => setRunrunStep(1)}
            className={"p-3.5 rounded border transition-all cursor-pointer " + (runrunStep === 1 ? "bg-white/10 border-[#FF5722] ring-1 ring-[#FF5722]" : "bg-white/5 border-white/10")}
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-white/50 mb-1">
              <span>STAGE 01</span>
              <CheckCircle2 size={12} className="text-emerald-400" />
            </div>
            <div className="text-xs font-bold text-white mb-1">Cloud Credentials</div>
            <div className="text-[10px] font-mono text-emerald-400">AWS / GCP Validated ✓</div>
          </div>

          <div 
            onClick={() => setRunrunStep(2)}
            className={"p-3.5 rounded border transition-all cursor-pointer " + (runrunStep === 2 ? "bg-[#FF5722]/20 border-[#FF5722] shadow-canvas-lift ring-1 ring-[#FF5722]" : "bg-white/5 border-white/10")}
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-[#FF8A65] font-bold mb-1">
              <span>STAGE 02 (ACTIVE)</span>
              <Activity size={12} className="text-[#FF5722] animate-spin" />
            </div>
            <div className="text-xs font-bold text-white mb-1">Security Policies &amp; RBAC</div>
            <div className="text-[10px] font-mono text-white/70">12 Rules Auto-Mapped</div>
          </div>

          <div 
            onClick={() => setRunrunStep(3)}
            className={"p-3.5 rounded border transition-all cursor-pointer " + (runrunStep === 3 ? "bg-white/10 border-[#FF5722] ring-1 ring-[#FF5722]" : "bg-white/5 border-white/10")}
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-white/50 mb-1">
              <span>STAGE 03</span>
              <span>READY</span>
            </div>
            <div className="text-xs font-bold text-white mb-1">Cluster Topology</div>
            <div className="text-[10px] font-mono text-white/60">Zero-Downtime Deploy</div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between bg-black/50 p-2.5 rounded border border-white/10 text-[11px] font-mono">
          <div className="flex items-center gap-2 text-white/70">
            <span className="text-[#FF5722]">● PRE-FLIGHT VERIFIER:</span>
            <span>TERRAFORM &amp; K8s SYNTAX 100% ERROR-FREE</span>
          </div>
          <span className="text-white/50">14 EXPERTS INTERVIEWED</span>
        </div>
      </div>
    );
  }

  // 3. SocialX Agency Portal Mockup (12 Features Shipped, 60+ Components)
  if (type === "socialx") {
    return (
      <div className="w-full h-full min-h-[360px] bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 flex flex-col justify-between select-none overflow-hidden relative font-sans">
        <div className="absolute inset-0 canvas-grid-pattern opacity-30 pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between pb-3 border-b border-slate-200 font-mono text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
            <span className="font-bold text-[#0F172A]">
              SOCIALX // AGENCY PORTAL & FIGMA DESIGN SYSTEM
            </span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[11px]">
            <span className="px-2 py-0.5 bg-[#10B981]/15 text-[#065F46] border border-[#10B981]/30 rounded font-bold">
              12 FEATURES / 9 MONTHS (SOLE DESIGNER)
            </span>
          </div>
        </div>

        {/* Agency Approval Pipeline */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-3 my-auto py-2">
          {/* Left: Design System Tokens */}
          <div className="md:col-span-6 bg-white p-3.5 rounded border border-slate-200 shadow-sm space-y-2.5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-1 text-[11px] text-slate-500">
              <span className="font-bold text-[#0F172A]">60+ FIGMA COMPONENT SYSTEM</span>
              <span className="text-emerald-600 font-bold">-40% DESIGN TIME</span>
            </div>
            <div className="space-y-1.5 text-[10px] text-slate-600">
              <div className="flex justify-between p-1.5 bg-[#F8FAFC] rounded border border-slate-100">
                <span>Multi-Step Approval Cards</span>
                <span className="text-emerald-600 font-bold">0 Regressions</span>
              </div>
              <div className="flex justify-between p-1.5 bg-[#F8FAFC] rounded border border-slate-100">
                <span>RBAC Workspace Switcher</span>
                <span className="text-emerald-600 font-bold">Client Isolation ✓</span>
              </div>
              <div className="flex justify-between p-1.5 bg-[#F8FAFC] rounded border border-slate-100">
                <span>Dev QA Cycle Time</span>
                <span className="text-emerald-600 font-bold">-25% Dev QA</span>
              </div>
            </div>
          </div>

          {/* Right: Agency Campaign Approval Flow */}
          <div className="md:col-span-6 bg-white p-3.5 rounded border border-slate-200 shadow-sm space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-1 text-[11px]">
              <span className="font-bold text-[#0F172A]">AGENCY APPROVAL QUEUE</span>
              <span className="text-emerald-600 font-bold">-35% OVERHEAD</span>
            </div>
            <div className="p-2 bg-[#F8FAFC] rounded border border-slate-200 font-sans text-xs space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                <span>Campaign: Q3 Global Launch</span>
                <span className="text-emerald-600 font-bold">Ready for Sign-Off</span>
              </div>
              <p className="text-[11px] text-slate-700 font-semibold">
                Client Brand Director: 1-Click Approved across 14 assets.
              </p>
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
              <span>8 ACCT MANAGERS RESEARCHED</span>
              <span className="text-emerald-600 font-bold">2 PIVOTS DRIVEN ↗</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between bg-white/80 p-2.5 rounded border border-slate-200 text-[11px] font-mono">
          <span className="text-slate-600">PAIRED DAILY WITH 4 ENGINEERS &amp; 2 FOUNDERS</span>
          <span className="text-[#10B981] font-bold">SOLE DESIGNER OWNERSHIP</span>
        </div>
      </div>
    );
  }

  // 4. Acuity Financial Intelligence Terminal Mockup (35% Time-to-Insight Saved)
  return (
    <div className="w-full h-full min-h-[360px] bg-[#0E1015] text-[#FAF8F5] border border-white/10 rounded-lg p-5 flex flex-col justify-between select-none overflow-hidden relative font-sans">
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(to right, rgba(99,102,241,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.2) 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#6366F1] animate-pulse" />
          <span className="font-bold text-[#6366F1]">
            ACUITY // ANALYST DASHBOARD (35% TIME-TO-INSIGHT SAVED)
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          {["NVDA", "MSFT", "AAPL"].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTicker(t)}
              className={"px-2 py-0.5 rounded font-mono " + (selectedTicker === t ? "bg-[#6366F1] text-white font-bold" : "bg-white/5 text-white/60 hover:bg-white/10")}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-3 my-auto py-2">
        <div className="md:col-span-7 bg-white/5 p-3.5 rounded border border-white/10 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
            <span className="text-[#6366F1] font-bold">BLOOMBERG &amp; REFINITIV BENCHMARKED IA</span>
            <span>12 ANALYSTS VALIDATED</span>
          </div>
          <p className="text-xs text-white/90 leading-relaxed font-sans">
            &ldquo;Restructured primary hedge fund analyst viewport: collapsed 4 navigational layers into high-density 24px tabular figures with dark-mode semantic color tokens.&rdquo;
          </p>
          <div className="p-2 bg-black/40 border border-white/10 rounded text-[10px] font-mono text-indigo-300 flex justify-between">
            <span>Semantic Color Token Contrast: WCAG 2.1 AA Passed</span>
            <span className="text-white/40">5 ROADMAP FEATURES</span>
          </div>
        </div>

        <div className="md:col-span-5 bg-white/5 p-3.5 rounded border border-white/10 flex flex-col justify-between font-mono">
          <div>
            <span className="text-[10px] text-white/50 uppercase block mb-1">Time-to-Insight Delta</span>
            <div className="text-xl font-bold text-emerald-400 flex items-center gap-1">
              <TrendingUp size={18} /> -35% TIME SAVED
            </div>
            <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
              <div className="bg-emerald-400 h-full rounded-full w-[85%]" />
            </div>
          </div>
          <div className="pt-2 border-t border-white/10 text-[10px] text-white/60 flex justify-between">
            <span>USABILITY ROUNDS</span>
            <span className="text-emerald-400 font-bold">3 Rounds / 12 Analysts</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between bg-black/60 p-2.5 rounded border border-white/10 text-[11px] font-mono">
        <div className="flex items-center gap-2 text-white/70">
          <span className="text-[#6366F1] font-bold">● ROADMAP IMPACT:</span>
          <span>SHAPED 5 CORE FEATURES BENCHMARKED VS FACTSET</span>
        </div>
        <span className="text-emerald-400">HEDGE FUND IA ↗</span>
      </div>
    </div>
  );
};
