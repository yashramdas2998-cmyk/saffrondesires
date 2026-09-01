import React, { useState, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Sparkles, Layers, Cpu, Zap, ArrowRight, ShieldCheck, HeartHandshake } from "lucide-react";
import { PolaroidCard } from "../components/ui/PolaroidCard";
import { StickyNote } from "../components/ui/StickyNote";
import { StampBadge } from "../components/ui/StampBadge";
import { CanvasElement } from "../components/canvas/InteractiveCanvasProvider";

type DisciplineType = "saas-ux" | "ai-products" | "design-systems" | "product-execution";

interface DisciplineData {
  title: string;
  quote: string;
  desc: string;
  tools: string[];
}

const DISCIPLINE_CONTENT: Record<DisciplineType, DisciplineData> = {
  "saas-ux": {
    title: "High-Density Enterprise SaaS",
    quote: "Designing for power users who spend 8 hours a day in your tool.",
    desc: "Complex data grids, multi-step configuration wizards, granular permission matrices, and low-latency navigation. I design for extreme information density without visual clutter or cognitive burnout.",
    tools: ["Information Architecture", "Multi-Tenant Workspaces", "Complex Filters", "Keyboard Shortcuts"],
  },
  "ai-products": {
    title: "AI Tools & PromptOps",
    quote: "Prompt engineering is UX. LLMs without deterministic guardrails fail users.",
    desc: "Designed node-based prompt workflows, token usage cost analyzers, streaming response UI, fallback error states, and multi-model comparison sandboxes for enterprise engineers.",
    tools: ["DAG Node Canvases", "Token Optimization UI", "Streaming States", "Model Comparison Matrix"],
  },
  "design-systems": {
    title: "Scale Design Systems",
    quote: "Tokens over static mocks. If it can't be coded in React, it isn't finished.",
    desc: "Architected component libraries in Figma linked to React/Tailwind tokens. Standardized accessibility, dark mode semantics, high-density table states, and micro-interactions.",
    tools: ["Figma Variables & Tokens", "Radix Primitives", "Tailwind Theme Mapping", "WCAG AAA Accessibility"],
  },
  "product-execution": {
    title: "Speed, Strategy & Code",
    quote: "Bridging the gap between Figma artboards and shipping production code.",
    desc: "I build alongside engineers, review PRs, write clean CSS/React, and iterate in code. Cutting feedback loops from weeks to hours so products reach market fast.",
    tools: ["React / Next.js Prototyping", "Full-Stack Design QA", "Cross-Functional Sprints", "Design Debt Sprints"],
  },
};

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DisciplineType>("saas-ux");
  const sectionRef = useRef<HTMLElement>(null);

  const selected = DISCIPLINE_CONTENT[activeTab];

  // Multi-Plane Scroll Parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    mass: 0.12,
  });

  const yMobius = useTransform(smoothProgress, [0, 1], [-25, 30]);
  const rotateMobius = useTransform(smoothProgress, [0, 1], [-8, -4]);

  const yWorkspace = useTransform(smoothProgress, [0, 1], [30, -35]);
  const rotateWorkspace = useTransform(smoothProgress, [0, 1], [2, 5]);

  const yCenter = useTransform(smoothProgress, [0, 1], [10, -10]);

  const yPortrait = useTransform(smoothProgress, [0, 1], [-30, 35]);
  const rotatePortrait = useTransform(smoothProgress, [0, 1], [5, 2]);

  const ySticky1 = useTransform(smoothProgress, [0, 1], [15, -15]);
  const ySticky2 = useTransform(smoothProgress, [0, 1], [-12, 12]);
  const ySticky3 = useTransform(smoothProgress, [0, 1], [18, -18]);

  return (
    <section ref={sectionRef} id="about" className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative select-none">
      {/* ─────────────────────────────────────────────────────────────
          SECTION HEADER
          ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-200/90 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
            <span className="px-3 py-0.5 bg-white border border-slate-200 text-[#2563EB] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
              <Sparkles size={12} className="text-[#2563EB]" />
              <span>DOSSIER &amp; CRAFT PHILOSOPHY // ABOUT</span>
            </span>
            <span className="text-slate-400">· HYDERABAD</span>
          </div>
          <h2 className="text-knockout font-sans font-black text-3xl sm:text-4xl text-[#0F172A] tracking-tight">
            Meet the Designer Behind the Systems.
          </h2>
        </div>

        <div className="text-knockout font-handwriting text-lg sm:text-xl text-slate-600 -rotate-1 select-none whitespace-nowrap sm:shrink-0">
          roots in kerala 🌴 · raised in chhattisgarh 🏔️ · now in hyderabad 🏛️
        </div>
      </div>

      {/* Main Composition: Stacked Workspace Photos (Left), Bio & Stamps (Center), Real Portrait (Right) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left Stack: Stacked Workspace & Team Photos */}
        <div className="md:col-span-3 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[260px] h-[340px] flex items-center justify-center">
            {/* 1. Bottom Photo: Mobius Crew */}
            <CanvasElement
              id="about-photo-mobius"
              className="absolute top-6 -left-2 z-10 hover:z-30 transition-all cursor-grab active:cursor-grabbing"
            >
              <motion.div
                style={{ y: yMobius, rotate: rotateMobius }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="relative"
              >
                <PolaroidCard
                  caption="mobius crew 🚀"
                  rotation={-7}
                  isPortrait={false}
                  imageSrc="/team-mobius.jpg"
                />
              </motion.div>
            </CanvasElement>

            {/* 2. Top Photo: Workspace */}
            <CanvasElement
              id="about-photo-workspace"
              className="absolute top-0 right-0 z-20 hover:z-30 transition-all cursor-grab active:cursor-grabbing"
            >
              <motion.div
                style={{ y: yWorkspace, rotate: rotateWorkspace }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                className="relative"
              >
                <PolaroidCard
                  caption="my workspace 🪴"
                  rotation={4}
                  isPortrait={false}
                  imageSrc="/workspace.jpg"
                />
              </motion.div>
            </CanvasElement>
          </div>
        </div>

        {/* Center: Badge + Statement + Interactive Craft Stamps */}
        <CanvasElement id="about-bio-center" className="md:col-span-6 flex flex-col items-center text-center space-y-6">
          <motion.div
            style={{ y: yCenter }}
            className="w-full flex flex-col items-center text-center space-y-6"
          >
            <div className="px-4 py-1 bg-white border border-slate-200/80 rounded-[6px] shadow-2xs">
              <span className="font-mono text-xs font-bold text-[#0F172A] tracking-wider uppercase">
                ENTERPRISE SAAS · AI TOOLS · LOW-CODE CANVAS
              </span>
            </div>

            <div className="space-y-2.5 max-w-lg">
              <h3 className="text-knockout font-sans font-black text-2xl sm:text-3xl text-[#0F172A] tracking-tight leading-tight">
                I design high-density software for Enterprise SaaS, AI, and Low-Code tools.
              </h3>
              <p className="text-knockout font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
                4+ years taking complex systems from 0 to 1 across developer platforms, finTech pipelines, and AI agent builders — turning deep engineering capabilities into self-serve products. 🚀
              </p>
            </div>

            {/* 4 Craft Stamp Badges */}
            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <StampBadge
                  name="SaaS UX & Workflows"
                  color="yellow"
                  iconType="dots"
                  selected={activeTab === "saas-ux"}
                  onClick={() => setActiveTab("saas-ux")}
                />
                <StampBadge
                  name="AI Products & PromptOps"
                  color="blue"
                  iconType="palette"
                  selected={activeTab === "ai-products"}
                  onClick={() => setActiveTab("ai-products")}
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <StampBadge
                  name="Design Systems"
                  color="pink"
                  iconType="puzzle"
                  selected={activeTab === "design-systems"}
                  onClick={() => setActiveTab("design-systems")}
                />
                <StampBadge
                  name="Product Execution"
                  color="green"
                  iconType="eyes"
                  selected={activeTab === "product-execution"}
                  onClick={() => setActiveTab("product-execution")}
                />
              </div>
            </div>

            {/* Selected Discipline Inspector */}
            <div className="w-full p-4 bg-white border border-slate-200/90 rounded-xl shadow-2xs text-left font-sans text-xs space-y-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 font-mono">
                <span className="font-bold text-[#0F172A] uppercase">● {selected.title}</span>
                <span className="text-slate-400">PRACTICE &amp; TOOLKIT</span>
              </div>
              <p className="font-handwriting text-xl text-[#0F172A] leading-snug">
                “{selected.quote}”
              </p>
              <p className="text-slate-600 text-xs leading-relaxed font-sans">
                {selected.desc}
              </p>
              <div className="flex flex-wrap gap-1 pt-1">
                {selected.tools.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-slate-50 border border-slate-200/80 rounded text-[11px] font-mono text-slate-700">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </CanvasElement>

        {/* Right Column: Yash Portrait Photo */}
        <div className="md:col-span-3 flex flex-col items-center justify-center relative">
          <CanvasElement id="about-photo-portrait" className="w-full flex justify-center">
            <motion.div
              style={{ y: yPortrait, rotate: rotatePortrait }}
              whileHover={{ scale: 1.04, transition: { duration: 0.2 } }}
              className="w-full flex justify-center relative"
            >
              <PolaroidCard
                caption="yash · hyderabad ✨"
                rotation={4}
                isPortrait={true}
                imageSrc="/yash-portrait.jpg"
              />

              <motion.div
                whileHover={{ scale: 1.15, rotate: 6 }}
                whileTap={{ scale: 0.95 }}
                className="absolute -top-10 -right-8 z-50 cursor-pointer pointer-events-auto filter drop-shadow-[0_14px_28px_rgba(0,0,0,0.25)] select-none"
              >
                <img
                  src="/pixel-designer-sticker.png"
                  alt="Pixel Designer Sticker"
                  className="w-28 sm:w-32 md:w-36 h-auto object-contain pointer-events-none drop-shadow-sm"
                />
              </motion.div>
            </motion.div>
          </CanvasElement>
        </div>
      </div>



      {/* ─────────────────────────────────────────────────────────────
          TACTILE BULLETIN CANVAS (BONUS INTERACTIVE STICKY PLAYGROUND)
          ───────────────────────────────────────────────────────────── */}
      <div className="mt-12 pt-8 border-t border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0F172A] uppercase tracking-wider">
            <span className="px-2.5 py-0.5 bg-[#FEF08A] border border-[#FACC15] rounded text-[#854D0E]">
              STICKY NOTES
            </span>
            <span>TACTILE PLAYGROUND CANVAS</span>
          </div>
          <span className="font-handwriting text-base text-slate-400 select-none hidden sm:inline">
            (click &amp; drag notes around the canvas! 📝)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <CanvasElement id="about-sticky-mindset">
            <motion.div style={{ y: ySticky1 }}>
              <StickyNote
                badge="THE MINDSET"
                title="Design + Engineering Empathy"
                color="yellow"
                rotation={-3}
                content="I don't just hand off Figma links. I think in flexbox, state machines, edge cases, and API limits so designs actually make it to production flawlessly."
              />
            </motion.div>
          </CanvasElement>

          <CanvasElement id="about-sticky-complexity">
            <motion.div style={{ y: ySticky2 }}>
              <StickyNote
                badge="THE SPECIALTY"
                title="Taming Enterprise Density"
                color="green"
                rotation={2}
                content="Give me a 100-column data grid with 15 nested filter rules. My job is making that feel as lightweight and intuitive as a consumer app."
              />
            </motion.div>
          </CanvasElement>

          <CanvasElement id="about-sticky-velocity">
            <motion.div style={{ y: ySticky3 }}>
              <StickyNote
                badge="THE VELOCITY"
                title="Fast Interactive Prototypes"
                color="pink"
                rotation={-1}
                content="Static mockups hide UX flaws. I prototype interactions with real state and micro-interactions early to validate workflows with customers and PMs."
              />
            </motion.div>
          </CanvasElement>
        </div>
      </div>
    </section>
  );
};
