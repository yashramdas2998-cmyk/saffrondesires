import React, { useState, useRef, useLayoutEffect, useCallback } from "react";
import { motion, AnimatePresence, MotionValue, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { WashiTape } from "./WashiTape";
import { Palette, Cpu, Code2, Rocket, HelpCircle, Clock } from "lucide-react";

interface ScatterTool {
  id: string;
  name: string;
  category: "design" | "ai" | "coding" | "deployment";
  categoryName: string;
  role: string;
  why: string;
  when: string;
  doodleTag?: string;
  rotation: number;
  hasTape?: boolean;
  tapeColor?: "yellow" | "blue" | "pink" | "cream";
  tapeRotation?: number;
  icon: React.ReactNode;
}

interface StackRevealCardProps {
  tool: ScatterTool;
  index: number;
  progress: MotionValue<number>;
  stageRef: React.RefObject<HTMLDivElement>;
  dragConstraints: React.RefObject<HTMLDivElement>;
  isHovered: boolean;
  onHover: (tool: ScatterTool | null) => void;
}

const SettlingToolName: React.FC<{
  name: string;
  index: number;
  progress: MotionValue<number>;
}> = ({ name, index, progress }) => {
  const reduceMotion = useReducedMotion();
  const fadeAt = 0.64 + (index % 3) * 0.025;
  const opacity = useTransform(progress, [0, fadeAt, fadeAt + 0.12, 1], [0, 0, 1, 1]);
  const y = useTransform(progress, [0, fadeAt, fadeAt + 0.12, 1], [6, 6, 0, 0]);

  return (
    <motion.div
      style={reduceMotion ? undefined : { opacity, y }}
      className="mt-1 w-[56px] sm:mt-1.5 sm:w-20 text-center"
    >
      <span className="block whitespace-normal font-sans text-[8px] sm:text-[11px] font-bold leading-[1.15] text-slate-800 transition-colors group-hover:text-[#2563EB]">
        {name}
      </span>
    </motion.div>
  );
};

const StackRevealCard: React.FC<React.PropsWithChildren<StackRevealCardProps>> = ({
  tool, index, progress, stageRef, dragConstraints, isHovered, onHover, children,
}) => {
  // Measure the static slot, never the animated card. Measuring the motion
  // element itself creates a feedback loop because getBoundingClientRect()
  // includes its current transform.
  const slotRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const originRef = useRef({ x: 0, y: 0 });
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const releaseAt = 0.14 + (index % 5) * 0.015;
  const fanAt = 0.46 + (index % 4) * 0.015;
  const settleAt = 0.78 + (index % 3) * 0.015;
  // Route lower-row cards outward around the center title during mid-scatter.
  const sideBias = tool.category === "design" || tool.category === "coding" ? -28 : 28;
  const lateralDrift = ((index % 5) - 2) * 14 + (tool.category === "coding" || tool.category === "deployment" ? sideBias * 2.2 : sideBias * 0.6);
  const lift = tool.category === "coding" || tool.category === "deployment" ? 12 + (index % 3) * 6 : 28 + (index % 3) * 10;

  const syncPosition = useCallback((p: number) => {
    const ease = (value: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, value)), 3);
    const ox = originRef.current.x;
    const oy = originRef.current.y;
    if (p <= releaseAt) {
      x.set(ox);
      y.set(oy);
      return;
    }
    if (p <= fanAt) {
      const t = ease((p - releaseAt) / (fanAt - releaseAt));
      x.set(ox + (ox * 0.56 + lateralDrift - ox) * t);
      y.set(oy + (oy * 0.48 - lift - oy) * t);
      return;
    }
    if (p >= settleAt) {
      x.set(0);
      y.set(0);
      return;
    }
    const t = ease((p - fanAt) / (settleAt - fanAt));
    x.set((ox * 0.56 + lateralDrift) * (1 - t));
    y.set((oy * 0.48 - lift) * (1 - t));
  }, [fanAt, lateralDrift, lift, releaseAt, settleAt, x, y]);

  useMotionValueEvent(progress, "change", syncPosition);

  useLayoutEffect(() => {
    const measure = () => {
      if (!slotRef.current || !stageRef.current) return;
      const card = slotRef.current.getBoundingClientRect();
      const stage = stageRef.current.getBoundingClientRect();
      // Start as one unmistakable pile above the headline. Tiny offsets keep
      // the individual card edges readable without giving away the grouping.
      const stackColumn = (index % 3) - 1;
      const stackRow = (Math.floor(index / 3) % 3) - 1;
      originRef.current = {
        x: stage.left + stage.width / 2 - (card.left + card.width / 2) + stackColumn * 8,
        y: stage.top + stage.height * 0.21 - (card.top + card.height / 2) + stackRow * 7,
      };
      syncPosition(progress.get());
    };
    measure();
    const frameOne = window.requestAnimationFrame(measure);
    const frameTwo = window.requestAnimationFrame(() =>
      window.requestAnimationFrame(measure)
    );
    const settleTimer = window.setTimeout(measure, 180);
    const observer = new ResizeObserver(measure);
    if (stageRef.current) observer.observe(stageRef.current);
    if (slotRef.current) observer.observe(slotRef.current);
    window.addEventListener("resize", measure);
    return () => {
      window.cancelAnimationFrame(frameOne);
      window.cancelAnimationFrame(frameTwo);
      window.clearTimeout(settleTimer);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [index, progress, stageRef, syncPosition]);

  const stackedRotate = ((index * 11) % 35) - 17;
  const fanRotate = ((index * 13) % 39) - 19;
  const rotate = useTransform(
    progress,
    [0, releaseAt, fanAt, settleAt, 1],
    [stackedRotate, stackedRotate, fanRotate, tool.rotation, tool.rotation]
  );
  const scale = useTransform(progress, [0, releaseAt, fanAt, settleAt, 1], [1.34, 1.34, 1.12, 1, 1]);

  return (
    <div ref={slotRef} className={`relative shrink-0 ${isHovered ? "z-[100]" : "z-10"}`}>
      {/* Outer wrapper drives scroll choreography; inner wrapper handles drag/hover
          independently so Framer Motion drag does not fight derived transforms. */}
      <motion.div
        style={reduceMotion ? { rotate: tool.rotation, opacity: 1, scale: 1 } : { x, y, rotate, scale, opacity: 1 }}
        className="relative will-change-transform"
      >
        <motion.div
          drag
          dragConstraints={dragConstraints}
          dragElastic={0.2}
          whileHover={{ scale: 1.12, rotate: -tool.rotation, zIndex: 100 }}
          whileDrag={{ scale: 1.2, rotate: -tool.rotation, zIndex: 100, cursor: "grabbing" }}
          onMouseEnter={() => onHover(tool)}
          onMouseLeave={() => onHover(null)}
          className="relative cursor-grab active:cursor-grabbing group"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const ToolLogos: React.FC = () => {
  const [hoveredTool, setHoveredTool] = useState<ScatterTool | null>(null);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    // Start tracking while the section enters the viewport so the stacked
    // card deck is already alive before pinning, then complete and hold before
    // the sticky container releases.
    offset: ["start 40%", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
    restDelta: 0.0005,
    restSpeed: 0.0005,
  });

  const storyProgress = useTransform(smoothProgress, [0.08, 0.82], [0, 1], { clamp: true });

  const headerY = useTransform(storyProgress, [0, 0.5, 1], [8, 0, 0]);
  const headerScale = useTransform(storyProgress, [0, 0.3, 0.72, 1], [1, 0.96, 0.98, 1]);
  const groupLabelOpacity = useTransform(storyProgress, [0, 0.62, 0.78, 1], [0, 0, 1, 1]);

  const categories = [
    {
      id: "design" as const,
      num: "01",
      title: "Design Tools",
      icon: Palette,
      tapeColor: "blue" as const,
      accent: "#2563EB",
      doodleNote: "Systems & UI 🎨",
    },
    {
      id: "ai" as const,
      num: "02",
      title: "AI Tool Stack",
      icon: Cpu,
      tapeColor: "pink" as const,
      accent: "#7C3AED",
      doodleNote: "AI vibe coding ✨",
    },
    {
      id: "coding" as const,
      num: "03",
      title: "Coding & Dev",
      icon: Code2,
      tapeColor: "yellow" as const,
      accent: "#10B981",
      doodleNote: "Type safety ⚡",
    },
    {
      id: "deployment" as const,
      num: "04",
      title: "Deployment",
      icon: Rocket,
      tapeColor: "cream" as const,
      accent: "#EA580C",
      doodleNote: "Production SLA 🚀",
    },
  ];

  const tools: ScatterTool[] = [
    // ─── 01. DESIGN TOOLS ───
    {
      id: "figma",
      name: "Figma",
      category: "design",
      categoryName: "Design Tools",
      role: "Design Systems & Token Variables",
      why: "To architect scalable multi-brand component libraries, auto-layout tokens, and high-fidelity prototypes.",
      when: "Early wireframing, design sprints, responsive token architecture, and engineering design handoffs.",
      doodleTag: "Auto-layout 📐",
      rotation: -14,
      hasTape: true,
      tapeColor: "blue",
      tapeRotation: -18,
      icon: (
        <div className="w-full h-full bg-[#1E1E1E] flex items-center justify-center p-2.5">
          <svg className="w-full h-full drop-shadow-sm" viewBox="0 0 38 57" fill="none">
            <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
            <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
            <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
            <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
            <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
          </svg>
        </div>
      ),
    },
    {
      id: "miro",
      name: "Miro",
      category: "design",
      categoryName: "Design Tools",
      role: "Whiteboards & Flow Mapping",
      why: "To run stakeholder alignment workshops, cluster raw user interview quotes, and map service blueprints.",
      when: "Discovery phase, empathy mapping, customer journey audits, and cross-functional ideation jams.",
      doodleTag: "Journey maps 🗺️",
      rotation: 12,
      hasTape: true,
      tapeColor: "pink",
      tapeRotation: 14,
      icon: (
        <img src="/logos/miro.png" alt="Miro" className="w-full h-full object-cover" />
      ),
    },
    {
      id: "linear",
      name: "Linear",
      category: "design",
      categoryName: "Design Tools",
      role: "Sprint Delivery & Design QA",
      why: "To keep design sprints synchronized with engineering velocity and eliminate post-handoff regressions.",
      when: "Sprint planning cycles, design bug triage, and tracking feature roadmap delivery.",
      doodleTag: "Sprint cycles ⚡",
      rotation: -10,
      hasTape: true,
      tapeColor: "cream",
      tapeRotation: -12,
      icon: (
        <div className="w-full h-full bg-[#121316] flex items-center justify-center p-2">
          <img src="/logos/linear.png" alt="Linear" className="w-full h-full object-contain" />
        </div>
      ),
    },
    {
      id: "jira",
      name: "Jira",
      category: "design",
      categoryName: "Design Tools",
      role: "Sprint Delivery & Backlog Architecture",
      why: "To track enterprise cross-functional user stories, manage sprint epics, and coordinate multi-team roadmap milestones.",
      when: "Enterprise sprint planning, acceptance criteria reviews, design QA tickets, and release governance.",
      doodleTag: "Sprint tracking 📋",
      rotation: 8,
      hasTape: true,
      tapeColor: "blue",
      tapeRotation: 11,
      icon: (
        <img src="/logos/jira.png" alt="Jira" className="w-full h-full object-cover" />
      ),
    },
    {
      id: "bolt",
      name: "Bolt.new",
      category: "design",
      categoryName: "Design Tools",
      role: "Rapid Prototyping & Live Sandboxes",
      why: "To rapidly spin up full-stack web prototypes directly in-browser, validating interactive UX flows in real time.",
      when: "Early rapid prototyping, live concept validation, and testing micro-interactions before production engineering.",
      doodleTag: "Rapid prototype ⚡",
      rotation: -7,
      hasTape: true,
      tapeColor: "yellow",
      tapeRotation: 14,
      icon: (
        <img src="/logos/bolt.png" alt="Bolt.new" className="w-full h-full object-cover" />
      ),
    },

    // ─── 02. AI TOOL STACK ───
    {
      id: "claude",
      name: "Claude AI",
      category: "ai",
      categoryName: "AI Tool Stack",
      role: "Reasoning & MCP Copilot",
      why: "For multi-step architectural reasoning, design token schema generation, and stress-testing edge cases.",
      when: "Deep technical design brainstorms, complex state logic modeling, and design-system refactoring.",
      doodleTag: "MCP Reasoning 🧠",
      rotation: -9,
      hasTape: true,
      tapeColor: "yellow",
      tapeRotation: 16,
      icon: (
        <img src="/logos/claude.png" alt="Claude AI" className="w-full h-full object-cover" />
      ),
    },
    {
      id: "antigravity",
      name: "Google Antigravity",
      category: "ai",
      categoryName: "AI Tool Stack",
      role: "Agentic AI Pair Partner",
      why: "To bridge design tokens directly to production code and pair-program full web apps autonomously.",
      when: "Fast interactive prototyping, live portfolio building, and autonomous agentic task execution.",
      doodleTag: "Agentic coding 🤖",
      rotation: 8,
      hasTape: true,
      tapeColor: "pink",
      tapeRotation: -14,
      icon: (
        <div className="w-full h-full bg-white flex items-center justify-center p-2 border border-slate-100">
          <img src="/logos/antigravity.png" alt="Google Antigravity" className="w-full h-full object-contain" />
        </div>
      ),
    },
    {
      id: "chatgpt",
      name: "ChatGPT",
      category: "ai",
      categoryName: "AI Tool Stack",
      role: "Prompt Architecture & AST",
      why: "To draft UX microcopy variants, structure API contracts, and rapidly frame competitive teardowns.",
      when: "Sprint kickoffs, content strategy, microcopy experimentation, and AST logic framing.",
      doodleTag: "AST generator 💬",
      rotation: 14,
      hasTape: true,
      tapeColor: "blue",
      tapeRotation: 12,
      icon: (
        <img src="/logos/chatgpt.jpg" alt="ChatGPT" className="w-full h-full object-cover" />
      ),
    },
    {
      id: "notebooklm",
      name: "NotebookLM",
      category: "ai",
      categoryName: "AI Tool Stack",
      role: "Source-Grounded Synthesis",
      why: "To ground synthesis in uploaded compliance guidelines (RBI/SOC2), user interviews, and competitor teardowns.",
      when: "Fintech regulatory audits, persona formulation, and source-grounded research synthesis.",
      doodleTag: "Source research 📚",
      rotation: -11,
      hasTape: true,
      tapeColor: "cream",
      tapeRotation: -10,
      icon: (
        <div className="w-full h-full bg-white flex items-center justify-center p-2 border border-slate-100">
          <img src="/logos/notebooklm.jpg" alt="Google NotebookLM" className="w-full h-full object-contain" />
        </div>
      ),
    },
    {
      id: "v0",
      name: "v0 by Vercel",
      category: "ai",
      categoryName: "AI Tool Stack",
      role: "Generative UI Synthesis",
      why: "To rapidly translate natural language wireframes into working Tailwind + React component structures.",
      when: "Rapid exploratory prototyping, UI layout ideation, and interactive micro-interaction spikes.",
      doodleTag: "Prompt to UI ⚡",
      rotation: 15,
      hasTape: false,
      icon: (
        <div className="w-full h-full bg-white flex items-center justify-center p-1.5 border border-slate-100">
          <img src="/logos/v0.png" alt="v0 by Vercel" className="w-full h-full object-contain" />
        </div>
      ),
    },

    // ─── 03. CODING & FRONTEND ───
    {
      id: "cursor",
      name: "Cursor IDE",
      category: "coding",
      categoryName: "Coding & Frontend",
      role: "AI Vibe Coding & AST",
      why: "To code in flow state directly inside the AST with inline AI edits, instant refactors, and terminal actions.",
      when: "Daily full-stack development, refactoring complex UI flows, and integrating dynamic animations.",
      doodleTag: "Vibe coding 💻",
      rotation: -12,
      hasTape: true,
      tapeColor: "yellow",
      tapeRotation: -15,
      icon: (
        <img src="/logos/cursor.png" alt="Cursor IDE" className="w-full h-full object-cover" />
      ),
    },
    {
      id: "tailwind",
      name: "Tailwind CSS",
      category: "coding",
      categoryName: "Coding & Frontend",
      role: "Design Tokens & Grids",
      why: "To translate design system variables into zero-runtime utility classes with fluid typography and dark mode.",
      when: "Styling responsive UI components, building bespoke canvas layouts, and micro-interaction polish.",
      doodleTag: "Tokens & Grid 🎨",
      rotation: 16,
      hasTape: false,
      icon: (
        <div className="w-full h-full bg-[#0F172A] flex items-center justify-center p-2.5">
          <svg className="w-full h-full drop-shadow-sm" viewBox="0 0 54 33" fill="none">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
              fill="#38BDF8"
            />
          </svg>
        </div>
      ),
    },
    {
      id: "codex",
      name: "Codex",
      category: "coding",
      categoryName: "Coding & Frontend",
      role: "Code Synthesis & Logic",
      why: "For rapid terminal automation, shell script synthesis, and complex regex / data transformations.",
      when: "Automating build scripts, manipulating data pipelines, and terminal debugging.",
      doodleTag: "CLI synthesis ⌨️",
      rotation: 9,
      hasTape: true,
      tapeColor: "blue",
      tapeRotation: 12,
      icon: (
        <img src="/logos/codex.jpg" alt="OpenAI Codex" className="w-full h-full object-cover" />
      ),
    },

    // ─── 04. DEPLOYMENT & CLOUD ───
    {
      id: "vercel",
      name: "Vercel",
      category: "deployment",
      categoryName: "Deployment & Cloud",
      role: "Edge Hosting & CI/CD",
      why: "To deliver instant preview branch deployments, sub-millisecond global CDN routing, and serverless hosting.",
      when: "Deploying live portfolio releases, client staging previews, and automated git branch builds.",
      doodleTag: "Instant deploy 🚀",
      rotation: -10,
      hasTape: true,
      tapeColor: "blue",
      tapeRotation: -12,
      icon: (
        <div className="w-full h-full bg-black flex items-center justify-center p-2 text-white">
          <svg className="w-6 h-6 fill-current" viewBox="0 0 1155 1000">
            <path d="M577.347 0L1154.69 1000H0L577.347 0Z" />
          </svg>
        </div>
      ),
    },
    {
      id: "github",
      name: "GitHub",
      category: "deployment",
      categoryName: "Deployment & Cloud",
      role: "Version Control & Actions",
      why: "To maintain immutable git histories, collaborate across branches, and trigger automated CI/CD checks.",
      when: "Code reviews, design-token PR audits, automated build tests, and version releases.",
      doodleTag: "Git commits 🌿",
      rotation: 14,
      hasTape: true,
      tapeColor: "cream",
      tapeRotation: 15,
      icon: (
        <div className="w-full h-full bg-[#24292e] flex items-center justify-center p-2 text-white">
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        </div>
      ),
    },
  ];

  const clusterStyles: Record<ScatterTool["category"], React.CSSProperties> = {
    design: { position: "absolute", left: 0, top: 0, width: "min(48%, 460px)" },
    ai: { position: "absolute", right: 0, top: 0, width: "min(48%, 460px)" },
    coding: { position: "absolute", left: "clamp(0px, 6vw, 72px)", bottom: 0, width: "min(47%, 320px)" },
    deployment: { position: "absolute", right: "clamp(0px, 6vw, 72px)", bottom: 0, width: "min(47%, 280px)" },
  };

  return (
    <div ref={sceneRef} className="relative w-full overflow-visible" style={{ height: "220vh" }}>
      <div ref={containerRef} className="sticky top-0 min-h-screen w-full max-w-5xl mx-auto select-none flex flex-col items-center justify-center overflow-visible py-4 lg:py-8">
      <div className="relative w-full h-[640px] sm:h-[640px] overflow-visible">
      {/* ─── SECTION HEADER WITH PARALLAX ─── */}
      <motion.div
        style={reduceMotion ? undefined : { y: headerY, scale: headerScale }}
        className="pointer-events-none absolute z-30 inset-x-3 top-1/2 -translate-y-1/2 mx-auto text-center sm:inset-x-0 sm:w-[520px]"
      >
          <h2 className="font-sans font-black text-2xl sm:text-5xl text-[#0F172A] tracking-tight leading-[0.98]">
            The Stack Behind the{" "}
            <span className="inline-flex items-center whitespace-nowrap">
              Work
              <motion.img
                src="/pixel-lightning-sticker.png"
                alt="Pixel Lightning"
                whileHover={{ scale: 1.25, rotate: 12 }}
                whileTap={{ scale: 0.95 }}
                className="pointer-events-auto inline-block h-[1.1em] w-auto ml-1.5 align-middle object-contain cursor-pointer drop-shadow-xs select-none -mt-1"
              />
            </span>
          </h2>
      </motion.div>

      {/* ─── 4 CATEGORIZED ORGANIC CLUSTERS WITH SPRING PARALLAX ─── */}
      <div className="absolute inset-0 z-40 w-full overflow-visible">
        {categories.map((cat) => {
          const categoryTools = tools.filter((t) => t.category === cat.id);
          const CatIcon = cat.icon;
          const isTopRow = cat.id === "design" || cat.id === "ai";
          return (
            <motion.div
              key={cat.id}
              style={clusterStyles[cat.id]}
              className={`space-y-3 sm:space-y-5 flex flex-col items-center sm:items-start ${
                hoveredTool?.category === cat.id ? "z-50" : "z-10"
              }`}
            >
              {/* Category Header Banner */}
              <motion.div style={reduceMotion ? undefined : { opacity: groupLabelOpacity }} className="relative inline-block">
                <div className="flex items-center gap-1.5 px-2 sm:px-3 py-1 bg-white border border-slate-200 shadow-2xs rounded-lg font-mono text-[9px] sm:text-xs font-bold text-slate-900 uppercase tracking-wider whitespace-nowrap">
                  <div
                    className="w-4 h-4 rounded flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: cat.accent }}
                  >
                    <CatIcon className="w-2.5 h-2.5" />
                  </div>
                  <span>{cat.num} · {cat.title}</span>
                </div>

                <div className="hidden sm:block absolute -bottom-4 right-0 font-handwriting text-xs text-slate-400 whitespace-nowrap">
                  {cat.doodleNote}
                </div>
              </motion.div>

              {/* Draggable Tool Cards with Unclipped Level Tooltips */}
              <div className={`flex flex-wrap gap-x-1.5 gap-y-4 sm:gap-x-2.5 sm:gap-y-4 justify-center sm:justify-start items-center pt-3 sm:pt-4 w-full min-h-[140px] sm:min-h-[170px] ${isTopRow ? "sm:flex-nowrap" : ""}`}>
                {categoryTools.map((tool, toolIdx) => {
                  const isHovered = hoveredTool?.id === tool.id;
                  const horizontalAlign =
                    toolIdx === 0 && (cat.id === "design" || cat.id === "coding")
                      ? "left-0"
                      : toolIdx === categoryTools.length - 1 && (cat.id === "ai" || cat.id === "deployment")
                        ? "right-0"
                        : "left-1/2 -translate-x-1/2";
                  const arrowHorizontal =
                    toolIdx === 0 && (cat.id === "design" || cat.id === "coding")
                      ? "left-6"
                      : toolIdx === categoryTools.length - 1 && (cat.id === "ai" || cat.id === "deployment")
                        ? "right-6"
                        : "left-1/2 -translate-x-1/2";

                  return (
                    <StackRevealCard
                      key={tool.id}
                      tool={tool}
                      index={tools.findIndex((item) => item.id === tool.id)}
                      progress={storyProgress}
                      stageRef={containerRef}
                      dragConstraints={containerRef}
                      isHovered={isHovered}
                      onHover={setHoveredTool}
                    >
                      {/* Washi Tape Pin on Icon Corner */}
                      {tool.hasTape && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 pointer-events-none z-20">
                          <WashiTape
                            color={tool.tapeColor || "cream"}
                            rotation={tool.tapeRotation || 10}
                            className="w-9 sm:w-10 h-3 sm:h-3.5"
                          />
                        </div>
                      )}

                      {/* App Icon Tile */}
                      <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-[0.8rem] sm:rounded-[1.2rem] overflow-hidden shadow-lg border border-slate-200/80 bg-white group-hover:border-[#2563EB] group-hover:shadow-xl transition-all flex items-center justify-center">
                        {tool.icon}
                      </div>

                      {/* Mini Name Badge */}
                      <SettlingToolName
                        name={tool.name}
                        index={tools.findIndex((item) => item.id === tool.id)}
                        progress={storyProgress}
                      />

                      {/* ─────────────────────────────────────────────────────────────
                          WHY & WHEN HOVER TOOLTIP (SMART PLACEMENT ABOVE OR BELOW)
                          ───────────────────────────────────────────────────────────── */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: isTopRow ? -8 : 8, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: isTopRow ? -8 : 8, scale: 0.95 }}
                            transition={{ duration: 0.15, ease: "easeOut" }}
                            style={{ rotate: 0 }}
                            className={`absolute ${
                              isTopRow ? "top-full mt-3.5" : "bottom-full mb-3.5"
                            } ${horizontalAlign} w-72 sm:w-80 p-3.5 bg-slate-950/95 text-white rounded-xl shadow-2xl border border-slate-700/80 backdrop-blur-md z-[110] pointer-events-none text-left font-sans`}
                          >
                            {/* Pixel-Perfect Pointer Arrow */}
                            {isTopRow ? (
                              <svg
                                className={`absolute -top-2 ${arrowHorizontal} w-4 h-2 overflow-visible pointer-events-none`}
                                viewBox="0 0 16 8"
                              >
                                <polygon points="0,8 8,0 16,8" fill="#020617" />
                                <polyline points="0,8 8,0 16,8" fill="none" stroke="#334155" strokeWidth="1.2" />
                              </svg>
                            ) : (
                              <svg
                                className={`absolute -bottom-2 ${arrowHorizontal} w-4 h-2 overflow-visible pointer-events-none`}
                                viewBox="0 0 16 8"
                              >
                                <polygon points="0,0 8,8 16,0" fill="#020617" />
                                <polyline points="0,0 8,8 16,0" fill="none" stroke="#334155" strokeWidth="1.2" />
                              </svg>
                            )}

                            {/* Tooltip Header */}
                            <div className="flex items-center justify-between pb-2 border-b border-slate-800 font-mono text-[10px]">
                              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                                <span>● {tool.name}</span>
                              </div>
                              <span className="text-slate-400">{tool.categoryName}</span>
                            </div>

                            {/* Why & When Content */}
                            <div className="space-y-2 pt-2 text-xs">
                              <div className="space-y-0.5">
                                <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-blue-400 uppercase">
                                  <HelpCircle className="w-3 h-3" />
                                  <span>WHY I USE IT:</span>
                                </div>
                                <p className="text-slate-200 text-[11px] leading-relaxed pl-4 border-l border-blue-500/50">
                                  {tool.why}
                                </p>
                              </div>

                              <div className="space-y-0.5 pt-1 border-t border-slate-800/80">
                                <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-amber-400 uppercase">
                                  <Clock className="w-3 h-3" />
                                  <span>WHEN I USE IT:</span>
                                </div>
                                <p className="text-slate-300 text-[11px] leading-relaxed pl-4 border-l border-amber-500/50">
                                  {tool.when}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </StackRevealCard>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
      </div>
      </div>
    </div>
  );
};
