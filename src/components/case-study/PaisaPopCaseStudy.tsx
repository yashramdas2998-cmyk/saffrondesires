import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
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
  Wifi,
  Battery,
  ZoomIn,
} from "lucide-react";
import { WashiTape } from "../ui/WashiTape";
import { StickyNote } from "../ui/StickyNote";
import { HandDrawnSparkle, HandDrawnLoopArrow, HandDrawnArrow, HandDrawnUnderline } from "../ui/HandDoodles";
import { StampBadge } from "../ui/StampBadge";
import { GridBackground } from "../canvas/GridBackground";

interface PaisaPopCaseStudyProps {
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

export const PaisaPopCaseStudy: React.FC<PaisaPopCaseStudyProps> = ({ onBack }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState("cover");
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set(["cover"]));
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);
  const [interactiveLoanAmount, setInteractiveLoanAmount] = useState(150000);
  const [interactiveTenure, setInteractiveTenure] = useState(12);
  const [comparisonMode, setComparisonMode] = useState<"before" | "after">("after");
  const [selectedEdgeCaseCategory, setSelectedEdgeCaseCategory] = useState<"all" | "eligibility" | "verification" | "status">("all");
  const [activeEdgeCaseId, setActiveEdgeCaseId] = useState<string>("pre-approved");
  const [screenViewMode, setScreenViewMode] = useState<"interactive" | "placeholder">("placeholder");

  // Right scrollable container ref
  const rightPaneRef = useRef<HTMLDivElement | null>(null);

  // Data Viz & Flow Chart Interactive State
  const [selectedFunnelStep, setSelectedFunnelStep] = useState<number>(8); // Screen 9 cliff by default
  const [activeDecisionPath, setActiveDecisionPath] = useState<"pre-approved" | "grey-zone" | "decline">("pre-approved");
  const [selectedTimelineWeek, setSelectedTimelineWeek] = useState<number>(3);

  // Interactive Prototype Simulator State
  const [simPhone, setSimPhone] = useState("+91 98765 43210");
  const [simPan, setSimPan] = useState("ABCDE1234F");
  const [simApiLoading, setSimApiLoading] = useState(false);
  const [simPreCheckDone, setSimPreCheckDone] = useState(true);
  const [simDigiLockerStatus, setSimDigiLockerStatus] = useState<"idle" | "fetching" | "success">("success");
  const [simBankMethod, setSimBankMethod] = useState<"aa" | "manual">("aa");
  const [simESigned, setSimESigned] = useState(false);

  const [readerMode, setReaderMode] = useState<"skim" | "deep">("skim");
  const [isSkimBannerDismissed, setIsSkimBannerDismissed] = useState<boolean>(false);

  // Design System & Components Interactive State
  const [activePaletteTab, setActivePaletteTab] = useState<"primary" | "navy" | "neutral">("primary");
  const [activeComponentTab, setActiveComponentTab] = useState<"buttons" | "inputs" | "chips" | "telemetry">("buttons");
  const [demoEmploymentChip, setDemoEmploymentChip] = useState<"Self Employed" | "Salaried" | "Freelancer">("Salaried");
  const [demoBtnLoading, setDemoBtnLoading] = useState<boolean>(false);
  const [demoSelectedDoc, setDemoSelectedDoc] = useState<string>("Utility Bill");
  const [demoOtpDigits, setDemoOtpDigits] = useState<string[]>(["3", "3", "3", "3", "4", "2"]);
  const [figtreeWeight, setFigtreeWeight] = useState<"regular" | "medium" | "semibold">("semibold");

  // Screen Showcase Interactive Enhancements
  const [activePhaseFilter, setActivePhaseFilter] = useState<"all" | "phase1" | "phase2" | "phase3">("all");
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState<boolean>(false);

  // Legacy PDF Pages Carousel State
  const [activeLegacyPageIndex, setActiveLegacyPageIndex] = useState<number>(0);
  const [isLegacyZoomOpen, setIsLegacyZoomOpen] = useState<boolean>(false);

  // Calculate live EMI
  const monthlyRate = 13.5 / 12 / 100;
  const calculatedEmi = Math.round(
    (interactiveLoanAmount * monthlyRate * Math.pow(1 + monthlyRate, interactiveTenure)) /
      (Math.pow(1 + monthlyRate, interactiveTenure) - 1)
  );
  const totalRepayment = calculatedEmi * interactiveTenure;
  const totalInterest = totalRepayment - interactiveLoanAmount;

  // 20 Sections across 5 Chapters
  const chapters = [
    {
      title: "The Work",
      items: [
        { id: "cover", num: "01", title: "Overview & Story" },
        { id: "context", num: "02", title: "Persona & Market" },
        { id: "current-journey", num: "03", title: "Legacy Production Audit (5 Pages)" },
        { id: "the-numbers", num: "04", title: "Key Metrics & Data Viz" },
        { id: "scope", num: "05", title: "6-Week Timeline Track" },
      ],
    },
    {
      title: "The Evidence",
      items: [
        { id: "research", num: "06", title: "Competitor Teardowns" },
        { id: "competitive", num: "07", title: "Feature Matrix" },
        { id: "insights", num: "08", title: "The Deal-First Thesis" },
        { id: "problem-restatement", num: "09", title: "HMW Questions" },
      ],
    },
    {
      title: "The Direction",
      items: [
        { id: "verification-strategy", num: "10", title: "Decision Tree Flow Chart" },
        { id: "design-principles", num: "11", title: "Design Principles" },
        { id: "moscow", num: "12", title: "MoSCoW Prioritization" },
        { id: "initial-exploration", num: "13", title: "Exploration & Scoring" },
      ],
    },
    {
      title: "The Craft & System",
      items: [
        { id: "design-system", num: "14", title: "Color Tokens & UI Components" },
        { id: "critique", num: "15", title: "Critique Logs" },
        { id: "iterations", num: "16", title: "3 Iteration Rounds" },
        { id: "final-experience", num: "17", title: "IA Tree & 2-Phase Flow" },
        { id: "key-screens", num: "18", title: "16 Redesigned Screens Showcase" },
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

  // 6-Week Timeline Track Data
  const timelineWeeks = [
    { week: "Week 01", title: "5-Page Production Audit", desc: "Persona mapping (Abhishek & Priya), screen-by-screen audit, drop-off data synthesis" },
    { week: "Week 02", title: "Competitor Teardowns", desc: "Benchmarked 5 apps (Slice, Navi, KreditBee, etc.) & formulated Deal-Before-Data thesis" },
    { week: "Week 03", title: "2-Phase Architecture", desc: "Defined Phase 1 (Pre-Check 30s) & Phase 2 (Verification 3m); wireframed 3 structural directions" },
    { week: "Week 04", title: "Integration & Fallbacks", desc: "Designed DigiLocker 20s auto-fetch, Account Aggregator consent, and DigiTap OCR fallbacks" },
    { week: "Week 05", title: "Stakeholder Critiques", desc: "Tested with Credit Risk (3-tier result), Compliance (plain consent), and Engineering (AA fallback)" },
    { week: "Week 06", title: "UI Polish & Edge Cases", desc: "Finalized 16 high-craft screens, 12 edge cases state machine, and interactive design tokens" },
  ];

  // 5 Real Legacy Pages from PDF (Multi-Screen Production Audits)
  const legacyPages = [
    {
      page: 1,
      title: "Page 01 // Payday Loan Stigma & Legal Walls",
      screens: "Screens 01–03",
      subtitle: "3D Cartoon Money Stereotype · Upfront Phone Demands · Full Legal Walls",
      image: "/case-studies/paisapop-legacy-page-1.png",
      dropRate: "28% Drop-Off",
      flaws: [
        "Payday Loan cartoon cash illustration triggers high anxiety & predatory loan shark stigma.",
        "Demands Aadhaar-linked phone number upfront without disclosing loan amount, tenure, or APR.",
        "Full-screen Terms & Conditions modal blocks discovery before user even qualifies.",
        "Raw alphanumeric PAN entry with format regex string & dual confusing buttons ('Verify PAN' vs 'Next').",
      ],
    },
    {
      page: 2,
      title: "Page 02 // Invasive Forms & Manual Utility Bills",
      screens: "Screens 04–06",
      subtitle: "Religion Dropdown · Manual Utility Bills · 16-Digit Manual Bank Account",
      image: "/case-studies/paisapop-legacy-page-2.png",
      dropRate: "42% Cumulative Drop",
      flaws: [
        "Asks for 'Religion' (Hinduism dropdown) and Middle Name — triggers discrimination & privacy fears.",
        "Forces manual document upload dropdown (Gas, Water, Electricity, Wifi, Rent Agreement).",
        "High-friction manual 16-digit bank account & IFSC entry with dual conflicting CTAs ('Save & Verify' vs 'Next').",
        "Grayed-out disabled fields with confusing, low-contrast visual hierarchy.",
      ],
    },
    {
      page: 3,
      title: "Page 03 // Redundant Employment & Inverted AA",
      screens: "Screens 07–09",
      subtitle: "AA Banner After Manual Entry · Duplicate Joining Dates · Corporate Exclusions",
      image: "/case-studies/paisapop-legacy-page-3.png",
      dropRate: "59% Cumulative Drop",
      flaws: [
        "Shows Account Aggregator consent banner AFTER tedious manual bank entry instead of upfront.",
        "Duplicate field 'Joining Date' asked twice across consecutive screens.",
        "Demands official corporate email, alienating gig economy & informal earners.",
        "Button overlap: 'Salary Details' label awkwardly clipping bottom navigation bar.",
      ],
    },
    {
      page: 4,
      title: "Page 04 // Humiliating Video Script & Step-11 KYC",
      screens: "Screens 10–12",
      subtitle: "Forced Script Reading: 'I promise to repay...' · Inverted KYC Sequence",
      image: "/case-studies/paisapop-legacy-page-4.png",
      dropRate: "74% Fatal Cliff",
      flaws: [
        "Fatal Drop-Off: Forces selfie video reading aloud 'I promise to pay the repayment on due date'.",
        "Feels like extortion/humiliation; impossible to complete in office or public spaces.",
        "Inverted KYC sequence: Aadhaar verification requested on Step 11 instead of upfront.",
        "External redirect to Digitap breaks browser session continuity.",
      ],
    },
    {
      page: 5,
      title: "Page 05 // Opaque 2-3h Review Dead End",
      screens: "Screen 13",
      subtitle: "Static 3-Step Stepper · Zero Disbursal Countdown · No Real-Time Telemetry",
      image: "/case-studies/paisapop-legacy-page-5.png",
      dropRate: "70% Overall Abandonment",
      flaws: [
        "Vague timeline: 'We are reviewing your application. You will get notified in 2-3 business hours'.",
        "Zero instant loan sanction or direct disbursal mechanism.",
        "No transparent breakdown of monthly EMI, processing fee, or repayment schedule.",
        "Leaves user in anxiety-inducing limbo with no clear next steps or account access.",
      ],
    },
  ];

  // Legacy 9 Screens Data
  const legacyScreens = [
    { num: "01", title: "Sign Up", fields: "Phone number & PAN", innerQuote: "How much can I get? — no answer yet.", caption: "User gives their most sensitive identifier before knowing if they qualify.", dropRisk: "Low (Intent high)", retention: 92, reason: "High initial intent to get a loan" },
    { num: "02", title: "Tell Us About Yourself", fields: "Profession, Religion, Caste indicators", innerQuote: "Why do they need my religion for a loan?", caption: "Unexplained demographic fields cause suspicion and pause.", dropRisk: "Medium", retention: 78, reason: "Demographic and personal questioning triggers suspicion" },
    { num: "03", title: "Legal Boilerplate", fields: "T&Cs Agreement", innerQuote: "Still no loan amount, rate, or timeline.", caption: "Legal text, not financial terms. Zero cost transparency.", dropRisk: "Medium", retention: 71, reason: "Lengthy legal agreement before any financial term is visible" },
    { num: "04", title: "Aadhaar Verification", fields: "Redirected to DigiLocker", innerQuote: "What am I consenting to share, and with whom?", caption: "Unclear consent text; users feel like they're giving up control.", dropRisk: "Medium", retention: 64, reason: "Unclear consent scopes in raw government redirect" },
    { num: "05", title: "PAN Card Re-entry", fields: "Manual PAN input", innerQuote: "Why ask again when DigiLocker already fetched it?", caption: "Redundant step eroding trust in system competence.", dropRisk: "Low", retention: 60, reason: "Redundant re-entry creates friction" },
    { num: "06", title: "Upload Documents", fields: "Salary slips, address proof", innerQuote: "A scan? A photo? Which file qualifies?", caption: "No format or size guidance — drove the highest error rates.", dropRisk: "High", retention: 47, reason: "File format and sizing errors on mobile upload" },
    { num: "07", title: "Link Salary Account", fields: "Net banking credentials", innerQuote: "Is it safe to give them my bank details?", caption: "Zero security badges or explanation of data usage.", dropRisk: "High", retention: 41, reason: "Fears around bank credential safety" },
    { num: "08", title: "Third-Party Vendor", fields: "'DigiTap' Verification", innerQuote: "Who is DigiTap? Is this a scam?", caption: "Unexplained 3rd-party vendor creates fear of fraud.", dropRisk: "High", retention: 36, reason: "Unannounced 3rd-party branding feels fraudulent" },
    { num: "09", title: "Video Selfie", fields: "Camera liveness recording", innerQuote: "I've given everything — and STILL no loan info.", caption: "70% drop-off spike. Feels like surveillance after 8 forms.", dropRisk: "Critical (70% Exit)", retention: 30, reason: "Liveness selfie after 8 screens of data extraction causes catastrophic abandonment" },
  ];

  // Final Redesigned Screens Data (Connected to Real Figma Screens)
  const screens = [
    { step: "01", phase: 1, phaseName: "Phase 1: Pre-Check & Offer", title: "Mobile Entry", url: "paisapop.in/apply/start", timeline: "Step 01", headline: "Clean Value Proposition & Mobile Input", description: "Clear loan limits (up to ₹5,00,000), 3-hour SLA commitment, and single phone number input to start the application.", whatItAvoids: "Demographic and intrusive personal questions on the entry screen.", tags: ["Mobile Input", "₹5L Cap", "3-Hour SLA"], image: "/case-studies/paisapop-screen-1.png" },
    { step: "02", phase: 1, phaseName: "Phase 1: Pre-Check & Offer", title: "Terms & Conditions Sheet", url: "paisapop.in/apply/tnc", timeline: "Step 02", headline: "Granular, Plain-Language Consent Sheet", description: "Replaces 4 pages of unreadable legal boilerplate with 5 clear, itemized scopes: Data Usage, Privacy, Communication, Data Access & Verification, and User Consent.", whatItAvoids: "Ambiguous government redirect consent causing suspicion.", tags: ["Itemized Scopes", "Plain Language", "1-Tap Agree"], image: "/case-studies/paisapop-screen-2-tnc.png" },
    { step: "03", phase: 1, phaseName: "Phase 1: Pre-Check & Offer", title: "OTP Verification", url: "paisapop.in/apply/otp", timeline: "Step 03", headline: "Frictionless 6-Digit Auto-Focus OTP", description: "High-contrast 6-digit OTP input with clear masked recipient (+91 ••••••3035), inline number edit, and 23-second resend countdown timer.", whatItAvoids: "Cluttered OTP screen without edit capability or resend transparency.", tags: ["6-Digit OTP", "Inline Edit", "Resend Timer"], image: "/case-studies/paisapop-screen-3-otp.png" },
    { step: "04", phase: 1, phaseName: "Phase 1: Pre-Check & Offer", title: "Basic Details", url: "paisapop.in/apply/details", timeline: "Step 04", headline: "Minimal Identity & Employment Inputs", description: "Collects strictly essential identifiers: Full Name, PAN with contextual tooltip, Date of Birth as per PAN, and 1-tap Employment Type chips (Self-Employed, Salaried, Freelancer).", whatItAvoids: "Unexplained demographic questions (religion, caste) causing drop-off.", tags: ["Name + PAN", "DOB Input", "Employment Type"], image: "/case-studies/paisapop-screen-4-basic-details.png" },
    { step: "05", phase: 1, phaseName: "Phase 1: Pre-Check & Offer", title: "CIBIL Eligibility Check", url: "paisapop.in/apply/cibil-check", timeline: "30 Seconds", headline: "Live Bureau Query & Transparent Progress", description: "Real-time 25% to 100% progress ring while querying TransUnion CIBIL database. Reassures users with 'Powered by CIBIL' verification and zero credit score impact.", whatItAvoids: "Opaque loading spinners without context or security backing.", tags: ["TransUnion API", "25% Progress", "Soft Bureau Pull"], image: "/case-studies/paisapop-screen-5-cibil-check.png" },
    { step: "06", phase: 1, phaseName: "Phase 1: Pre-Check & Offer", title: "CIBIL Score & Loan Offer", url: "paisapop.in/apply/offer", timeline: "The Turning Point", headline: "The Deal Revealed Before KYC", description: "Displays verified CIBIL score (767 'Excellent' gauge), pre-approved limit up to ₹50,000, interactive slider (₹1,000–₹50,000), 24% p.a. interest, and real-time monthly EMI breakdown before requesting any banking credentials.", whatItAvoids: "Asking for bank access and employment before showing terms.", tags: ["767 Score Gauge", "Amount Slider", "EMI ₹2,666/mo"], image: "/case-studies/paisapop-screen-6-cibil-score-offer.png" },
    { step: "07", phase: 2, phaseName: "Phase 2: KYC & Verification", title: "Address Verification Gateway", url: "paisapop.in/apply/address", timeline: "Step 1 of 4", headline: "Address Verification Introduction", description: "Introductory transition screen initiating Phase 2 KYC. Sets clear milestone context with 'Step 1 of 4' progress indicator and 3D visual anchors before opening document collection.", whatItAvoids: "Abrupt redirects into document uploads without onboarding framing.", tags: ["Step 1 of 4", "Address Gateway", "100% Secure"], image: "/case-studies/paisapop-screen-7-address-verify.png" },
    { step: "08", phase: 2, phaseName: "Phase 2: KYC & Verification", title: "Document Type Selection", url: "paisapop.in/apply/document-select", timeline: "Step 1 of 3", headline: "Flexible Proof-of-Address Selector", description: "Provides clear, accessible alternative document types (Utility Bill, Passport, Rent Agreement, Credit Card Statement) ensuring zero dead-ends if a user lacks a specific document.", whatItAvoids: "Rigid single-document requirements forcing users to abandon the funnel.", tags: ["Utility Bill", "Passport", "Rent Agreement", "Credit Card"], image: "/case-studies/paisapop-screen-8-document-selection.png" },
    { step: "09", phase: 2, phaseName: "Phase 2: KYC & Verification", title: "Upload Utility Bill Sheet", url: "paisapop.in/apply/upload-bill", timeline: "Zero Error Upload", headline: "Proactive Format & Quality Guidance Sheet", description: "Directly prevents upload failure by specifying 3 visual rules ('Name/address visible', 'No blur or shadows', 'All 4 corners visible') with `.pdf, .jpg supported` format badges.", whatItAvoids: "Vague file upload buttons causing repeated rejection loops.", tags: ["Format Guidance", "3 Clear Rules", ".pdf / .jpg"], image: "/case-studies/paisapop-screen-9-upload-utility-bill.png" },
    { step: "10", phase: 2, phaseName: "Phase 2: KYC & Verification", title: "Salary Account Gateway", url: "paisapop.in/apply/salary-account", timeline: "Step 2 of 4", headline: "RBI Account Aggregator Intro Gateway", description: "Introduces bank account verification with 3D banking anchors, Step 2 of 4 milestone tracker, and explicit 'Powered by digio link (RBI licensed Account Aggregator)' trust badging.", whatItAvoids: "Unannounced 3rd-party vendors triggering fear of financial fraud.", tags: ["Step 2 of 4", "Digio Link AA", "RBI Licensed"], image: "/case-studies/paisapop-screen-10-bank-account-gateway.png" },
    { step: "11", phase: 2, phaseName: "Phase 2: KYC & Verification", title: "Select Salary Bank", url: "paisapop.in/apply/select-bank", timeline: "Step 1 of 3", headline: "Popular Banks Grid & Search Directory", description: "Fast 1-tap bank selection with prominent top banks (Axis, Bank of Baroda, Kotak Mahindra, Citi) plus instant search filter across all Indian scheduled banks.", whatItAvoids: "Unsorted alphabetical bank lists forcing tedious scrolling.", tags: ["Top 4 Banks Grid", "Instant Search", "Step 1 of 3"], image: "/case-studies/paisapop-screen-11-select-salary-account.png" },
    { step: "12", phase: 2, phaseName: "Phase 2: KYC & Verification", title: "Account Aggregator Consent", url: "paisapop.in/apply/aa-consent", timeline: "Step 1 of 3", headline: "Granular AA Permission Breakdown", description: "Transparent itemized consent covering: Who is asking (Paisapop), Why (Loan eligibility check), What is shared (SBI ****3789 last 6 months read-only), and Duration (One-time access).", whatItAvoids: "Blind bank credential sharing or unmonitored net banking scraping.", tags: ["Itemized Scopes", "Read-Only 6mo", "Revocable Consent"], image: "/case-studies/paisapop-screen-12-aa-consent.png" },
    { step: "13", phase: 2, phaseName: "Phase 2: KYC & Verification", title: "Video Liveness KYC", url: "paisapop.in/apply/video-kyc", timeline: "Liveness SLA", headline: "Guided Selfie with Dynamic Script & Audio", description: "Real-time oval face alignment guide, live camera feedback, dynamic verification phrase with 'Listen' audio pronunciation guide, and instant recording review.", whatItAvoids: "Unassisted video capture causing 70% drop-off spikes and recording retries.", tags: ["Oval Face Guide", "Audio Pronounce", "Live Preview"], image: "/case-studies/paisapop-screen-13-video-kyc.png" },
    { step: "14", phase: 2, phaseName: "Phase 2: KYC & Verification", title: "DigiTap Aadhaar Gateway", url: "paisapop.in/apply/aadhaar-digitap", timeline: "KYC Consent", headline: "Trusted DigiTap & DigiLocker Handshake", description: "Clear bottom sheet explaining the redirect to DigiTap and DigiLocker for instant government-backed Aadhaar identity auto-fetch with official trust marks.", whatItAvoids: "Surprise domain redirects triggering fear of phishing attacks.", tags: ["Aadhaar Emblem", "DigiLocker Bridge", "Encrypted Vault"], image: "/case-studies/paisapop-screen-13-aadhaar-digitap.png" },
    { step: "15", phase: 3, phaseName: "Phase 3: Review & Status", title: "Application Review", url: "paisapop.in/apply/review", timeline: "Step 1 of 3", headline: "Zero-Surprise Term & Identity Summary", description: "Full consolidated view of loan parameters (₹2,00,000, 12% pa, ₹18,289/mo EMI, total ₹2,22,093) alongside verified personal details and address before final submission.", whatItAvoids: "Hidden charges or unreviewed terms buried inside legal documents.", tags: ["Consolidated Terms", "Verified Details", "1-Tap Submit"], image: "/case-studies/paisapop-screen-14-application-review.png" },
    { step: "16", phase: 3, phaseName: "Phase 3: Review & Status", title: "Application Status Tracker", url: "paisapop.in/apply/status", timeline: "Live SLA", headline: "Real-Time 3-Stage Progress & SLA Commitment", description: "Clear status banner ('Pending Review' / 'Application under review'), 3-stage visual tracker (Submitted ✓, Under Review ⏱, Approved 💼), and instant link to loan agreement.", whatItAvoids: "Black-box waiting periods with zero updates causing anxiety and helpline calls.", tags: ["3-Stage Tracker", "Under Review", "Loan Agreement ↗"], image: "/case-studies/paisapop-screen-15-application-status.png" },
  ];

  // Screen Showcase Scroll Animation Hooks & Refs
  const screensTrackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: screensScrollYProgress } = useScroll({
    target: screensTrackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(screensScrollYProgress, "change", (latest) => {
    if (!isAutoPlaying) {
      const calculatedIndex = Math.min(
        screens.length - 1,
        Math.max(0, Math.floor(latest * screens.length))
      );
      if (calculatedIndex !== activeScreenIndex) {
        setActiveScreenIndex(calculatedIndex);
      }
    }
  });

  const scrollToScreenIndex = (index: number) => {
    setActiveScreenIndex(index);
    if (screensTrackRef.current) {
      const rect = screensTrackRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY + rect.top;
      const trackHeight = rect.height - window.innerHeight;
      if (trackHeight > 0) {
        const targetY = scrollTop + (index / (screens.length - 1)) * trackHeight;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  // 12 Edge Cases Matrix
  const edgeCases = [
    { id: "pre-approved", cat: "eligibility", title: "PRE_APPROVED_SANCTION", dot: "bg-emerald-500", desc: "CIBIL > 750. Instant confirmed offer with exact amount, tenure, and EMI. Proceeds directly to Phase 2." },
    { id: "likely-eligible", cat: "eligibility", title: "GREY_ZONE_ESTIMATED", dot: "bg-amber-500", desc: "Moderate CIBIL. Shows estimated range ('₹50K–₹1.5L'). Final amount confirmed after income analysis." },
    { id: "not-eligible", cat: "eligibility", title: "INSTANT_DECLINE_30S", dot: "bg-red-500", desc: "Score below threshold. Clear reason shown with actionable credit recovery tips in under 30 seconds." },
    { id: "digilocker-ok", cat: "verification", title: "DIGILOCKER_AUTOFETCH", dot: "bg-emerald-500", desc: "Government OTP verified. Auto-fetches Aadhaar + PAN records in 20 seconds seamlessly." },
    { id: "digilocker-timeout", cat: "verification", title: "DIGILOCKER_TIMEOUT_OCR", dot: "bg-amber-500", desc: "API connection timeout or user opt-out. Gracefully switches to manual photo/PDF upload with OCR." },
    { id: "aa-linked", cat: "verification", title: "AA_CONSENT_SUCCESS", dot: "bg-emerald-500", desc: "Salary account verified via RBI Account Aggregator framework in 1 tap without uploading statements." },
    { id: "aa-unavailable", cat: "verification", title: "AA_UNAVAILABLE_FALLBACK", dot: "bg-amber-500", desc: "For cooperative/rural banks: upload 3 months' bank statements parsed via DigiTap OCR." },
    { id: "gig-worker", cat: "verification", title: "GIG_WORKER_INVOICE_TRACK", dot: "bg-purple-500", desc: "Alternative income verification through GST returns, ITR, or client invoice summaries." },
    { id: "app-saved", cat: "status", title: "SESSION_SAVED_RESUME", dot: "bg-blue-500", desc: "User exits mid-journey. Progress auto-saved with WhatsApp deep link to resume where they left off." },
    { id: "under-review", cat: "status", title: "PROCESSING_4H_SLA", dot: "bg-blue-500", desc: "Live status tracker with transparent turnaround timeline ('Decision within 4 hours') and SMS alerts." },
    { id: "disbursed", cat: "status", title: "FUNDS_DISBURSED_IMPS", dot: "bg-emerald-500", desc: "E-signed loan agreement verified. Disbursed directly to linked salary account via IMPS/NEFT." },
    { id: "pan-mismatch", cat: "status", title: "NAME_MISMATCH_RESOLUTION", dot: "bg-red-500", desc: "Name discrepancy flagged with specific resolution guidance: 'Update your PAN with NSDL before reapplying.'" },
  ];

  const filteredEdgeCases = edgeCases.filter((ec) =>
    selectedEdgeCaseCategory === "all" ? true : ec.cat === selectedEdgeCaseCategory
  );

  // Auto-play timer for presentation mode
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveScreenIndex((prev) => (prev + 1) % screens.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isAutoPlaying, screens.length]);

  // Keyboard navigation for screens (Left / Right arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeSectionId !== "key-screens" && !isZoomModalOpen) return;
      if (e.key === "ArrowRight") {
        setActiveScreenIndex((prev) => Math.min(screens.length - 1, prev + 1));
      } else if (e.key === "ArrowLeft") {
        setActiveScreenIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === "Escape" && isZoomModalOpen) {
        setIsZoomModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSectionId, isZoomModalOpen, screens.length]);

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

  const handleSimulatePreCheck = () => {
    setSimApiLoading(true);
    setTimeout(() => {
      setSimApiLoading(false);
      setSimPreCheckDone(true);
    }, 1200);
  };

  return (
    <div className="relative h-screen w-screen bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white flex flex-col overflow-hidden">
      {/* ─── FIGMA HIGH-DENSITY DOT GRID BACKGROUND (14px) ─── */}
      <GridBackground gridSize={14} />

      {/* ─── HEADER BAR (UNIFIED DESIGN SYSTEM TOKENS) ─── */}
      <header className="h-14 shrink-0 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between z-40 select-none">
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
          <div className="h-4 w-px bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2.5">
            <img
              src="/case-studies/paisapop-logo-light.png"
              alt="PaisaPop"
              className="h-5 w-auto object-contain"
            />
            <span className="font-mono text-xs text-slate-500 hidden sm:inline">
              <span className="font-bold text-slate-900">PaisaPop</span>
              <span className="mx-1.5 text-slate-300">/</span>
              <span>Consumer Lending 0➔1 Redesign</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs">
          {/* Skim Mode vs Deep Dive Mode Toggle */}
          <div className="flex items-center p-1 bg-slate-100/90 rounded-full border border-slate-200/80 text-xs font-sans font-bold select-none">
            <button
              onClick={() => setReaderMode("skim")}
              className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
                readerMode === "skim"
                  ? "bg-slate-900 text-white shadow-xs font-black"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>Skim Mode (30s)</span>
            </button>
            <button
              onClick={() => setReaderMode("deep")}
              className={`px-3 py-1 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
                readerMode === "deep"
                  ? "bg-slate-900 text-white shadow-xs font-black"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>Deep Dive</span>
            </button>
          </div>

          <a
            href="https://www.figma.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 bg-[#0F172A] hover:bg-[#2563EB] text-white rounded-full font-bold transition-all flex items-center gap-1.5 shadow-2xs active:scale-95 group hidden sm:flex"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span>Figma Prototype</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />
          </a>

          <a
            href="https://www.figma.com/figjam"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 border border-purple-200 bg-purple-50 hover:bg-purple-100 text-purple-900 rounded-full font-bold transition-all flex items-center gap-1.5 shadow-2xs active:scale-95 group hidden sm:flex"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>FigJam Board</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-purple-500 opacity-70 group-hover:opacity-100" />
          </a>

          <button
            onClick={() => scrollToSection("key-screens")}
            className="px-3.5 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-800 rounded-full font-bold transition-all flex items-center gap-1.5 shadow-2xs active:scale-95 hidden md:flex cursor-pointer"
          >
            <span>16 Screens</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* ─── TWO-COLUMN FIXED VIEWPORT LAYOUT ─── */}
      <div className="flex-1 flex overflow-hidden max-w-7xl mx-auto w-full">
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
              <h3 className="font-sans text-sm font-black text-slate-900 tracking-tight">PaisaPop Loan Journey</h3>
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
            <span>PAISAPOP REDESIGN</span>
            <span className="text-emerald-700 font-bold">● V2 PRODUCTION READY</span>
          </div>
        </aside>

        {/* ─────────────────────────────────────────────────────────────
            RIGHT SECTION — THE ONLY SCROLLABLE PANE (OPEN & NON-BOXY)
            ───────────────────────────────────────────────────────────── */}
        <main
          ref={rightPaneRef}
          onScroll={handleRightPaneScroll}
          className={`flex-1 h-full overflow-y-auto px-6 sm:px-12 lg:px-16 py-10 space-y-32 scroll-smooth ${readerMode === "skim" ? "skim-mode-active" : ""}`}
        >
          {/* Skim Mode Active Banner — Ultra-Minimal, Icon-Free, Dismissable */}
          {readerMode === "skim" && !isSkimBannerDismissed && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-4 text-xs font-sans shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span className="font-bold text-slate-900 text-xs">Skim Mode Active (30-Second Visual Summary)</span>
                <span className="hidden sm:inline text-slate-300">·</span>
                <span className="text-slate-500 text-xs">Paragraphs hidden for instant scannability. Showing 3 visual cards, metrics &amp; screens.</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setReaderMode("deep")}
                  className="px-3 py-1.5 bg-slate-900 text-white font-mono text-[11px] font-bold rounded-lg hover:bg-slate-800 transition-all cursor-pointer shadow-2xs whitespace-nowrap"
                >
                  Switch to Deep Dive ➔
                </button>
                <button
                  onClick={() => setIsSkimBannerDismissed(true)}
                  title="Close banner"
                  className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          )}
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
                  <span>CONSUMER LENDING // 6-WEEK SPRINT</span>
                </span>
                <span className="text-slate-400">· PRODUCT DESIGNER · PAISAPOP</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.06]">
                Redesigning the Loan Journey for PaisaPop
              </h1>

              <p className="text-xs font-mono text-slate-400">
                Stakeholders: PM, Credit Risk Lead, Engineering, Compliance Officer
              </p>
            </div>

            {/* ─── RIGHT-SIDE HERO THUMBNAIL & COVER ─── */}
            <div className="relative pt-2">
              <div className="absolute -top-4 right-6 pointer-events-none z-20 hidden sm:block">
                <WashiTape color="pink" rotation={-8} className="w-28 h-7" />
              </div>

              <div className="rounded-2xl overflow-hidden shadow-xs border border-slate-200/80">
                <img
                  src="/case-studies/paisapop-hero-hand.jpg"
                  alt="PaisaPop Loan Journey Redesign — 3D Hand iPhone Mockup"
                  className="w-full h-auto block object-cover"
                />
              </div>
            </div>

            {/* Editorial Opening Statement */}
            <div className="border-l-4 border-[#2563EB] pl-6 py-2 space-y-2">
              <p className="text-xl sm:text-2xl font-serif text-slate-900 leading-relaxed italic">
                &ldquo;A 28-year-old fills out intrusive personal forms asking for his religion, struggles to find utility bills on his phone, and is forced to record a selfie video reading aloud &lsquo;I promise to pay the repayment on due date&rsquo; — all without ever knowing his loan limit. This is the story of how I redesigned PaisaPop to replace humiliation with instant DigiLocker trust and 1-tap Account Aggregator speed.&rdquo;
              </p>
            </div>

            {/* ─── FIGMA PROTOTYPE & FIGJAM DUAL CTA BAR ─── */}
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

          {/* ─── 02. CONTEXT & PERSONA ─── */}
          <motion.section
            id="context"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#2563EB] rounded-full" />
              <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                02 // Context &amp; Borrower Archetypes
              </h2>
            </div>

            <div className="space-y-4 text-base text-slate-700 leading-relaxed">
              <p>
                PaisaPop is an instant credit platform for salaried and self-employed professionals in India — ages 21 to 58, minimum ₹25,000 monthly income. Personal loans from ₹1,000 to ₹5,00,000 disbursed through RBI-regulated NBFC partners.
              </p>
              <p>
                The legacy production flow suffered from a <strong>74% catastrophic drop-off cliff</strong>. Borrowers were asked to surrender sensitive data upfront, select from utility bill dropdowns, and record degrading video pledges before receiving any confirmed offer or interest rate.
              </p>
            </div>

            {/* Borrower Persona Profiles — Clean Open Editorial Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <div className="border-l-2 border-blue-500 pl-5 space-y-2">
                <div className="flex items-center justify-between font-mono text-xs text-blue-600 font-bold">
                  <span>ARCHETYPE 01</span>
                  <span>74% Cliff Victim</span>
                </div>
                <h3 className="font-bold text-base text-slate-900">Abhishek, 28 · Salaried Associate in Pune</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Needs ₹50,000 for unexpected medical bills. Applied from his office desk, but <strong>abandoned on Step 10</strong> when prompted to record a selfie video reading aloud: <em>&ldquo;I promise to pay the repayment on due date.&rdquo;</em>
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px] text-slate-400">
                  <span>Salary: ₹48,000/mo</span>
                  <span>•</span>
                  <span>Need: ₹50K</span>
                  <span>•</span>
                  <span className="text-red-600 font-bold">Blocked by Video Pledge</span>
                </div>
              </div>

              <div className="border-l-2 border-purple-500 pl-5 space-y-2">
                <div className="flex items-center justify-between font-mono text-xs text-purple-600 font-bold">
                  <span>ARCHETYPE 02</span>
                  <span>Gig Economy Earner</span>
                </div>
                <h3 className="font-bold text-base text-slate-900">Priya, 26 · Freelance Designer in Bengaluru</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Needs ₹35,000 for equipment upgrades. Dropped out on Page 2 when the app demanded an <em>official corporate email</em> and asked for her <em>Religion (Hinduism dropdown)</em>.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px] text-slate-400">
                  <span>Income: ₹65,000/mo</span>
                  <span>•</span>
                  <span>Need: ₹35K</span>
                  <span>•</span>
                  <span className="text-purple-600 font-bold">Blocked by Corporate Email</span>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 03. LEGACY PRODUCTION AUDIT (5-PAGE MULTI-SCREEN CAROUSEL) ─── */}
          <motion.section
            id="current-journey"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 pt-8 border-t border-slate-100 relative"
          >
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#EF4444] rounded-full animate-pulse" />
                  <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                    03 // Legacy Production Audit (13 Screens Across 5 Pages)
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-sans">
                  The actual legacy PaisaPop borrower journey audited from production screenshots.
                </p>
              </div>
              <span className="font-mono text-xs text-red-700 font-bold bg-red-50 px-3.5 py-1.5 rounded-full border border-red-200">
                ⚠️ 74% Fatal Drop-Off Funnel
              </span>
            </div>

            {/* Editorial Lead-in */}
            <div className="border-l-4 border-red-500 pl-6 py-1 space-y-1">
              <p className="text-base font-serif text-slate-800 italic leading-relaxed">
                &ldquo;Walking through the old flow revealed why 7 out of 10 users abandoned. It wasn't just friction — it was intrusive demographic questioning, manual utility bill uploads, and a humiliating video pledge that treated borrowers like suspects.&rdquo;
              </p>
            </div>

            {/* 5-Page Interactive Legacy Flow (Open, Non-Boxy Layout) */}
            <div className="space-y-6 pt-2">
              {/* Page Switcher Pill Tabs & Fullscreen Trigger */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="text-[11px] text-slate-400 font-bold px-1 uppercase">Pages:</span>
                  {legacyPages.map((lp, idx) => (
                    <button
                      key={lp.page}
                      onClick={() => setActiveLegacyPageIndex(idx)}
                      className={`px-4 py-1.5 rounded-full transition-all text-xs font-medium flex items-center gap-2 ${
                        activeLegacyPageIndex === idx
                          ? "bg-slate-900 text-white font-bold shadow-sm"
                          : "text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200"
                      }`}
                    >
                      <span>Page 0{lp.page}</span>
                      <span className={`w-1.5 h-1.5 rounded-full ${activeLegacyPageIndex === idx ? "bg-red-400" : "bg-slate-300"}`} />
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setIsLegacyZoomOpen(true)}
                  className="px-4 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-mono font-bold transition-all flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-slate-600" />
                  <span>Inspect Fullscreen</span>
                </button>
              </div>

              {/* Active Page Stage: Open Canvas + Typographic Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left: High-Res Natural PDF Image (No Dark Box Container) */}
                <div className="lg:col-span-7 relative group cursor-pointer" onClick={() => setIsLegacyZoomOpen(true)}>
                  <div className="relative rounded-2xl overflow-hidden shadow-lg ring-1 ring-slate-900/10 bg-white">
                    <img
                      src={legacyPages[activeLegacyPageIndex].image}
                      alt={legacyPages[activeLegacyPageIndex].title}
                      className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />

                    {/* Floating Zoom Action Badge */}
                    <div className="absolute bottom-4 right-4 px-3.5 py-2 bg-slate-900/90 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-md flex items-center gap-1.5 text-xs font-mono font-bold backdrop-blur-sm">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>Click to Enlarge</span>
                    </div>
                  </div>
                </div>

                {/* Right: Clean Typographic Critique (No nested boxes around each bullet) */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 font-bold text-[11px]">
                        {legacyPages[activeLegacyPageIndex].dropRate}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500 font-bold text-xs">{legacyPages[activeLegacyPageIndex].screens}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                      {legacyPages[activeLegacyPageIndex].title}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono">
                      {legacyPages[activeLegacyPageIndex].subtitle}
                    </p>
                  </div>

                  {/* Clean Open Editorial Bullet List */}
                  <div className="space-y-3 pt-2">
                    <span className="font-mono text-[11px] font-bold text-red-900 uppercase block tracking-wider">
                      Critical Friction &amp; UX Anti-Patterns:
                    </span>
                    <ul className="space-y-3 text-xs text-slate-700 font-sans divide-y divide-slate-100">
                      {legacyPages[activeLegacyPageIndex].flaws.map((flaw, fidx) => (
                        <li key={fidx} className="flex items-start gap-3 pt-3 first:pt-0">
                          <span className="w-5 h-5 rounded-full bg-red-50 text-red-600 font-bold flex items-center justify-center shrink-0 text-xs mt-0.5 border border-red-100">
                            ✕
                          </span>
                          <span className="leading-relaxed text-slate-700">{flaw}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Sleek Pagination Controls */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-100 font-mono text-xs">
                    <button
                      onClick={() => setActiveLegacyPageIndex((prev) => Math.max(0, prev - 1))}
                      disabled={activeLegacyPageIndex === 0}
                      className="px-4 py-2 rounded-full bg-slate-100 text-slate-800 hover:bg-slate-200 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      <span>Prev Page</span>
                    </button>

                    <span className="text-slate-400 font-bold">
                      Page {activeLegacyPageIndex + 1} of {legacyPages.length}
                    </span>

                    <button
                      onClick={() => setActiveLegacyPageIndex((prev) => Math.min(legacyPages.length - 1, prev + 1))}
                      disabled={activeLegacyPageIndex === legacyPages.length - 1}
                      className="px-5 py-2 rounded-full bg-slate-900 text-white hover:bg-black disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <span>Next Page</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* FIGJAM BOARD #1: 6 Emotional Sticky Notes */}
            <div className="pt-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  FigJam Board #1 · Borrower Emotional Friction &amp; Anxiety Synthesis
                </span>
                <span className="font-['Caveat'] text-base text-slate-400">
                  (Synthesized from user session recordings) ✦
                </span>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2"
              >
                <StickyNote color="yellow" rotation={-2} title="Page 1: Phone + PAN" content="Demands PAN and terms agreement before disclosing loan limit: 'How much can I even get?' Immediate trust fracture." />
                <StickyNote color="pink" rotation={3} title="Page 2: Religion & Caste" content="Asks for religion ('Hinduism' dropdown) with zero legal justification. Severe privacy anxiety & discrimination fear." />
                <StickyNote color="blue" rotation={-3} title="Page 2: Manual Utility Bills" content="Dropdowns for Gas, Electricity, Water bills. 'I don't have utility bills in my name on my phone!' 42% exit." />
                <StickyNote color="green" rotation={2} title="Page 3: Bank & Corporate Email" content="Demands corporate email, excluding gig economy workers. AA banner placed AFTER manual bank entry." />
                <StickyNote color="purple" rotation={-4} title="Page 4: Video Pledge Script" content="'Hi, Abhishek want to apply for Pay Day toPaisaPop and promise to pay on due date.' Humiliating video pledge causes 74% fatal cliff." />
                <StickyNote color="orange" rotation={3} title="Page 5: 2-3 Hour Opaque Review" content="Static 3-step stepper with no live SLA. Leaves anxious borrowers waiting in limbo with no disbursal access." />
              </motion.div>
            </div>

            {/* Fullscreen Zoom Lightbox Modal for Legacy Pages */}
            <AnimatePresence>
              {isLegacyZoomOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsLegacyZoomOpen(false)}
                  className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                >
                  <motion.div
                    initial={{ scale: 0.92, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.92, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-5xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col items-center space-y-4"
                  >
                    <div className="w-full flex items-center justify-between border-b border-slate-800 pb-3 text-white">
                      <div>
                        <span className="font-mono text-xs text-red-400 font-bold block">
                          Legacy Production Audit · Page {legacyPages[activeLegacyPageIndex].page} of {legacyPages.length}
                        </span>
                        <h4 className="font-bold text-sm">{legacyPages[activeLegacyPageIndex].title}</h4>
                      </div>
                      <button
                        onClick={() => setIsLegacyZoomOpen(false)}
                        className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="max-h-[75vh] overflow-auto rounded-2xl border border-slate-800 bg-black flex justify-center w-full">
                      <img
                        src={legacyPages[activeLegacyPageIndex].image}
                        alt={legacyPages[activeLegacyPageIndex].title}
                        className="max-h-[72vh] w-auto object-contain rounded-xl"
                      />
                    </div>

                    <div className="w-full flex items-center justify-between text-xs font-mono text-slate-400 pt-2">
                      <button
                        onClick={() => setActiveLegacyPageIndex((prev) => Math.max(0, prev - 1))}
                        disabled={activeLegacyPageIndex === 0}
                        className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white disabled:bg-slate-900 disabled:text-slate-600 disabled:cursor-not-allowed flex items-center gap-1.5"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Prev Page</span>
                      </button>

                      <span>Page {activeLegacyPageIndex + 1} of {legacyPages.length} (Press ESC to close)</span>

                      <button
                        onClick={() => setActiveLegacyPageIndex((prev) => Math.min(legacyPages.length - 1, prev + 1))}
                        disabled={activeLegacyPageIndex === legacyPages.length - 1}
                        className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white disabled:bg-slate-900 disabled:text-slate-600 disabled:cursor-not-allowed flex items-center gap-1.5"
                      >
                        <span>Next Page</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* ─── 04. THE NUMBERS & DATA VIZ 2: TIME-TO-COMPLETE WATERFALL ─── */}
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

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-10 gap-x-8">
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-red-600 uppercase block">Abandonment</span>
                <div className="text-5xl font-black text-slate-900 tracking-tight">70%</div>
                <p className="text-xs text-slate-500">7 out of 10 users leave before completing.</p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-red-600 uppercase block">Terms Shown</span>
                <div className="text-5xl font-black text-slate-900 tracking-tight">0</div>
                <p className="text-xs text-slate-500">Screens revealing amount or EMI.</p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-amber-600 uppercase block">Data Extraction</span>
                <div className="text-5xl font-black text-slate-900 tracking-tight">9</div>
                <p className="text-xs text-slate-500">Screens before any loan offer.</p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-blue-600 uppercase block">Timeline</span>
                <div className="text-5xl font-black text-slate-900 tracking-tight">2–3h</div>
                <p className="text-xs text-slate-500">Vague &ldquo;Under review&rdquo; with no SLA.</p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-purple-600 uppercase block">Separate Checks</span>
                <div className="text-5xl font-black text-slate-900 tracking-tight">5</div>
                <p className="text-xs text-slate-500">PAN, Aadhaar, eKYC, docs, selfie.</p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-slate-500 uppercase block">Trust Signals</span>
                <div className="text-5xl font-black text-slate-900 tracking-tight">0</div>
                <p className="text-xs text-slate-500">No encryption badges or disclosures.</p>
              </div>
            </div>

            {/* Time-To-Complete Waterfall Bar Comparison */}
            <div className="pt-8 border-t border-slate-100 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  <span>Data Viz · User Time Spent Breakdown</span>
                </span>
                <span className="text-xs font-mono text-emerald-600 font-bold">-78% Time Saved</span>
              </div>

              <div className="space-y-4 text-xs font-mono">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-slate-600">
                    <span className="font-bold text-red-600">Legacy Flow Total: 14m 30s</span>
                    <span>High Cognitive Load</span>
                  </div>
                  <div className="h-6 bg-slate-100 rounded-xl overflow-hidden flex text-[10px] text-white font-bold text-center leading-6">
                    <div className="bg-red-400 w-[45%]">Doc Uploads (6.5m)</div>
                    <div className="bg-amber-500 w-[25%]">Forms (3.5m)</div>
                    <div className="bg-purple-500 w-[20%]">Video Selfie (3m)</div>
                    <div className="bg-slate-400 w-[10%]">Legal (1.3m)</div>
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-slate-600">
                    <span className="font-bold text-emerald-700">Redesigned Flow Total: 3m 15s ✨</span>
                    <span>Automated &amp; Instant</span>
                  </div>
                  <div className="h-6 bg-slate-100 rounded-xl overflow-hidden flex text-[10px] text-white font-bold text-center leading-6">
                    <div className="bg-blue-600 w-[25%]">Pre-Check (30s)</div>
                    <div className="bg-emerald-600 w-[30%]">Deal Select (45s)</div>
                    <div className="bg-purple-600 w-[25%]">DigiLocker (20s)</div>
                    <div className="bg-teal-600 w-[20%]">E-Sign (1.6m)</div>
                  </div>
                </div>
              </div>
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

          {/* ─── 06. RESEARCH & FIGJAM BOARD 2 ─── */}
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
                06 // Competitor Research (5 Apps Teardown)
              </h2>
            </div>

            <p className="text-base text-slate-700 leading-relaxed">
              I downloaded every lending app in India. Used NotebookLM to synthesize findings across all five apps, and ChatGPT to stress-test the competitive framing: <em>who shows the deal first?</em>
            </p>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2"
            >
              <StickyNote color="yellow" rotation={-2} title="Slice (Benchmark)" content="Aadhaar-based DigiLocker auto-fetch. 20-second KYC. Gold standard for frictionless verification in India." />
              <StickyNote color="pink" rotation={3} title="KreditBee (Permissions)" content="Front-loads intrusive device permissions (SMS, contacts, location) upfront. Creates instant data anxiety." />
              <StickyNote color="blue" rotation={-3} title="Navi (Speed Promise)" content="Paperless 20-minute disbursal. But strict permissions and hard-blocks users when real-time parsing fails." />
              <StickyNote color="green" rotation={2} title="Upwards (Reference Fear)" content="Mandates 2 physical references BEFORE showing eligibility. High drop-offs due to debt collection harassment fear." />
              <StickyNote color="purple" rotation={-4} title="ZipLoan (Anti-Pattern)" content="Requires PDF uploads. When OCR fails, sends physical reps to collect paper docs at doorstep." />
              <StickyNote color="orange" rotation={3} title="The Shared Blindspot" content="Every app except Slice asked for data before showing the deal. That gap became our core thesis." />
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
                    <th className="pb-3">Slice</th>
                    <th className="pb-3">KreditBee</th>
                    <th className="pb-3">Navi</th>
                    <th className="pb-3">Upwards</th>
                    <th className="pb-3 text-emerald-700 font-bold">PaisaPop (Redesign)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {[
                    { cap: "Upfront eligibility check", s: "Partial", k: "Missing", n: "Partial", u: "Missing", p: "Full" },
                    { cap: "Loan amount shown before KYC", s: "Full", k: "Missing", n: "Missing", u: "Missing", p: "Full" },
                    { cap: "DigiLocker auto-fetch KYC", s: "Full", k: "Missing", n: "Partial", u: "Missing", p: "Full" },
                    { cap: "Trust signals at data collection", s: "Partial", k: "Partial", n: "Missing", u: "Missing", p: "Full" },
                    { cap: "Context for invasive questions", s: "Missing", k: "Missing", n: "Missing", u: "Missing", p: "Full" },
                    { cap: "Gig worker / freelancer support", s: "Full", k: "Missing", n: "Missing", u: "Missing", p: "Full" },
                  ].map((row, i) => (
                    <tr key={i} className="py-2.5">
                      <td className="py-3 font-semibold text-slate-900">{row.cap}</td>
                      <td className="py-3">{row.s}</td>
                      <td className="py-3 text-red-600">{row.k}</td>
                      <td className="py-3">{row.n}</td>
                      <td className="py-3 text-red-600">{row.u}</td>
                      <td className="py-3 font-bold text-emerald-700">{row.p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>

          {/* ─── 08. INSIGHTS: THE THESIS ─── */}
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
                &ldquo;Show the deal before asking for the data.&rdquo;
              </h3>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                Users weren&apos;t abandoning because the form was too long. They abandoned because <strong>the app never showed them what they were signing up for</strong>.
              </p>
            </div>
          </motion.section>

          {/* ─── 09. HMW FIGJAM BOARD 3 ─── */}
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
              <StickyNote color="yellow" rotation={-2} title="HMW #1: Deal First" content="How might we help users know if this loan is worth pursuing before they invest effort?" />
              <StickyNote color="pink" rotation={3} title="HMW #2: Sensitive Data" content="How might we make sensitive data requests feel purposeful and under user control?" />
              <StickyNote color="blue" rotation={-3} title="HMW #3: Coherent Path" content="How might we make verification feel like one coherent path instead of repeated checks?" />
              <StickyNote color="green" rotation={2} title="HMW #4: Just-In-Time" content="How might we ask for information at the moment it becomes necessary — and defer the rest?" />
              <StickyNote color="purple" rotation={-4} title="HMW #5: Leverage APIs" content="How might we reduce manual user work by leveraging DigiLocker & Account Aggregator?" />
              <StickyNote color="orange" rotation={3} title="HMW #6: Forward Momentum" content="How might we make each step feel like moving closer to the loan — not further from it?" />
            </motion.div>
          </motion.section>

          {/* ─── 10. VERIFICATION STRATEGY & FLOW CHART: DECISION TREE ─── */}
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

            {/* Decision Tree Branching Simulator */}
            <div className="py-4 space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Branching Logic Simulator
                </span>
                <div className="flex items-center gap-2 font-mono text-xs">
                  <button
                    onClick={() => setActiveDecisionPath("pre-approved")}
                    className={`px-3 py-1 rounded-full transition-all ${
                      activeDecisionPath === "pre-approved" ? "bg-emerald-600 text-white font-bold" : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    Path A: Pre-Approved (&gt;750)
                  </button>
                  <button
                    onClick={() => setActiveDecisionPath("grey-zone")}
                    className={`px-3 py-1 rounded-full transition-all ${
                      activeDecisionPath === "grey-zone" ? "bg-amber-600 text-white font-bold" : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    Path B: Grey-Zone
                  </button>
                  <button
                    onClick={() => setActiveDecisionPath("decline")}
                    className={`px-3 py-1 rounded-full transition-all ${
                      activeDecisionPath === "decline" ? "bg-red-600 text-white font-bold" : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    Path C: Fast Rejection
                  </button>
                </div>
              </div>

              {/* Node Diagram */}
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <strong className="text-slate-900">Step 1: Phone + PAN Bureau Check (30s API)</strong>
                  <span className="text-slate-400">Score &gt; 750 / 650–750 / &lt; 650</span>
                </div>

                {activeDecisionPath === "pre-approved" && (
                  <div className="pl-4 border-l-2 border-emerald-500 space-y-1 text-emerald-950 font-sans text-xs">
                    <strong className="font-bold font-mono text-emerald-800 uppercase block">Path A (Pre-Approved):</strong>
                    <p>Reveals exact sanctioned ₹1.5L loan offer and EMI slider on Screen 2. Proceeds to DigiLocker 20s auto-fetch.</p>
                  </div>
                )}

                {activeDecisionPath === "grey-zone" && (
                  <div className="pl-4 border-l-2 border-amber-500 space-y-1 text-amber-950 font-sans text-xs">
                    <strong className="font-bold font-mono text-amber-800 uppercase block">Path B (Grey-Zone):</strong>
                    <p>Shows estimated range (&ldquo;₹50k–₹1.5L&rdquo;). Final terms unlocked upon Account Aggregator income analysis.</p>
                  </div>
                )}

                {activeDecisionPath === "decline" && (
                  <div className="pl-4 border-l-2 border-red-500 space-y-1 text-red-950 font-sans text-xs">
                    <strong className="font-bold font-mono text-red-800 uppercase block">Path C (Fast Rejection):</strong>
                    <p>Zero data extraction. Transparent 30s rejection banner with 3 actionable credit score repair suggestions.</p>
                  </div>
                )}
              </div>
            </div>

            {/* FIGJAM BOARD #4: 2x2 Decision Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <StickyNote color="yellow" rotation={-2} title="Sensitive, User Provides" content="Bank Account Choice — User selects account. Meaningful consent. Security context explained upfront." />
              <StickyNote color="green" rotation={3} title="Sensitive, Auto-Verified" content="Aadhaar + PAN + Income — Auto-fetched via DigiLocker & Account Aggregator in 20s. 5 checks ➔ 2." />
              <StickyNote color="blue" rotation={-3} title="Low Sensitivity, User Provides" content="Employment Type — Salaried, self-employed, freelancer. Fast selection that determines the verification track." />
              <StickyNote color="pink" rotation={2} title="Low Sensitivity, Automated" content="Pre-Check — Phone + PAN ➔ instant CIBIL check. Shows 'You may qualify for ₹1.5L' before banking data." />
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
                { id: "P01", title: "Show the deal before asking for data", trace: "0 of 9 screens show terms; 70% drop-off" },
                { id: "P02", title: "Verify identity once, intelligently", trace: "5 separate checks; video selfie drop-off spike" },
                { id: "P03", title: "Every question needs a reason", trace: "Zero context on religion/work email in legacy flow" },
                { id: "P04", title: "Reduce proof burden via automation", trace: "Manual upload confusion vs Slice DigiLocker auto-fetch" },
                { id: "P05", title: "Make progress visible and honest", trace: "No progress bar; '2–3 hours' vague reassurance" },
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
                <p className="text-slate-600 leading-relaxed">
                  Upfront eligibility check, Screen 2 loan offer, DigiLocker auto-fetch, progress indicator.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold text-blue-800 uppercase block">Should Have (Shipped)</span>
                <p className="text-slate-600 leading-relaxed">
                  Account Aggregator income verification, gig worker track, front-loaded identity, application save.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold text-amber-800 uppercase block">Could Have (Roadmap)</span>
                <p className="text-slate-600 leading-relaxed">
                  Landing page EMI calculator, multi-language (Hindi, Tamil), WhatsApp status updates.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold text-red-800 uppercase block">Won&apos;t Have (This Sprint)</span>
                <p className="text-slate-600 leading-relaxed">
                  AI spending predictions, in-app video KYC (relies on DigiLocker).
                </p>
              </div>
            </div>
          </motion.section>

          {/* ─── 13. 3 STRUCTURAL FLOWS & FIGJAM BOARD 6 ─── */}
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
                13 // 3 Structural Flows Explored
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              <StickyNote color="yellow" rotation={-2} title="Direction A: Linear" content="Upfront eligibility, but still 7+ screens after offer. Verification still feels long." />
              <StickyNote color="pink" rotation={3} title="Direction B: Modular" content="Skip-ahead sections in any order. High cognitive load: 'What should I do first?'" />
              <StickyNote color="blue" rotation={-3} title="Direction C: Two-Phase (Winner)" content="Phase 1: Quick Check (2 screens). Phase 2: Full Verification (3 screens). 9 ➔ 5 screens." />
            </div>
          </motion.section>

          {/* ─── 14. DESIGN SYSTEM & COMPONENT TOKENS ─── */}
          <motion.section
            id="design-system"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-10 pt-8 border-t border-slate-100 relative"
          >
            {/* Header with Living Canvas Aesthetic */}
            {/* Header with Living Canvas Aesthetic */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#E11D48] rounded-full animate-pulse" />
                  <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                    14 // Visual System, Color Chemistry &amp; Component Architecture
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-sans">
                  The mathematical design tokens and living component atoms driving PaisaPop.
                </p>
              </div>
              <span className="font-mono text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-100 self-start sm:self-auto">
                ✓ WCAG 2.1 AA Compliant
              </span>
            </div>

            {/* Strategic Color Psychology & 60-30-10 Distribution — Clean Open Editorial Columns (Zero Boxes) */}
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider block">
                Strategic Color Physics // Intent, Distribution &amp; Psychological Guardrails
              </span>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs font-sans">
                {/* 1. Primary Pink / Crimson (<10%) */}
                <div className="border-l-2 border-rose-500 pl-4 space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs text-rose-700 font-bold">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#D83A61]" />
                      <span>ACTION ANCHOR</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[10px] font-mono">
                      &lt;10% DENSITY
                    </span>
                  </div>

                  <h4 className="text-base font-black text-slate-900 tracking-tight">
                    Primary Crimson Rose (`#D83A61`)
                  </h4>

                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    <strong>Strict Design Rule:</strong> Reserved <em>exclusively</em> for forward-progression CTAs (e.g. <em>&ldquo;Get Started&rdquo;</em>, <em>&ldquo;Verify OTP&rdquo;</em>, <em>&ldquo;Accept Offer&rdquo;</em>), active toggles, and critical amount highlights.
                  </p>

                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-700 leading-snug">
                    <strong>Why:</strong> Keeping high-chroma pink under 10% prevents cognitive fatigue and guarantees zero user hesitation on the next required action.
                  </div>
                </div>

                {/* 2. Deep Slate Navy (~30%) */}
                <div className="border-l-2 border-indigo-500 pl-4 space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs text-indigo-700 font-bold">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#0D0F2C]" />
                      <span>INSTITUTIONAL TRUST</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900 text-[10px] font-mono">
                      ~30% DENSITY
                    </span>
                  </div>

                  <h4 className="text-base font-black text-slate-900 tracking-tight">
                    Deep Slate Navy (`#0D0F2C`)
                  </h4>

                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    <strong>Strict Design Rule:</strong> Anchors structural headers, loan limit banners, CIBIL score gauges, security trust badges, and RBI compliance marks.
                  </p>

                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-700 leading-snug">
                    <strong>Why:</strong> Displaces predatory loan anxiety by projecting the calm authority, safety, and legitimacy of an RBI-regulated financial institution.
                  </div>
                </div>

                {/* 3. Neutral Canvas (~60%) */}
                <div className="border-l-2 border-slate-400 pl-4 space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-700 font-bold">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#6B7280]" />
                      <span>SURFACE &amp; HIERARCHY</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 text-[10px] font-mono">
                      ~60% DENSITY
                    </span>
                  </div>

                  <h4 className="text-base font-black text-slate-900 tracking-tight">
                    Neutral Grey (`50–900`)
                  </h4>

                  <p className="text-slate-600 leading-relaxed text-[11px]">
                    <strong>Strict Design Rule:</strong> 10 discrete steps from `#F9FAFB` (canvas) to `#111827` (bold typography), input outlines (`#D1D5DB`), and secondary labels (`#6B7280`).
                  </p>

                  <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-700 leading-snug">
                    <strong>Why:</strong> Ensures effortless scannability of complex numbers (EMIs, dates, tenures) on 360px mobile screens without harsh eye strain.
                  </div>
                </div>
              </div>
            </div>

            {/* Brand Architecture & Official Logo Specimen — Clean Open Editorial Canvas */}
            <div className="space-y-6 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-600" />
                    <span className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                      Brand Architecture // PaisaPop Logomark Geometry
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-sans">
                    Streamlined dual-fin speed monogram paired with geometric modern typography.
                  </p>
                </div>
                <span className="font-mono text-[11px] font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full self-start sm:self-auto border border-indigo-100">
                  Official Brand Identity
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Dark Canvas Brandmark */}
                <div className="p-8 rounded-3xl bg-[#0D0F2C] text-white flex flex-col justify-between space-y-8 shadow-sm">
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span>DARK CANVAS (INSTITUTIONAL TRUST)</span>
                    <span className="text-emerald-400 font-bold">#0D0F2C</span>
                  </div>
                  <div className="py-6 flex justify-center items-center">
                    <img
                      src="/case-studies/paisapop-logo-dark.png"
                      alt="PaisaPop Dark Logo"
                      className="h-10 sm:h-12 w-auto object-contain"
                    />
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    Used on hero cards, loan sanction banners, and security screens to project institutional stability and NBFC authority.
                  </p>
                </div>

                {/* Light Canvas Brandmark */}
                <div className="p-8 rounded-3xl bg-slate-50 flex flex-col justify-between space-y-8 border border-slate-200/80 shadow-2xs">
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                    <span>LIGHT CANVAS (ONBOARDING &amp; FORMS)</span>
                    <span className="text-rose-600 font-bold">#FFFFFF</span>
                  </div>
                  <div className="py-6 flex justify-center items-center">
                    <img
                      src="/case-studies/paisapop-logo-light.png"
                      alt="PaisaPop Light Logo"
                      className="h-10 sm:h-12 w-auto object-contain"
                    />
                  </div>
                  <p className="text-xs text-slate-600 font-sans leading-relaxed">
                    Used across daytime application forms, OTP sheets, and document consent gateways to maximize contrast and clarity.
                  </p>
                </div>
              </div>

              {/* Brand Geometry & Chromatic Notes — Open Rows */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 text-xs">
                <div className="border-l-2 border-rose-500 pl-3 space-y-1">
                  <span className="font-mono text-[10px] text-rose-700 font-bold uppercase block">Primary Crimson (#D83A61)</span>
                  <p className="text-slate-600 leading-snug">The top speed fin represents dynamic forward momentum and instant loan approval.</p>
                </div>
                <div className="border-l-2 border-amber-500 pl-3 space-y-1">
                  <span className="font-mono text-[10px] text-amber-700 font-bold uppercase block">Secondary Amber (#F59E0B)</span>
                  <p className="text-slate-600 leading-snug">The central core bar represents liquidity and instant cash disbursement.</p>
                </div>
                <div className="border-l-2 border-[#0D0F2C] pl-3 space-y-1">
                  <span className="font-mono text-[10px] text-slate-900 font-bold uppercase block">Deep Slate Navy (#0D0F2C)</span>
                  <p className="text-slate-600 leading-snug">The wordmark anchors regulatory compliance and RBI-licensed security.</p>
                </div>
              </div>
            </div>

            {/* Part 1: Color Palette Token System — All 3 Scales Fitted Across Full Width (Zero Scrollbar) */}
            <div className="space-y-12 py-8 border-t border-slate-100">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                    <h3 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                      Part 1 // Design Tokens &amp; Non-Linear Luminance Scales (32 Token System)
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 font-sans">
                    Complete systematic color token architecture with WCAG 2.1 AA compliant contrast ratios.
                  </p>
                </div>
                <span className="font-mono text-[11px] font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
                  ✓ WCAG AA 4.8:1 Verified
                </span>
              </div>

              {/* 1. Primary Crimson / Rose Scale (11 Swatches Fitted 100% Width) */}
              <div className="py-6 space-y-4 border-b border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D83A61]" />
                    <span className="font-bold text-slate-900 text-sm">Primary Crimson / Rose Scale</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-rose-600 font-medium">Action Anchor (&lt;10%)</span>
                  </div>
                  <span className="text-slate-400 text-[11px]">Key Token: Rose/500 (`#D83A61`)</span>
                </div>

                <div className="grid grid-cols-11 gap-1.5 sm:gap-2.5 w-full pt-1">
                  {[
                    { step: "50", hex: "#FDF2F5", text: "text-slate-800" },
                    { step: "100", hex: "#FBE4EC", text: "text-slate-800" },
                    { step: "200", hex: "#F7C9D9", text: "text-slate-800" },
                    { step: "300", hex: "#F19EB8", text: "text-slate-800" },
                    { step: "400", hex: "#E66E91", text: "text-white" },
                    { step: "500", hex: "#D83A61", text: "text-white", locked: true },
                    { step: "600", hex: "#C02652", text: "text-white" },
                    { step: "700", hex: "#A01B42", text: "text-white" },
                    { step: "800", hex: "#821737", text: "text-white" },
                    { step: "900", hex: "#6B1730", text: "text-white" },
                    { step: "950", hex: "#420718", text: "text-white" },
                  ].map((s) => (
                    <div key={s.step} className="w-full space-y-1.5 text-center group cursor-pointer">
                      <div
                        className={`h-16 sm:h-20 w-full rounded-xl sm:rounded-2xl flex flex-col justify-between p-1.5 sm:p-2 shadow-2xs relative transition-all group-hover:-translate-y-1 group-hover:shadow-md ${
                          s.locked ? "ring-2 ring-slate-900 ring-offset-2 scale-105" : ""
                        }`}
                        style={{ backgroundColor: s.hex }}
                      >
                        <div className="flex justify-between items-start">
                          {s.locked ? <span className="text-[9px] sm:text-[11px]">🔒</span> : <span />}
                        </div>
                        <span className={`font-mono text-[9px] sm:text-xs font-bold ${s.text}`}>{s.step}</span>
                      </div>
                      <span className="font-mono text-[8px] sm:text-[10px] text-slate-500 block truncate">{s.hex}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Deep Slate Navy Scale (11 Swatches Fitted 100% Width) */}
              <div className="py-6 space-y-4 border-b border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0D0F2C]" />
                    <span className="font-bold text-slate-900 text-sm">Lavender &amp; Deep Slate Navy Scale</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-indigo-600 font-medium">Institutional Trust (~30%)</span>
                  </div>
                  <span className="text-slate-400 text-[11px]">Key Token: Navy/950 (`#0D0F2C`)</span>
                </div>

                <div className="grid grid-cols-11 gap-1.5 sm:gap-2.5 w-full pt-1">
                  {[
                    { step: "50", hex: "#F0F2FA", text: "text-slate-800" },
                    { step: "100", hex: "#E2E6F5", text: "text-slate-800" },
                    { step: "200", hex: "#C7CEEB", text: "text-slate-800" },
                    { step: "300", hex: "#A1ADDC", text: "text-slate-800" },
                    { step: "400", hex: "#7484C9", text: "text-white" },
                    { step: "500", hex: "#5263B6", text: "text-white" },
                    { step: "600", hex: "#3E4CA0", text: "text-white" },
                    { step: "700", hex: "#323D83", text: "text-white" },
                    { step: "800", hex: "#262E63", text: "text-white" },
                    { step: "900", hex: "#171E47", text: "text-white" },
                    { step: "950", hex: "#0D0F2C", text: "text-white", locked: true },
                  ].map((s) => (
                    <div key={s.step} className="w-full space-y-1.5 text-center group cursor-pointer">
                      <div
                        className={`h-16 sm:h-20 w-full rounded-xl sm:rounded-2xl flex flex-col justify-between p-1.5 sm:p-2 shadow-2xs relative transition-all group-hover:-translate-y-1 group-hover:shadow-md ${
                          s.locked ? "ring-2 ring-slate-900 ring-offset-2 scale-105" : ""
                        }`}
                        style={{ backgroundColor: s.hex }}
                      >
                        <div className="flex justify-between items-start">
                          {s.locked ? <span className="text-[9px] sm:text-[11px]">🔒</span> : <span />}
                        </div>
                        <span className={`font-mono text-[9px] sm:text-xs font-bold ${s.text}`}>{s.step}</span>
                      </div>
                      <span className="font-mono text-[8px] sm:text-[10px] text-slate-500 block truncate">{s.hex}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Neutral Grey Scale (10 Swatches Fitted 100% Width) */}
              <div className="py-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6B7280]" />
                    <span className="font-bold text-slate-900 text-sm">Neutral Grey</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-600 font-medium">Surface &amp; Text (~60%)</span>
                  </div>
                  <span className="text-slate-400 text-[11px]">Neutral/50 to Neutral/900</span>
                </div>

                <div className="grid grid-cols-10 gap-1.5 sm:gap-2.5 w-full pt-1">
                  {[
                    { step: "50", hex: "#F9FAFB", text: "text-slate-800" },
                    { step: "100", hex: "#F3F4F6", text: "text-slate-800" },
                    { step: "200", hex: "#E5E7EB", text: "text-slate-800" },
                    { step: "300", hex: "#D1D5DB", text: "text-slate-800" },
                    { step: "400", hex: "#9CA3AF", text: "text-slate-800" },
                    { step: "500", hex: "#6B7280", text: "text-white" },
                    { step: "600", hex: "#4B5563", text: "text-white" },
                    { step: "700", hex: "#374151", text: "text-white" },
                    { step: "800", hex: "#1F2937", text: "text-white" },
                    { step: "900", hex: "#111827", text: "text-white", locked: true },
                  ].map((s) => (
                    <div key={s.step} className="w-full space-y-1.5 text-center group cursor-pointer">
                      <div
                        className={`h-16 sm:h-20 w-full rounded-xl sm:rounded-2xl flex flex-col justify-between p-1.5 sm:p-2 shadow-2xs relative transition-all group-hover:-translate-y-1 group-hover:shadow-md border border-slate-200/60 ${
                          s.locked ? "ring-2 ring-slate-900 ring-offset-2 scale-105" : ""
                        }`}
                        style={{ backgroundColor: s.hex }}
                      >
                        <div className="flex justify-between items-start">
                          {s.locked ? <span className="text-[9px] sm:text-[11px]">🔒</span> : <span />}
                        </div>
                        <span className={`font-mono text-[9px] sm:text-xs font-bold ${s.text}`}>{s.step}</span>
                      </div>
                      <span className="font-mono text-[8px] sm:text-[10px] text-slate-500 block truncate">{s.hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Figma Variables & Design Token Engineering Specimen — Clean Open Editorial Canvas */}
            <div className="space-y-6 pt-4 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-600" />
                    <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Figma Variables // Systematic Token Architecture &amp; Scale Mapping
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 font-sans">
                    82 Color Styles across 8 semantic groups &amp; 10 Typography Variables engineered directly inside Figma.
                  </p>
                </div>
                <span className="font-mono text-[11px] font-bold text-indigo-700 bg-indigo-50 px-3.5 py-1 rounded-full border border-indigo-100 self-start sm:self-auto">
                  ❖ Figma Native Variables
                </span>
              </div>

              {/* Two-Column Showcase: Actual Figma Variables Panel + Technical Architecture */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left: Authentic Figma Screenshot Container */}
                <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm bg-slate-900 group">
                  <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700 font-mono text-[10px] text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                      <span className="text-slate-200">Figma Local Variables Panel · Collections</span>
                    </div>
                    <span>82 Colors · 10 Scales</span>
                  </div>
                  <div className="p-1 bg-slate-900">
                    <img
                      src="/case-studies/figma-variables-tokens.png"
                      alt="Figma Variables Token Architecture"
                      className="w-full h-auto rounded-xl object-cover group-hover:scale-[1.01] transition-transform"
                    />
                  </div>
                </div>

                {/* Right: Token Engineering Breakdown — Open Editorial Rows */}
                <div className="lg:col-span-5 space-y-4 text-xs font-sans">
                  <div className="border-l-2 border-indigo-500 pl-4 space-y-1">
                    <div className="flex items-center justify-between font-mono text-[10px] text-indigo-700 font-bold uppercase">
                      <span>Semantic Groupings</span>
                      <span>8 Collections</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-[11px]">
                      Organized into strict operational token buckets: <code>Primary</code> (10), <code>Pink</code> (10), <code>Neutral</code> (10), <code>Info</code> (10), <code>Success</code> (10), <code>Warning</code> (10), and <code>Destructive</code> (10).
                    </p>
                  </div>

                  <div className="border-l-2 border-emerald-500 pl-4 space-y-1">
                    <div className="flex items-center justify-between font-mono text-[10px] text-emerald-700 font-bold uppercase">
                      <span>10-Step Numerical Scales</span>
                      <span>50 ➔ 900</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-[11px]">
                      Every color family is mapped systematically from step <code>50</code> (light surface fill) through <code>500</code> (primary action anchor) to <code>900</code> (maximum contrast text).
                    </p>
                  </div>

                  <div className="border-l-2 border-rose-500 pl-4 space-y-1">
                    <div className="flex items-center justify-between font-mono text-[10px] text-rose-700 font-bold uppercase">
                      <span>Design-to-Code Parity</span>
                      <span>Tailwind &amp; CSS Tokens</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-[11px]">
                      Enables seamless 1:1 handoff with frontend engineers via token alias resolution, ensuring instant theme swapping and zero design debt.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Part 2: Typography Architecture — Open Editorial Canvas (Zero Boxes) */}
            <div className="space-y-6 pt-4 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-600" />
                    <span className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                      Part 2 // Typography Architecture: Figtree Geometric Scale
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-sans">
                    Standardized across 6 optical sizes (12, 14, 16, 23, 28, 32px) and 3 core weights.
                  </p>
                </div>

                {/* Individual Pill Weight Selector (No outer capsule) */}
                <div className="flex items-center gap-1.5 font-mono text-xs">
                  {(["regular", "medium", "semibold"] as const).map((w) => (
                    <button
                      key={w}
                      onClick={() => setFigtreeWeight(w)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        figtreeWeight === w
                          ? "bg-slate-900 text-white font-bold shadow-xs"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                      }`}
                    >
                      {w === "regular" ? "Regular 400" : w === "medium" ? "Medium 500" : "SemiBold 600"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Free-Flowing Editorial Type Specimen (Open Lines, Zero Box Wrapping) */}
              <div className="space-y-6 divide-y divide-slate-100">
                {[
                  {
                    size: "32px",
                    px: 32,
                    role: "Hero Headlines & Loan Limit Banners",
                    sample: "Loans up to ₹5,00,000",
                    annotation: "Primary conversion hero banner",
                  },
                  {
                    size: "28px",
                    px: 28,
                    role: "Screen Headers & Step Gateway Titles",
                    sample: "Verify your salary account",
                    annotation: "Clear step onboarding anchor",
                  },
                  {
                    size: "23px",
                    px: 23,
                    role: "Sub-Headlines & Modal Sheet Titles",
                    sample: "Let’s start with your mobile number",
                    annotation: "Bottom sheet & dialog titles",
                  },
                  {
                    size: "16px",
                    px: 16,
                    role: "Primary Body & Button Labels",
                    sample: "We’ll securely fetch your account details through Account Aggregator.",
                    annotation: "Primary reading & CTA buttons",
                  },
                  {
                    size: "14px",
                    px: 14,
                    role: "Secondary Body & Form Labels",
                    sample: "Enter your mobile number to check your instant loan eligibility.",
                    annotation: "Input labels & helper text",
                  },
                  {
                    size: "12px",
                    px: 12,
                    role: "Captions, Badges & Microcopy",
                    sample: "100% Secure Process · Powered by DigiTap (RBI licensed AA)",
                    annotation: "Regulatory trust badges",
                  },
                ].map((t) => (
                  <div key={t.size} className="pt-5 first:pt-0 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-full text-[11px]">
                          {t.size}
                        </span>
                        <span className="text-slate-700 font-sans font-semibold">{t.role}</span>
                      </div>
                      <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                        {t.annotation}
                      </span>
                    </div>
                    <div
                      className="text-slate-900 transition-all tracking-tight leading-snug"
                      style={{
                        fontFamily: "'Figtree', sans-serif",
                        fontSize: `${t.px}px`,
                        fontWeight: figtreeWeight === "regular" ? 400 : figtreeWeight === "medium" ? 500 : 600,
                      }}
                    >
                      {t.sample}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Part 3: Interactive Component Atoms Sandbox — Clean Open Editorial Canvas */}
            <div className="space-y-6 pt-4 border-t border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                      Part 3 // Interactive Component Atoms Sandbox
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-sans">
                    Tactile button physics, segmented OTP inputs, selection chips, and telemetry badges.
                  </p>
                </div>

                {/* Individual Pill Tab Selector (Single Line, Zero Deformed Capsule) */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                  {(["buttons", "inputs", "chips", "telemetry"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveComponentTab(tab)}
                      className={`px-3 py-1 rounded-full text-xs font-mono font-medium transition-all shrink-0 ${
                        activeComponentTab === tab
                          ? "bg-slate-900 text-white font-bold shadow-xs"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                      }`}
                    >
                      {tab === "buttons" ? "CTAs & Buttons" : tab === "inputs" ? "Inputs & OTP" : tab === "chips" ? "Chips & Radios" : "Telemetry & Gauges"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Free-Floating Component Showcase (Zero Outer Box Wrapping) */}
              <div className="pt-2">
                {activeComponentTab === "buttons" && (
                  <div className="space-y-6">
                    <div className="space-y-1 border-l-2 border-rose-500 pl-3">
                      <h4 className="font-bold text-sm text-slate-900 font-sans">Tactile Button Physics</h4>
                      <p className="text-xs text-slate-500 font-sans">Every button features 2px active compression (`scale: 0.98`), spring transitions, and dual-channel feedback.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center pt-2">
                      {/* Primary CTA */}
                      <div className="space-y-2 text-center">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">Primary Action Pill</span>
                        <button className="w-full py-3 px-5 bg-[#D83A61] hover:bg-[#C02652] active:scale-[0.98] text-white font-bold rounded-full text-xs transition-all shadow-sm flex items-center justify-center gap-2 group">
                          <span>Continue ➔</span>
                        </button>
                        <span className="text-[9px] font-mono text-slate-400 block">bg-[#D83A61] · text-white</span>
                      </div>

                      {/* Interactive Trigger Testing */}
                      <div className="space-y-2 text-center">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">Async Loading State</span>
                        <button
                          onClick={() => {
                            setDemoBtnLoading(true);
                            setTimeout(() => setDemoBtnLoading(false), 2000);
                          }}
                          className="w-full py-3 px-5 bg-[#D83A61] text-white font-bold rounded-full text-xs transition-all shadow-sm flex items-center justify-center gap-2"
                        >
                          {demoBtnLoading ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin text-white" />
                              <span>Verifying...</span>
                            </>
                          ) : (
                            <span>Test Loading State</span>
                          )}
                        </button>
                        <span className="text-[9px] font-mono text-slate-400 block">Click to test 2s state</span>
                      </div>

                      {/* Secondary / Help Pill */}
                      <div className="space-y-2 text-center">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">Contextual Help Pill</span>
                        <button className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-900 text-slate-200 rounded-full text-xs font-mono transition-all flex items-center justify-center gap-1.5">
                          <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                          <span>? Help</span>
                        </button>
                        <span className="text-[9px] font-mono text-slate-400 block">Header Help Action</span>
                      </div>

                      {/* Disabled State */}
                      <div className="space-y-2 text-center">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">Disabled Form State</span>
                        <button disabled className="w-full py-3 px-5 bg-slate-100 text-slate-400 font-bold rounded-full text-xs cursor-not-allowed">
                          Continue
                        </button>
                        <span className="text-[9px] font-mono text-slate-400 block">bg-slate-100 · disabled</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeComponentTab === "inputs" && (
                  <div className="space-y-6">
                    <div className="space-y-1 border-l-2 border-rose-500 pl-3">
                      <h4 className="font-bold text-sm text-slate-900 font-sans">Form Inputs &amp; OTP Anatomy</h4>
                      <p className="text-xs text-slate-500 font-sans">Segmented 6-digit OTP with auto-focus and +91 fixed country prefix.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start pt-2">
                      {/* 6-Box OTP Input */}
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">6-Digit Auto-Focus OTP</span>
                        <div className="flex gap-1.5 justify-center">
                          {demoOtpDigits.map((digit, idx) => (
                            <input
                              key={idx}
                              type="text"
                              maxLength={1}
                              value={digit}
                              onChange={(e) => {
                                const newDigits = [...demoOtpDigits];
                                newDigits[idx] = e.target.value;
                                setDemoOtpDigits(newDigits);
                              }}
                              className="w-8 h-10 text-center font-bold font-mono text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 focus:outline-none"
                            />
                          ))}
                        </div>
                        <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-1">
                          <span>+91 ••••••3035</span>
                          <span className="text-rose-600 font-bold">Resend in 00:23</span>
                        </div>
                      </div>

                      {/* Phone Input with Fixed Prefix */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">Mobile Input with Flag</span>
                        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 focus-within:border-rose-500 focus-within:ring-2 focus-within:ring-rose-100">
                          <span className="text-xs font-mono font-bold text-slate-700 pr-2 border-r border-slate-200">+91</span>
                          <input
                            type="text"
                            defaultValue="92883 83035"
                            className="w-full pl-2.5 font-mono text-xs text-slate-900 bg-transparent focus:outline-none"
                          />
                        </div>
                        <span className="text-[10px] text-slate-500 block">Instant mobile eligibility check.</span>
                      </div>

                      {/* Contextual PAN Tooltip */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">PAN Input + Tooltip</span>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[11px] text-slate-700">
                            <span className="font-bold">PAN Card Number</span>
                            <span className="text-[10px] text-slate-400 font-mono">ℹ️ Verified NSDL</span>
                          </div>
                          <input
                            type="text"
                            defaultValue="ABCDE1234F"
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-2.5 font-mono text-xs text-slate-900 uppercase focus:border-rose-500 focus:ring-2 focus:ring-rose-100 focus:outline-none"
                          />
                        </div>
                        <span className="text-[10px] text-slate-500 block">Securely checks credit score.</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeComponentTab === "chips" && (
                  <div className="space-y-6">
                    <div className="space-y-1 border-l-2 border-rose-500 pl-3">
                      <h4 className="font-bold text-sm text-slate-900 font-sans">Selection Chips &amp; Radio Pill Tokens</h4>
                      <p className="text-xs text-slate-500 font-sans">1-tap selection chips eliminate drop-downs for mobile ease.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start pt-2">
                      {/* Employment Type Chips */}
                      <div className="space-y-3">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">1-Tap Employment Chips</span>
                        <div className="flex flex-wrap gap-2">
                          {(["Self Employed", "Salaried", "Freelancer"] as const).map((chip) => (
                            <button
                              key={chip}
                              onClick={() => setDemoEmploymentChip(chip)}
                              className={`px-4 py-2 rounded-full font-medium text-xs transition-all ${
                                demoEmploymentChip === chip
                                  ? "bg-slate-900 text-white font-bold shadow-xs"
                                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                              }`}
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                        <p className="text-[10px] text-slate-500">Selected: <strong>{demoEmploymentChip}</strong>.</p>
                      </div>

                      {/* Document Type Radio Options */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">Document Type Pills</span>
                        <div className="space-y-1.5 font-sans text-xs">
                          {["Utility Bill", "Passport", "Rent Agreement", "Credit Card Statement"].map((doc) => (
                            <div
                              key={doc}
                              onClick={() => setDemoSelectedDoc(doc)}
                              className={`flex items-center justify-between p-2.5 rounded-2xl transition-all cursor-pointer ${
                                demoSelectedDoc === doc
                                  ? "bg-slate-100 text-slate-900 font-bold"
                                  : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                              }`}
                            >
                              <span>{doc}</span>
                              <div className={`w-4 h-4 rounded-full flex items-center justify-center ${demoSelectedDoc === doc ? "bg-slate-900" : "bg-slate-300"}`}>
                                {demoSelectedDoc === doc && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeComponentTab === "telemetry" && (
                  <div className="space-y-6">
                    <div className="space-y-1 border-l-2 border-rose-500 pl-3">
                      <h4 className="font-bold text-sm text-slate-900 font-sans">Fintech Telemetry &amp; Gauges</h4>
                      <p className="text-xs text-slate-500 font-sans">Replaces sterile numbers with intuitive visual feedback.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start pt-2">
                      {/* Mini Score Gauge */}
                      <div className="p-6 rounded-3xl bg-[#0D0F2C] text-white shadow-sm space-y-2 text-center">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">CIBIL Gauge</span>
                        <div className="py-2">
                          <div className="inline-block relative">
                            <div className="w-24 h-12 border-t-8 border-r-8 border-l-8 border-emerald-400 rounded-t-full mx-auto" />
                            <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                              <span className="text-[9px] text-slate-300 uppercase">Excellent</span>
                              <span className="text-base font-black text-white leading-none">767</span>
                            </div>
                          </div>
                        </div>
                        <span className="text-[9px] font-mono text-slate-400 block">Powered by CIBIL</span>
                      </div>

                      {/* 4-Step Dash Indicator */}
                      <div className="space-y-3">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">4-Step Milestone</span>
                        <div className="space-y-1.5">
                          <span className="text-xs font-mono font-bold text-slate-800 block">Step 2 of 4 (Salary)</span>
                          <div className="flex gap-2">
                            <span className="h-1.5 flex-1 bg-rose-600 rounded-full" />
                            <span className="h-1.5 flex-1 bg-rose-600 rounded-full" />
                            <span className="h-1.5 flex-1 bg-slate-200 rounded-full" />
                            <span className="h-1.5 flex-1 bg-slate-200 rounded-full" />
                          </div>
                        </div>
                        <span className="text-[10px] text-slate-500 block">Spatial orientation on mobile.</span>
                      </div>

                      {/* Status Telemetry Badge */}
                      <div className="space-y-3">
                        <span className="text-[10px] font-mono text-slate-400 uppercase block font-bold">Live Status Badges</span>
                        <div className="space-y-2">
                          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-50 text-amber-800 rounded-full text-xs font-bold font-mono border border-amber-200/60">
                            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                            <span>⏱ Pending Review (4h SLA)</span>
                          </div>
                          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-50 text-emerald-800 rounded-full text-xs font-bold font-mono border border-emerald-200/60">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            <span>✓ 100% Secure RBI Bridge</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Part 4: 3D Micro-Visual & Domain Illustration System */}
            <div className="space-y-5 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    <span className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                      Part 4 // Bespoke 3D Domain Illustrations &amp; Micro-Visuals
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-sans">
                    Custom tactile 3D visual assets engineered to humanize financial milestones and eliminate regulatory anxiety.
                  </p>
                </div>
                <span className="font-mono text-[11px] font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60 self-start sm:self-auto">
                  ✦ 5 Domain Assets
                </span>
              </div>

              {/* 5-Column Grid of 3D Illustration Assets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-1">
                {/* 1. Instant Disbursal */}
                <div className="p-5 rounded-[28px] bg-gradient-to-b from-amber-50/70 via-white to-amber-50/30 border border-amber-100/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group">
                  <div className="flex items-center justify-between font-mono text-[10px] text-amber-700 font-bold">
                    <span>01 // SPEED</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100/80 text-amber-800 text-[9px]">DISBURSAL</span>
                  </div>
                  <div className="h-28 flex items-center justify-center p-1 group-hover:scale-105 transition-transform">
                    <img
                      src="/case-studies/illustration-instant-disbursal.png"
                      alt="Instant Cash Disbursal"
                      className="max-h-full max-w-full object-contain drop-shadow-md"
                    />
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <strong className="text-xs font-bold text-slate-900 block">Instant Cash Disbursal</strong>
                    <p className="text-[11px] text-slate-500 leading-snug font-sans">
                      Hero splash asset celebrating loan sanction and sub-4 hour direct bank payout.
                    </p>
                  </div>
                </div>

                {/* 2. Address & DigiLocker Verification */}
                <div className="p-5 rounded-[28px] bg-gradient-to-b from-indigo-50/70 via-white to-indigo-50/30 border border-indigo-100/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group">
                  <div className="flex items-center justify-between font-mono text-[10px] text-indigo-700 font-bold">
                    <span>02 // DIGILOCKER</span>
                    <span className="px-2 py-0.5 rounded-full bg-indigo-100/80 text-indigo-800 text-[9px]">ADDRESS</span>
                  </div>
                  <div className="h-28 flex items-center justify-center p-1 group-hover:scale-105 transition-transform">
                    <img
                      src="/case-studies/illustration-address-verify.png"
                      alt="DigiLocker Address Verification"
                      className="max-h-full max-w-full object-contain drop-shadow-md"
                    />
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <strong className="text-xs font-bold text-slate-900 block">DigiLocker Address Match</strong>
                    <p className="text-[11px] text-slate-500 leading-snug font-sans">
                      Eliminates utility bill uploads by visualizing 20s Aadhaar address auto-fetch.
                    </p>
                  </div>
                </div>

                {/* 3. Institutional Bank Mandate */}
                <div className="p-5 rounded-[28px] bg-gradient-to-b from-purple-50/70 via-white to-purple-50/30 border border-purple-100/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group">
                  <div className="flex items-center justify-between font-mono text-[10px] text-purple-700 font-bold">
                    <span>03 // BANKING</span>
                    <span className="px-2 py-0.5 rounded-full bg-purple-100/80 text-purple-800 text-[9px]">AUTOPAY</span>
                  </div>
                  <div className="h-28 flex items-center justify-center p-1 group-hover:scale-105 transition-transform">
                    <img
                      src="/case-studies/illustration-bank-mandate.png"
                      alt="Bank Mandate Autopay"
                      className="max-h-full max-w-full object-contain drop-shadow-md"
                    />
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <strong className="text-xs font-bold text-slate-900 block">Bank Mandate &amp; Autopay</strong>
                    <p className="text-[11px] text-slate-500 leading-snug font-sans">
                      Anchors 1-Tap Account Aggregator setup and e-NACH automatic repayment security.
                    </p>
                  </div>
                </div>

                {/* 4. Zero-Humiliation Identity Liveness */}
                <div className="p-5 rounded-[28px] bg-gradient-to-b from-rose-50/70 via-white to-rose-50/30 border border-rose-100/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group">
                  <div className="flex items-center justify-between font-mono text-[10px] text-rose-700 font-bold">
                    <span>04 // LIVENESS</span>
                    <span className="px-2 py-0.5 rounded-full bg-rose-100/80 text-rose-800 text-[9px]">ZERO-PLEDGE</span>
                  </div>
                  <div className="h-28 flex items-center justify-center p-1 group-hover:scale-105 transition-transform">
                    <img
                      src="/case-studies/illustration-identity-kyc.png"
                      alt="Zero-Pledge Identity Verification"
                      className="max-h-full max-w-full object-contain drop-shadow-md"
                    />
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <strong className="text-xs font-bold text-slate-900 block">Zero-Humiliation KYC</strong>
                    <p className="text-[11px] text-slate-500 leading-snug font-sans">
                      Replaced the awkward video pledge reading with silent automated face-match.
                    </p>
                  </div>
                </div>

                {/* 5. Pre-Approved Bureau Dossier */}
                <div className="p-5 rounded-[28px] bg-gradient-to-b from-blue-50/70 via-white to-blue-50/30 border border-blue-100/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 group">
                  <div className="flex items-center justify-between font-mono text-[10px] text-blue-700 font-bold">
                    <span>05 // BUREAU</span>
                    <span className="px-2 py-0.5 rounded-full bg-blue-100/80 text-blue-800 text-[9px]">PRE-CHECK</span>
                  </div>
                  <div className="h-28 flex items-center justify-center p-1 group-hover:scale-105 transition-transform">
                    <img
                      src="/case-studies/illustration-eligibility-audit.png"
                      alt="Pre-Approved Credit Dossier"
                      className="max-h-full max-w-full object-contain drop-shadow-md"
                    />
                  </div>
                  <div className="space-y-1 text-center sm:text-left">
                    <strong className="text-xs font-bold text-slate-900 block">Instant Bureau Dossier</strong>
                    <p className="text-[11px] text-slate-500 leading-snug font-sans">
                      Visual anchor for Phase 1 quick check while pulling instant CIBIL credit tier.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Design System Takeaways — Clean Open Editorial Columns (Zero Boxes) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 text-xs font-sans">
              <div className="border-l-2 border-rose-500 pl-4 space-y-1">
                <div className="flex items-center gap-2 text-rose-600 font-mono text-[11px] font-bold">
                  <Palette className="w-3.5 h-3.5" />
                  <span>The 60-30-10 Rule</span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Reduced Visual Anxiety</h4>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Reserving `#D83A61` exclusively for forward progression CTAs reduced cognitive decision friction significantly.
                </p>
              </div>

              <div className="border-l-2 border-indigo-500 pl-4 space-y-1">
                <div className="flex items-center gap-2 text-indigo-600 font-mono text-[11px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Institutional Authority</span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Deep Navy Trust Anchor</h4>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  The deep slate lavender palette (`#0D0F2C`) anchors loan limits and CIBIL scores in official legitimacy.
                </p>
              </div>

              <div className="border-l-2 border-emerald-500 pl-4 space-y-1">
                <div className="flex items-center gap-2 text-emerald-600 font-mono text-[11px] font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Tactile Micro-Physics</span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">Spring Damped Affordance</h4>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Inputs and buttons employ physical spring curves (`scale: 0.98`), providing tangible feedback for financial decisions.
                </p>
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
                15 // Critique Logs (Stress-Tested by Leads)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
              <div className="space-y-1.5">
                <span className="font-mono text-[11px] font-bold text-amber-800 uppercase block">#1 · Credit Risk</span>
                <h4 className="font-bold text-slate-900">Binary Yes/No Lost Users</h4>
                <p className="text-slate-600 leading-relaxed">
                  <strong>Fix:</strong> 3-tier result (Pre-approved / Likely / No).
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[11px] font-bold text-amber-800 uppercase block">#2 · Compliance</span>
                <h4 className="font-bold text-slate-900">Consent Checkbox Skip</h4>
                <p className="text-slate-600 leading-relaxed">
                  <strong>Fix:</strong> Itemized plain-language summary.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[11px] font-bold text-amber-800 uppercase block">#3 · Engineering</span>
                <h4 className="font-bold text-slate-900">AA Dead-End (15% Banks)</h4>
                <p className="text-slate-600 leading-relaxed">
                  <strong>Fix:</strong> PDF statement upload with DigiTap OCR.
                </p>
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
                <span className="font-bold text-slate-900">Binary ➔ 3-Tier Eligibility Result</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-400">Round 2:</span>
                <span className="font-bold text-slate-900">T&amp;C Checkbox ➔ Itemized Government Consent</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-400">Round 3:</span>
                <span className="font-bold text-emerald-700">Single AA Path ➔ Primary AA + DigiTap Fallback</span>
              </div>
            </div>
          </motion.section>

          {/* ─── 17. FINAL 2-PHASE ARCHITECTURE & IA TREE ─── */}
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
                  17 // IA Tree &amp; 2-Phase Flow Architecture
                </h2>
              </div>
              <span className="font-mono text-xs text-emerald-700 font-bold flex items-center gap-1">
                <Network className="w-3.5 h-3.5" />
                <span>2-Phase System</span>
              </span>
            </div>

            {/* Information Architecture Tree */}
            <div className="space-y-3 font-mono text-xs text-slate-700">
              <div className="font-bold text-slate-900">PaisaPop 2-Phase Application Architecture</div>
              <div className="pl-4 border-l-2 border-slate-200 space-y-3">
                <div>
                  <strong className="text-emerald-700 block">Phase 1: Deal-Before-Data Pre-Check (Screens 01–06)</strong>
                  <p className="text-slate-500 font-sans text-xs mt-0.5">
                    User inputs Phone + PAN ➔ 30-second soft bureau lookup ➔ Confirmed loan offer &amp; custom EMI revealed upfront before asking for banking documents.
                  </p>
                </div>
                <div>
                  <strong className="text-blue-700 block">Phase 2: Automated Verification &amp; Disbursal (Screens 07–16)</strong>
                  <p className="text-slate-500 font-sans text-xs mt-0.5">
                    1-Tap DigiLocker Aadhaar/PAN auto-fetch, 1-Tap Account Aggregator salary verification, guided face liveness, and instant e-Sign for sub-4-hour bank disbursement.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* ─── 18. KEY SCREENS SHOWCASE ─── */}
          <motion.section
            id="key-screens"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4 pt-8 border-t border-slate-100 relative"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#2563EB] rounded-full animate-pulse" />
                  <h2 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                    18 // 16 Redesigned Screens
                  </h2>
                </div>
                <p className="text-xs text-slate-500 font-sans">
                  The complete 2-phase personal lending journey. Scroll down through the container to advance screens automatically.
                </p>
              </div>

              {/* View Controls */}
              <div className="flex items-center gap-2 font-mono text-xs">
                <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full font-medium border border-blue-100">
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                  <span>Scroll to Advance</span>
                </div>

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
              </div>
            </div>

            {/* Clean 2-Phase Pill Filter Bar */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs border-b border-slate-100 pb-3">
              <span className="text-[11px] text-slate-400 font-bold px-1 uppercase">Filter:</span>
              {[
                { id: "all", label: `All (16)`, target: 0 },
                { id: "phase1", label: "Phase 1: Pre-Check & Offer (01–06)", target: 0 },
                { id: "phase2", label: "Phase 2: Verification & Disbursal (07–16)", target: 6 },
              ].map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePhaseFilter(p.id as any);
                    scrollToScreenIndex(p.target);
                  }}
                  className={`px-3.5 py-1.5 rounded-full transition-all text-xs font-medium ${
                    activePhaseFilter === p.id
                      ? "bg-slate-900 text-white font-bold shadow-xs"
                      : "text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Scroll-Driven Outer Track */}
            <div ref={screensTrackRef} className="relative h-[340vh] mt-2">
              {/* Sticky Card Viewport */}
              <div className="sticky top-16 sm:top-20 z-10 bg-slate-50/95 backdrop-blur-md rounded-3xl p-5 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
                
                {/* Scroll Progress Bar Ribbon */}
                <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${((activeScreenIndex + 1) / screens.length) * 100}%` }}
                  />
                </div>

                {/* Screen Showcase Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left Editorial Rationale Column with Smooth Crossfades */}
                  <div className="lg:col-span-7 space-y-5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScreenIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="space-y-4"
                      >
                        {/* Milestone & Timeline Badge */}
                        <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                          <span className="font-bold text-slate-900 px-2.5 py-0.5 rounded-full bg-white shadow-2xs border border-slate-200/60 text-[11px]">
                            Screen {screens[activeScreenIndex].step} of 16
                          </span>
                          <span>•</span>
                          <span className="text-slate-600 font-medium">{screens[activeScreenIndex].phaseName}</span>
                        </div>

                        {/* Main Headline */}
                        <div className="space-y-1">
                          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                            {screens[activeScreenIndex].headline}
                          </h3>
                          <span className="font-mono text-xs text-slate-400 block">
                            {screens[activeScreenIndex].url}
                          </span>
                        </div>

                        {/* UX Description */}
                        <p className="text-sm text-slate-600 leading-relaxed font-sans">
                          {screens[activeScreenIndex].description}
                        </p>

                        {/* Minimal Design Rationale Note */}
                        <div className="pt-2 border-t border-slate-200/60">
                          <p className="text-xs text-slate-500 leading-relaxed font-sans">
                            <span className="font-bold text-slate-800 font-mono text-[11px] uppercase block mb-0.5">Design Rationale:</span>
                            {screens[activeScreenIndex].whatItAvoids}
                          </p>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Navigation Controls */}
                    <div className="flex items-center justify-between pt-2 font-mono text-xs border-t border-slate-200/60">
                      <button
                        onClick={() => scrollToScreenIndex(Math.max(0, activeScreenIndex - 1))}
                        disabled={activeScreenIndex === 0}
                        className="px-4 py-2 rounded-full bg-white text-slate-800 hover:bg-slate-100 disabled:bg-slate-200/50 disabled:text-slate-400 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 shadow-2xs"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Previous</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-bold">
                          {activeScreenIndex + 1} / {screens.length}
                        </span>
                        <span className="text-[10px] text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100 hidden sm:inline">
                          Scroll to change
                        </span>
                      </div>

                      <button
                        onClick={() => scrollToScreenIndex(Math.min(screens.length - 1, activeScreenIndex + 1))}
                        disabled={activeScreenIndex === screens.length - 1}
                        className="px-5 py-2 rounded-full bg-slate-900 text-white hover:bg-black disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed font-bold transition-all flex items-center gap-1.5 shadow-xs"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Right Viewport: Sleek Compact Phone Mockup */}
                  <div className="lg:col-span-5 flex justify-center items-center">
                    <div
                      className="relative mx-auto max-w-[220px] sm:max-w-[240px] w-full aspect-[403/833] select-none group cursor-pointer"
                      onClick={() => setIsZoomModalOpen(true)}
                    >
                      {/* Screen Image Inside Cutout */}
                      <div className="absolute inset-[2.4%_4.2%] rounded-[30px] overflow-hidden bg-slate-950 flex items-center justify-center">
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={activeScreenIndex}
                            src={screens[activeScreenIndex].image}
                            alt={screens[activeScreenIndex].title}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="w-full h-full object-cover"
                          />
                        </AnimatePresence>

                        {/* Minimal Quick Zoom Badge on Hover */}
                        <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/80 backdrop-blur-sm text-white rounded-full opacity-0 group-hover:opacity-100 transition-all text-[10px] font-mono font-bold flex items-center gap-1 z-30">
                          <ZoomIn className="w-3 h-3" />
                          <span>Zoom</span>
                        </div>
                      </div>

                      {/* Authentic iPhone Chassis Frame Overlay */}
                      <img
                        src="/case-studies/iphone-frame-overlay.png"
                        alt="iPhone Frame"
                        className="absolute inset-0 w-full h-full object-contain pointer-events-none z-20 drop-shadow-xl"
                      />
                    </div>
                  </div>
                </div>

                {/* Horizontal Flowing Pill Scrubber */}
                <div className="pt-3 border-t border-slate-200/60 space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs text-slate-500">
                    <span className="font-bold text-slate-800 uppercase flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Timeline Scrubber // All 16 Screens</span>
                    </span>
                    <span className="font-['Caveat'] text-base text-indigo-600 hidden sm:inline">
                      Click any pill to jump ✦
                    </span>
                  </div>

                  <div className="flex gap-2 overflow-x-auto pb-1 pt-1 scrollbar-thin">
                    {screens.map((s, idx) => (
                      <button
                        key={idx}
                        onClick={() => scrollToScreenIndex(idx)}
                        className={`flex-shrink-0 px-3 py-2 rounded-full text-left transition-all flex items-center gap-2 cursor-pointer ${
                          activeScreenIndex === idx
                            ? "bg-slate-900 text-white shadow-md scale-105 font-bold"
                            : "bg-white text-slate-700 hover:bg-slate-100 shadow-2xs hover:shadow-xs"
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            activeScreenIndex === idx ? "bg-emerald-400 animate-pulse" : "bg-slate-300"
                          }`}
                        />
                        <span className="font-mono text-xs">#{s.step}</span>
                        <span className="text-xs font-sans whitespace-nowrap">{s.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* High-Resolution Fullscreen Lightbox Modal */}
            <AnimatePresence>
              {isZoomModalOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsZoomModalOpen(false)}
                  className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
                >
                  <motion.div
                    initial={{ scale: 0.92, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.92, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-lg w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col items-center space-y-4"
                  >
                    {/* Top Bar */}
                    <div className="w-full flex items-center justify-between border-b border-slate-800 pb-3 text-white">
                      <div>
                        <span className="font-mono text-xs text-emerald-400 font-bold block">
                          Screen {screens[activeScreenIndex].step} · {screens[activeScreenIndex].phaseName}
                        </span>
                        <h4 className="font-bold text-sm">{screens[activeScreenIndex].title}</h4>
                      </div>
                      <button
                        onClick={() => setIsZoomModalOpen(false)}
                        className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Image */}
                    <div className="max-h-[70vh] overflow-auto rounded-2xl border border-slate-800 bg-black flex justify-center">
                      <img
                        src={screens[activeScreenIndex].image}
                        alt={screens[activeScreenIndex].title}
                        className="max-h-[68vh] w-auto object-contain rounded-xl"
                      />
                    </div>

                    {/* Modal Bottom Controls */}
                    <div className="w-full flex items-center justify-between text-xs font-mono text-slate-400 pt-2">
                      <button
                        onClick={() => setActiveScreenIndex((prev) => Math.max(0, prev - 1))}
                        disabled={activeScreenIndex === 0}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white disabled:bg-slate-900 disabled:text-slate-600 disabled:cursor-not-allowed flex items-center gap-1"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Prev</span>
                      </button>

                      <span>{activeScreenIndex + 1} of {screens.length} (Press ESC to close)</span>

                      <button
                        onClick={() => setActiveScreenIndex((prev) => Math.min(screens.length - 1, prev + 1))}
                        disabled={activeScreenIndex === screens.length - 1}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white disabled:bg-slate-900 disabled:text-slate-600 disabled:cursor-not-allowed flex items-center gap-1"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* ─── 19. 12 EDGE CASES (STATE MACHINE MATRIX LIST) ─── */}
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
                  19 // 12 Edge Cases Architecture
                </h2>
              </div>

              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {(["all", "eligibility", "verification", "status"] as const).map((cat) => (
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
                20 // Reflection &amp; AI Tools Stack
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-6 border-b border-slate-100">
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-400 block uppercase">Application Length</span>
                <strong className="text-4xl font-black text-emerald-600 block">9 ➔ 5</strong>
                <span className="text-xs text-slate-500">-44% screens</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-400 block uppercase">Deal Reveal</span>
                <strong className="text-4xl font-black text-blue-600 block">Screen 2</strong>
                <span className="text-xs text-slate-500">8 screens earlier</span>
              </div>
              <div className="space-y-1">
                <span className="text-xs font-mono text-slate-400 block uppercase">Abandonment</span>
                <strong className="text-4xl font-black text-purple-600 block">70% ➔ &lt;30%</strong>
                <span className="text-xs text-slate-500">57% drop reduction</span>
              </div>
            </div>

            <div className="space-y-4 text-base text-slate-700 leading-relaxed max-w-2xl">
              <p>
                <span className="float-left text-5xl font-black text-slate-900 font-serif pr-3 leading-none -mt-1">
                  T
                </span>
                his project taught me the difference between optimizing a form and redesigning a relationship. When I started, my instinct was to treat this as a form-reduction problem: combine fields, remove unnecessary questions, shorten the steps. If I&apos;d stopped there, I would have built a slightly cleaner version of the same broken machine.
              </p>
              <p>
                The breakthrough came when I stopped thinking about data collection and started thinking about <strong>the deal</strong>. Users don&apos;t abandon digital lending flows because they dislike typing; they abandon because they feel surveillance without compensation. Revealing the approved offer on Screen 2 completely inverted that power dynamic.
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
                  <span className="text-slate-400 text-[11px]">Senior Product Designer · PaisaPop 6-Week Case Study</span>
                </div>
              </div>
              <StampBadge name="SHIPPED V2" color="green" />
            </div>

            {/* FIGJAM BOARD #7: AI Tools Stack */}
            <div className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">
                  FigJam Board #7 · AI Tools Stack
                </span>
                <span className="font-handwriting text-sm text-slate-400">
                  (AI Pair Programming) ✨
                </span>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2"
              >
                <StickyNote color="blue" rotation={-2} title="NotebookLM" content="Synthesized competitor audits and regulatory constraints across 5 apps." />
                <StickyNote color="purple" rotation={3} title="Claude AI" content="Explored edge case logic for eligibility tiers, consent, and fallback paths." />
                <StickyNote color="green" rotation={-3} title="ChatGPT" content="Framed competitive positioning against Slice, KreditBee & Navi." />
              </motion.div>
            </div>

            {/* ─── CLOSING HANDOFF CTA BAR ─── */}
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
                  href="https://www.figma.com"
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
                Product Designer, PaisaPop — 6 weeks, Loan Application Flow Redesign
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
