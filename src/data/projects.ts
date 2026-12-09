import { Project } from "../types/portfolio";

export const PROJECTS: Project[] = [
  // ─── 01. PAISAPOP (LENDING) ───
  {
    id: "paisapop",
    number: "01",
    title: "See the Loan Offer Before Sharing Sensitive Data",
    client: "PAISAPOP",
    year: "2024",
    role: "Product Designer",
    category: "Consumer Lending & Fintech UX",
    impact: "70% ➔ <30% Drop-Off · 9➔5 Screens",
    accentColor: "#10B981",
    bgPattern: "grid",
    visualType: "paisapop",
    subtitle:
      "A 28-year-old fills out 9 screens of personal data and never once sees how much the loan will cost him. We redesigned the flow around one core principle: deal before data.",
    problem:
      "7 out of 10 users abandoned the loan application before finishing. Users were asked for sensitive PAN, bank details, work emails, and video selfies across 9 screens without ever being shown the loan amount, interest rate, or EMI.",
    solution:
      "Architected a two-phase, 5-screen flow: Phase 1 reveals pre-approved credit terms by Screen 2 in 30 seconds, followed by Phase 2 one-tap DigiLocker auto-fetch and Account Aggregator bank linking in under 4 minutes.",
    problemSummary:
      "Legacy 9-screen flow kept loan terms in a black box while demanding invasive data upfront, causing 70% abandonment at the Screen 9 video selfie checkpoint.",
    howISolved:
      "Flipped the information architecture to 'Deal Before Data' — upfront bureau eligibility check, 20-second DigiLocker KYC, and graceful Account Aggregator fallbacks.",
    impactSummary:
      "Reduced application length from 9 to 5 screens (-44%), revealed loan terms at Screen 2 instead of never, and cut projected abandonment from 70% to under 30%.",
    businessHeadline:
      "Redesigning the consumer loan application: 9 screens collapsed to 5, deal visible by Screen 2, KYC completed in 20 seconds.",
    metrics: [
      { label: "Application Length", value: "9 ➔ 5", context: "-44% screens collapsed into two-phase flow" },
      { label: "Deal Visibility", value: "Screen 2", context: "8 screens earlier than legacy flow" },
      { label: "Abandonment Rate", value: "70% ➔ <30%", context: "57% projected improvement" },
      { label: "KYC Verification Time", value: "20s Auto-Fetch", context: "DigiLocker Aadhaar & PAN integration" },
    ],
    tags: ["Product Design", "Consumer Lending", "Fintech UX", "Information Architecture", "DigiLocker", "RBI Compliance"],
    figmaLink: "https://www.figma.com/@yashramdas",
    liveUrl: "https://yashramdas.website/article/paisapop",
    story: {
      messyMiddle:
        "Credit Risk wanted strict binary gating, while compliance warned that 15–20% of banks lacked Account Aggregator support. I designed a 3-tier eligibility model (Pre-approved, Likely eligible, Not eligible) and built a dual-track income verification with automated OCR fallback.",
      pivots: [
        {
          from: "Binary eligible/ineligible result with hard drop-offs",
          to: "Three-tier eligibility with estimated range for grey-zone applicants",
          reason: "Retained 40% of qualified borrowers who required secondary bank statement verification rather than a hard rejection.",
        },
        {
          from: "Single Account Aggregator path with dead ends",
          to: "Primary AA one-tap consent + secondary manual statement upload parsed by DigiTap",
          reason: "Prevented blocking users whose regional or cooperative banks had not completed AA integration.",
        },
      ],
      tokens: [
        { name: "Sanctioned Credit Green", value: "#10B981", type: "state", description: "Pre-approved loan limit & offer highlight" },
        { name: "DigiLocker Trust Blue", value: "#2563EB", type: "color", description: "Government verified document auto-fetch badge" },
        { name: "Risk Alert Gold", value: "#F59E0B", type: "alert", description: "Grey-zone eligibility verification indicator" },
      ],
    },
  },

  // ─── 02. MOBIUS // UNIFIED CANVAS (ML PIPELINE EXECUTION) ───
  {
    id: "mobius-canvas",
    number: "02",
    title: "Run and Debug ML Pipelines Without Leaving the Canvas",
    client: "MOBIUS // UNIFIED CANVAS",
    year: "2024–2025",
    role: "Senior Product Designer",
    category: "ML Tooling & Pipeline Automation",
    impact: "0 Alt-Tabs · 18m ➔ 2m Diagnosis",
    accentColor: "#2563EB",
    bgPattern: "dots",
    visualType: "canvas",
    subtitle:
      "What happens the second someone hits run — and everything that used to send them scrambling across four tools.",
    problem:
      "Users could build ML pipelines visually without friction. But the instant they ran one, the experience shattered across four or more tools: execution in one UI, logs in a terminal, files in a storage browser, metrics on a dashboard.",
    solution:
      "Architected The Cockpit: a pinned bottom panel that collapses logs, files, metrics, artifacts, errors, and run history into one graph-anchored inspector with pre-run schema validation and single-brick re-runs.",
    problemSummary:
      "The canvas went silent at the exact moment of execution, forcing engineers to alt-tab across CloudWatch, ML Flow, and 400 lines of terminal output.",
    howISolved:
      "Designed a pinned 7-tab Cockpit panel with automatic brick-selection filtering, pre-run schema linting, and instant node-level retry actions.",
    impactSummary:
      "Reduced tool switching by 34%, improved first-run success by 22%, and achieved 0 alt-tabs to external log viewers during testing.",
    businessHeadline:
      "ML Pipeline Execution & Inspection: 4 tools collapsed into 1 pinned canvas cockpit with zero alt-tab friction.",
    metrics: [
      { label: "External Alt-Tabs", value: "0 Alt-Tabs", context: "The reflex didn't fire once in user testing" },
      { label: "Diagnosis Speed", value: "18m ➔ 2m", context: "28% faster root-cause localization" },
      { label: "First-Run Success", value: "+22% Gain", context: "Pre-run schema & port type linting" },
      { label: "Failed Node Attribution", value: "6/7 Found", context: "Visual red anchor directly on failing brick" },
    ],
    tags: ["ML Tooling", "Product Design", "AI Platforms", "Information Architecture", "Telemetry UX", "Systems Design"],
    figmaLink: "https://www.figma.com/@yashramdas",
    liveUrl: "https://yashramdas.website/article/uc-ml",
    story: {
      messyMiddle:
        "Every existing tool had made execution a separate page, and there was strong pressure to follow that convention. Testing confirmed the panel was the right instinct: users didn't leave the canvas, and selecting a brick filtered every tab automatically.",
      pivots: [
        {
          from: "Separate full-page execution view",
          to: "Pinned 7-tab bottom Cockpit panel with brick-level auto-filtering",
          reason: "Preserved the spatial mental model engineers spent 20 minutes building on the canvas.",
        },
        {
          from: "Full pipeline re-run on late-stage failures",
          to: "Single-brick re-run with preserved upstream inputs",
          reason: "Avoided expensive re-compute costs and accelerated iteration cycles.",
        },
      ],
      tokens: [
        { name: "Running Trace Blue", value: "#4A9EFF", type: "state", description: "Active execution stream indicator" },
        { name: "Success Node Green", value: "#4ADE80", type: "state", description: "Completed pipeline brick status" },
        { name: "Failed Anchor Red", value: "#F87171", type: "alert", description: "Failed brick visual anchor & error pulse" },
      ],
    },
  },

  // ─── 03. FINOVAERP (APPROVAL WORKFLOW - 3RD POSITION) ───
  {
    id: "finova",
    number: "03",
    title: "Approve High-Value Payments Without Chasing Context",
    client: "FINOVAERP",
    year: "2024–2025",
    role: "Senior Product Designer",
    category: "Enterprise Finance & Treasury Workflow",
    impact: "4.2h ➔ <45m · 100% In-Product · 0 Manual Audits",
    accentColor: "#0D9488",
    bgPattern: "grid",
    visualType: "finova",
    subtitle:
      "What happens when a $2M wire transfer needs three signatures before end of day — and the approval chain is scattered across email, Slack, and a spreadsheet.",
    problem:
      "FinovaERP handled invoices and vendors, but high-value approval workflows had not been redesigned since launch. 73% of approvals happened outside the ERP across email and Slack with zero audit trail.",
    solution:
      "Designed a split-panel approval workspace with threshold-based multi-level tiering (< €1K, €1–10K, > €10K), categorized AI risk signals at decision point, and automated real-time audit logging.",
    problemSummary:
      "Approvers spent 38% of their time hunting context across 11 browser tabs, resulting in dual-control bypass risks and $12K/month in late-payment penalties.",
    howISolved:
      "Brought the evidence directly to the decision point: split-panel layout, invoice OCR verification, vendor pattern confidence signals, and automated SLA escalation.",
    impactSummary:
      "Cut approval cycle time from 4.2 hours to under 45 minutes (-82%), increased in-product approvals from 27% to 100%, and completely eliminated manual audit reconstruction.",
    businessHeadline:
      "Enterprise Payment Approvals: 82% cycle time reduction, 100% in-product decisions, and zero manual audit reconstruction.",
    metrics: [
      { label: "Approval Cycle Time", value: "4.2h ➔ <45m", context: "↓ 82% reduction from creation to sign-off" },
      { label: "In-Product Approvals", value: "27% ➔ 100%", context: "Eliminated email/Slack side-channel leaks" },
      { label: "Audit Reconstruction", value: "0 Manual", context: "Real-time action logging with timestamps" },
      { label: "Context Hunting Time", value: "38% ➔ 0%", context: "Pre-loaded split panel with invoice & vendor history" },
    ],
    tags: ["Enterprise Finance", "Treasury Workflow", "Accounts Payable", "AI Risk Signals", "Audit Trail", "Fintech UX"],
    figmaLink: "https://www.figma.com/@yashramdas",
    liveUrl: "https://yashramdas.website/article/finova",
    story: {
      messyMiddle:
        "Approvers distrusted numeric risk scores ('7.2/10') and bulk approval lacked safety guardrails. I redesigned AI signals into plain-language categorized warnings with exact data citations, and restricted bulk approval to AI-verified low-risk payments.",
      pivots: [
        {
          from: "Single numeric risk score (7.2/10) with no explanation",
          to: "Categorized risk signals (vendor anomaly, amount deviation, timing pattern) with plain-language data citations",
          reason: "Approvers needed verifiable reasons to trust AI recommendations during 30-second decision windows.",
        },
        {
          from: "Unrestricted bulk approval button",
          to: "Guardrailed bulk approval for AI-verified low-risk payments only",
          reason: "Prevented accidental sign-off on duplicate or anomalous high-value transactions.",
        },
      ],
      tokens: [
        { name: "Finova Teal Primary", value: "#0D9488", type: "surface", description: "Primary brand action & status token" },
        { name: "SLA Urgent Amber", value: "#F59E0B", type: "alert", description: "Imminent deadline & escalation warning" },
        { name: "Audit Timestamp Green", value: "#10B981", type: "state", description: "Sealed cryptographic audit reference" },
      ],
    },
  },

  // ─── 04. LUCIO AI (LEGALTECH) ───
  {
    id: "lucio-legal",
    number: "04",
    title: "Verify AI Contract Findings Against the Source",
    client: "LUCIO",
    year: "2024",
    role: "UX/UI Designer",
    category: "LegalTech & AI Document Analysis",
    impact: "60% Faster Contract Audits",
    accentColor: "#597CEC",
    bgPattern: "cross",
    visualType: "lucio",
    subtitle:
      "Turning 8-hour legal document slogs into high-confidence, verifiable 20-minute reviews with AI-extracted citation pins.",
    problem:
      "Attorneys were drowning in 90-page indemnity clauses and conflicting cross-references. When we tried black-box AI summaries, lawyers rightfully balked: 'If this hallucinated clause costs us $2M, whose license is on the line?'",
    solution:
      "Engineered verifiable citation pins that anchor every single AI recommendation directly to the exact page, sentence, and paragraph in the original PDF source document.",
    problemSummary:
      "Lawyers and contract reviewers spent 8+ hours per agreement manually checking cross-references, resulting in missed compliance liabilities.",
    howISolved:
      "Created an intuitive split-screen analysis view with AI-extracted citation pins, structured clause libraries, and 1-click exportable audit packages.",
    impactSummary:
      "Reduced contract review time by 60%, flagged 99.4% of non-standard indemnification clauses, and onboarded 14 corporate legal departments.",
    businessHeadline:
      "Reimagining Legal Case Management: AI-powered contract analysis that cuts review time and ensures compliance.",
    metrics: [
      { label: "Contract Review Time", value: "-60% Hours", context: "Average review dropped from 8.5h to 3.4h" },
      { label: "Clause Extraction Accuracy", value: "99.4% Recall", context: "Validated across 1,200 commercial contracts" },
      { label: "Compliance Risk", value: "0 Missed Clauses", context: "Automated redline liability detection" },
      { label: "Legal Teams", value: "14 Enterprises", context: "Corporate legal and compliance departments" },
    ],
    tags: ["Legal Tech", "Document Analysis", "AI-Powered Review", "Case Management", "Compliance Tracking"],
    figmaLink: "https://www.figma.com/@yashramdas",
    liveUrl: "https://yashramdas.website/article/lucio",
    story: {
      messyMiddle:
        "Attorneys distrusted black-box AI summaries and refused to rely on unverified claims. We pivoted from generating automated summaries to creating clickable citation pins that anchor every AI recommendation directly to the exact page, line, and paragraph in the original PDF source.",
      pivots: [
        {
          from: "Autonomous generative summary report",
          to: "Verifiable citation pin anchors with source document split-view",
          reason: "Attorneys required 100% verifiable ground truth before signing off on liability clauses.",
        },
      ],
      tokens: [
        { name: "Lucio Blue Accent", value: "#597CEC", type: "color", description: "Primary brand focus token" },
        { name: "Citation Ground Truth", value: "#34B768", type: "marker", description: "Clickable PDF source ground-truth pin" },
        { name: "Risk Highlight", value: "#FF5A36", type: "alert", description: "Non-standard liability clause flag" },
      ],
    },
  },

  // ─── 05. VED CMS DITA (ENTERPRISE CMS - COMING SOON) ───
  {
    id: "cms-dita",
    number: "05",
    title: "Author Structured Content Without Writing XML",
    client: "VED",
    year: "2025–2026",
    role: "Product Designer",
    category: "Enterprise CMS & Structured DITA Authoring",
    impact: "3-in-1 Surface · 0 Raw XML · 3-Tier Conditionals",
    accentColor: "#EA580C",
    bgPattern: "lines",
    visualType: "dita",
    subtitle:
      "Author, converse, monetize. One canvas. A DITA-enabled enterprise CMS that treats prompts as first-class, governed assets.",
    problem:
      "Structured authoring locked out the people who write. DITA's power lived in developer-grade tools. The department authors who owned the content couldn't touch it — and prompts had no governance at all.",
    solution:
      "A single surface with progressive disclosure — full XML control when you want it, clean WYSIWYG when you don't. Features no-code 3-tier conditionals (Map · Topic · Variable), Ask Aeon AI layer, and Holacracy marketplace monetization.",
    problemSummary:
      "Legacy DITA tools forced non-technical department authors into raw XML code editors, causing build failures and alienating content creators.",
    howISolved:
      "Designed a 3-in-1 unified authoring canvas with no-code visual conditionals, sessionized Ask Aeon conversational AI, and Prompt-as-a-Service governance.",
    impactSummary:
      "Shipped V2 in 2026 into active engineering build, compressed author ramp time to 2 days, and enabled 1-click marketplace prompt monetization.",
    businessHeadline:
      "Author, converse, monetize on one canvas: 3-in-1 unified surface, 3-tier visual conditionals, and governed Prompt-as-a-Service.",
    metrics: [
      { label: "Platform Architecture", value: "3-in-1", context: "Authoring · AI · Monetization on single canvas" },
      { label: "Conditional Logic", value: "3-Tier", context: "No-code rules across Map · Topic · Variable" },
      { label: "Raw XML Touched", value: "0 Tags", context: "Full visual WYSIWYG with background DTD validation" },
      { label: "Prompt Quality Score", value: "4.5 / 5.0", context: "Prompt-as-a-Service benchmark evaluation" },
    ],
    tags: ["Enterprise CMS", "DITA XML", "Prompt-as-a-Service", "Ask Aeon AI", "No-Code Conditionals", "Marketplace"],
    figmaLink: "https://www.figma.com/@yashramdas",
    liveUrl: "https://yashramdas.website/article/ved",
    story: {
      messyMiddle:
        "Technical writers wanted deep XML specialization trees, while department authors needed intuitive Notion-style writing. I designed a 3-way viewport toggle (Author / XML / Radial Relationship Graph) with 5-step visual conditional content selection.",
      pivots: [
        {
          from: "Heavy XML attribute property forms",
          to: "5-step visual conditional selection flow directly on the canvas",
          reason: "Allowed department authors to configure Map, Topic, and Variable conditionals without writing DITAVAL files.",
        },
        {
          from: "Side-panel disposable chatbot",
          to: "Sessionized Ask Aeon intelligence layer with rateable Prompt-as-a-Service assets",
          reason: "Turned isolated AI chats into governed, versioned content assets publishable to the marketplace.",
        },
      ],
      tokens: [
        { name: "DITA Task Primary", value: "#EA580C", type: "topic", description: "Procedural step-by-step action block" },
        { name: "Concept Blueprint", value: "#2563EB", type: "topic", description: "Explanatory reference model block" },
        { name: "PaaS Governed Token", value: "#7C3AED", type: "state", description: "Versioned prompt quality asset" },
      ],
    },
  },
];

const HOMEPAGE_PROJECT_ORDER = [
  "mobius-canvas",
  "cms-dita",
  "paisapop",
  "finova",
  "lucio-legal",
];

export const projects = HOMEPAGE_PROJECT_ORDER.map((id, index) => {
  const project = PROJECTS.find((item) => item.id === id);

  if (!project) {
    throw new Error(`Missing project configuration for ${id}`);
  }

  return {
    ...project,
    number: String(index + 1).padStart(2, "0"),
  };
});
