import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMousePosition } from "../../hooks/useMousePosition";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { Sparkles, X, ArrowRight } from "lucide-react";

interface CustomCursorProps {
  hideCollaborators?: boolean;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ hideCollaborators = false }) => {
  const mouse = useMousePosition();
  const reducedMotion = useReducedMotion();
  const [cursorLabel, setCursorLabel] = useState<string>("You");
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return (
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches
    );
  });

  useEffect(() => {
    if (!isTouchDevice && !reducedMotion) {
      document.body.classList.add("custom-cursor-active");
    } else {
      document.body.classList.remove("custom-cursor-active");
    }
    return () => {
      document.body.classList.remove("custom-cursor-active");
    };
  }, [isTouchDevice, reducedMotion]);

  // Fully Autonomous Unanchored Yash Position
  const [yashPos, setYashPos] = useState({ x: 180, y: 140 });

  // Collaborator Team Positions (Tightly Anchored Directly to Yash)
  const [pmPos, setPmPos] = useState({ x: -100, y: 100 });
  const [devPos, setDevPos] = useState({ x: 1200, y: 150 });
  const [backendPos, setBackendPos] = useState({ x: 500, y: 900 });

  // Collaborator Speech Badges (EMPTY by default; comments only show when actively speaking/typing)
  const [pmSpeech, setPmSpeech] = useState<string>("");
  const [devSpeech, setDevSpeech] = useState<string>("");
  const [backendSpeech, setBackendSpeech] = useState<string>("");

  // Dynamic Talking Assistant Dialogues with Live Typewriter Animation (EMPTY when idle)
  const [yashSpeech, setYashSpeech] = useState<string>("");
  const [displayedSpeech, setDisplayedSpeech] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [showAssistantMenu, setShowAssistantMenu] = useState<boolean>(false);
  const [isFrameToolActive, setIsFrameToolActive] = useState<boolean>(false);
  const [cursorScale, setCursorScale] = useState<number>(1);
  const [clickRipple, setClickRipple] = useState<{ x: number; y: number; id: number } | null>(null);

  const [isHoveringLink, setIsHoveringLink] = useState<boolean>(false);
  const [hoverContextLabel, setHoverContextLabel] = useState<string | null>(null);
  const [heroCursorPos, setHeroCursorPos] = useState({ x: 0, y: 0, rotate: 0, active: false });
  const [isInHeroSection, setIsInHeroSection] = useState<boolean>(true);
  const [isInAboutSection, setIsInAboutSection] = useState<boolean>(false);

  useEffect(() => {
    const handlePointerOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) {
        setHoverContextLabel(null);
        setIsHoveringLink(false);
        return;
      }

      const explicitAction = target.closest<HTMLElement>("[data-cursor-action]")?.dataset.cursorAction;
      if (explicitAction) {
        setHoverContextLabel(explicitAction.toUpperCase());
        setIsHoveringLink(true);
        return;
      }

      // 1. Case Study / Project Cards
      const projectCard = target.closest("article, [data-project-id], [id^='project-']");
      if (projectCard) {
        setHoverContextLabel("READ CASE STUDY");
        setIsHoveringLink(true);
        return;
      }

      const text = (target.textContent || "").trim().toLowerCase();
      const aria = (target.getAttribute("aria-label") || "").toLowerCase();

      // 2. Skim / Deep Dive Mode Toggle
      if (text.includes("skim") || text.includes("deep dive") || aria.includes("skim")) {
        setHoverContextLabel("Switch Reader Mode ⚡");
        setIsHoveringLink(true);
        return;
      }

      // 3. Figma / Prototype / External Link
      if (
        text.includes("figma") ||
        text.includes("prototype") ||
        text.includes("github") ||
        text.includes("resume") ||
        Boolean(target.closest("a[target='_blank']"))
      ) {
        setHoverContextLabel("OPEN");
        setIsHoveringLink(true);
        return;
      }

      // 4. Contact / Email / Connect Buttons
      if (
        text.includes("contact") ||
        text.includes("email") ||
        text.includes("hire") ||
        text.includes("send") ||
        text.includes("connect")
      ) {
        setHoverContextLabel(text.includes("copy") || aria.includes("copy") ? "COPY" : "OPEN");
        setIsHoveringLink(true);
        return;
      }

      // 5. Canvas Editor / Interactive Tools
      if (
        target.closest("[data-canvas-tool]") ||
        text.includes("canvas") ||
        text.includes("grid") ||
        text.includes("editor")
      ) {
        setHoverContextLabel("DRAG");
        setIsHoveringLink(true);
        return;
      }

      // 6. Navigation items
      if (target.closest("nav a, nav button, [role='navigation'] a")) {
        setHoverContextLabel("VIEW");
        setIsHoveringLink(true);
        return;
      }

      // 7. General Buttons & Interactive Elements
      const interactive = target.closest("a, button, [role='button'], input, select, textarea");
      if (interactive) {
        const rawBtnText = (interactive.textContent || "").trim().replace(/[\n\r]+/g, " ");
        if (rawBtnText && rawBtnText.length > 0 && rawBtnText.length < 22) {
          setHoverContextLabel("VIEW");
        } else {
          setHoverContextLabel("VIEW");
        }
        setIsHoveringLink(true);
        return;
      }

      setHoverContextLabel(null);
      setIsHoveringLink(false);
    };

    window.addEventListener("mouseover", handlePointerOver, { passive: true });
    return () => window.removeEventListener("mouseover", handlePointerOver);
  }, []);

  const prevInAboutRef = useRef<boolean>(false);
  const aboutCycleRef = useRef<number>(0);
  const snapAboutPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (isInAboutSection && !prevInAboutRef.current) {
      activeSectionRef.current = "about";
      const aboutEl = document.getElementById("about");
      const r = aboutEl?.getBoundingClientRect();
      if (r) {
        const cx = Math.max(220, Math.min(window.innerWidth - 320, r.left + r.width * 0.45));
        const cy = Math.max(170, Math.min(window.innerHeight - 190, Math.max(window.innerHeight * 0.46, r.top + r.height * 0.52)));
        snapAboutPosRef.current = { x: cx, y: cy };
      }
      if (scriptTimeoutRef.current) clearTimeout(scriptTimeoutRef.current);
      isPlayingScript.current = false;
      const script =
        aboutCycleRef.current === 0
          ? SECTION_CONVERSATIONS.about
          : COLLABORATION_SCRIPTS[(aboutCycleRef.current - 1) % COLLABORATION_SCRIPTS.length];
      aboutCycleRef.current += 1;
      playConversationChain(script);
    } else if (!isInAboutSection && prevInAboutRef.current) {
      if (scriptTimeoutRef.current) clearTimeout(scriptTimeoutRef.current);
      isPlayingScript.current = false;
      setPmSpeech("");
      setDevSpeech("");
      setBackendSpeech("");
      setYashSpeech("");
    }
    prevInAboutRef.current = isInAboutSection;
  }, [isInAboutSection]);

  useEffect(() => {
    if (!isInAboutSection) return;
    const interval = setInterval(() => {
      if (!isPlayingScript.current) {
        const nextScript =
          COLLABORATION_SCRIPTS[aboutCycleRef.current % COLLABORATION_SCRIPTS.length];
        aboutCycleRef.current += 1;
        playConversationChain(nextScript);
      }
    }, 6500);
    return () => clearInterval(interval);
  }, [isInAboutSection]);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.9;
      const isHero = window.scrollY < heroHeight;
      setIsInHeroSection(isHero);
      const aboutRect = document.getElementById("about")?.getBoundingClientRect();
      const inAbout = Boolean(
        aboutRect && aboutRect.top < window.innerHeight * 0.65 && aboutRect.bottom > window.innerHeight * 0.35
      );
      setIsInAboutSection(inAbout);
      if (inAbout) {
        activeSectionRef.current = "about";
      }

      if (isHero) {
        const progress = Math.min(1, Math.max(0, window.scrollY / heroHeight));
        const screenW = window.innerWidth;
        const screenH = window.innerHeight;

        if (progress <= 0.30) {
          const p = progress / 0.30;
          const w = Math.round(1440 * p);
          const h = Math.round(900 * p);
          setCursorLabel(`Dragging #hero (${w} × ${h}) 📐`);

          const startX = screenW * 0.15;
          const startY = screenH * 0.22;
          const targetX = screenW * 0.85;
          const targetY = screenH * 0.78;

          const posX = startX + (targetX - startX) * p;
          const posY = startY + (targetY - startY) * p;

          // Velocity-Based Drag Tilt (0° -> 12° -> -6°)
          const rotate = p <= 0.5 ? p * 2 * 12 : 12 - (p - 0.5) * 2 * 18;
          setHeroCursorPos({ x: posX, y: posY, rotate, active: true });
        } else if (progress <= 0.65) {
          setCursorLabel("Text Tool [T] ✍️");
          const p = (progress - 0.30) / 0.35;
          const posX = screenW * 0.25 + screenW * 0.45 * p;
          const posY = screenH * 0.46;
          setHeroCursorPos({ x: posX, y: posY, rotate: -6 * (1 - p), active: true });
        } else {
          setCursorLabel("Yash (Me) ✨");
          setHeroCursorPos((prev) => ({ ...prev, active: false }));
        }
      } else {
        setHeroCursorPos((prev) => ({ ...prev, active: false }));
        if (!activeProjectRef.current) {
          setCursorLabel("You");
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const lastUserPos = useRef({ x: 0, y: 0, time: Date.now() });
  const speechTimeout = useRef<any>(null);
  const activeSectionRef = useRef<string>("hero");
  const introStartTime = useRef<number>(Date.now());
  const isIntroSkipped = useRef<boolean>(false);

  // 5-second project hover prompt auto-dismissal refs
  const activeProjectRef = useRef<string | null>(null);
  const promptShownRef = useRef<boolean>(false);
  const promptTimeoutRef = useRef<any>(null);

  // Standup Comedian Product Designer dialogue banks (Homepage & Case Study Sections)
  const sectionDialogues: Record<string, string[]> = {
    // ─── HOMEPAGE SECTIONS (SHORT & PUNCHY) ───
    hero: [
      "Vibe coded this whole site! ✨",
      "Designing AI so humans nap more 🤖",
      "Behind clean UI is TypeScript tears 💻",
      "Pair designing! (Fee: 1 chai ☕)",
      "Translating 'make it pop' to 8px 📐",
      "80% auto-layout, 20% panic 😂",
    ],
    stack: [
      "Hover icons to see production usage 🔍",
      "Claude + Antigravity = Pure Speed ⚡",
      "Drag the tool icons around! 🎨",
      "TypeScript saves my sanity 🛡️",
      "Vercel edge shipping ☕",
    ],
    work: [
      "Mobius ₹100Cr+ enterprise deal 🥟",
      "PaisaPop: 9 screens to 5 📉",
      "PromptFlow: Token bill shock fix 💸",
      "Lucio: 60% faster legal audits ⚖️",
      "Interactive simulators below 🍿",
    ],
    about: [
      "Real desk: 1 surviving plant 🪴",
      "Kerala 🌴 ➔ Hyderabad 🏛️",
      "State machines > static wires 🖼️",
      "Claude AI + Figma MCP = 4h build 🍕",
      "Drag the sticky notes! 📝",
    ],
    testimonials: [
      "Real reviews from my team 💙",
      "Approved after 40 Figma notes 😂",
      "Good design is a team sport 🤝",
      "They tolerate my shortcuts ⚡",
    ],
    experience: [
      "4+ years in Enterprise SaaS 🏆",
      "0 critical bugs in 18 sprints 🖨️",
      "FinTech to AI node canvas 🚀",
      "Tokens synced to React DOM 💻",
    ],
    contact: [
      "Slide into my inbox! ✉️",
      "Coffee tolerance: Enterprise ☕",
      "Let's build together! 🚀",
      "Available immediately ✨",
    ],

    // ─── CASE STUDY SECTIONS ───
    cover: [
      "Deal before data! 70% drop fix 💡",
      "16:9 hero case study frame 🖼️",
      "Figma Prototype linked above! 🚀",
    ],
    context: [
      "First-time borrower profile 📱",
      "Zero credit history dignity 🛡️",
      "RBI compliance balance ⚖️",
    ],
    "current-journey": [
      "Look at that drop-off cliff! 📉",
      "Early PAN request is dark UX 🚫",
      "Hidden interest rates 🤦‍♂️",
    ],
    "the-numbers": [
      "9 screens down to 5 (-44%) 📊",
      "Terms visible on Screen 2 ✨",
      "Drop-off fell to under 30% 🚀",
    ],
    scope: [
      "6-week sprint milestones 📅",
      "Week 3: IA debates with Risk 🤯",
      "Week 6: 12-state machines 🎨",
    ],
    research: [
      "Audited Slice, KreditBee, Navi 🔍",
      "Treat users like customers 🤝",
      "FigJam teardowns synthesized 📝",
    ],
    competitive: [
      "Upfront terms crush black-box 🏆",
      "Automated AA parsing fallback ⚡",
    ],
    insights: [
      "Show value before identity 💡",
      "Transparency builds trust 🤝",
    ],
    "problem-restatement": [
      "How Might We questions 📝",
      "Kill video selfie roadblock 🧠",
    ],
    "verification-strategy": [
      "3-tier eligibility decision tree 🌳",
      "Simulate fast-path above! ⚡",
      "Zero dead-end screens 🚫",
    ],
    "design-principles": [
      "5 Traceable Principles 📐",
      "Transparency over black-box ✨",
      "Deterministic validation 🛡️",
    ],
    moscow: [
      "MoSCoW sprint scoping 🎯",
      "20s KYC auto-fetch priority ⏱️",
    ],
    "initial-exploration": [
      "Direction C won testing 🎨",
      "Direction A had cognitive fatigue 📱",
    ],
    critique: [
      "Risk & Compliance critique 😅",
      "3-tier eligibility model 🤝",
    ],
    iterations: [
      "Static wires ➔ State machines 🔄",
      "Screen 2 EMI slider butter 🧈",
    ],
    "final-experience": [
      "2-phase swimlane flow 🏗️",
      "Deal: 30s ➔ KYC: 4m ⏱️",
    ],
    "key-screens": [
      "5 Final screens! Try demo 📱⚡",
      "Drag loan slider on Screen 2 💰",
      "Zero redundant forms 🎯",
    ],
    "edge-cases": [
      "12 Edge cases state machine 🛡️",
      "OCR bank fallback in 1.2s ⚡",
      "Graceful network drops 📡",
    ],
    reflection: [
      "Shipped V2 in production! ✨",
      "Figma file linked above 🎨",
      "Let's build together! ✉️",
    ],
  };

  // Typewriter effect: types out character-by-character
  useEffect(() => {
    if (!yashSpeech) return;
    setIsTyping(true);
    let currentIdx = 0;
    setDisplayedSpeech("");

    const speedMs = yashSpeech.length > 25 ? 14 : 20;
    const interval = setInterval(() => {
      currentIdx++;
      setDisplayedSpeech(yashSpeech.slice(0, currentIdx));
      if (currentIdx >= yashSpeech.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, speedMs);

    return () => clearInterval(interval);
  }, [yashSpeech]);

  // Comedy dialogue banks for collaborator cursors (SHORT & PUNCHY)
  const pmJokes = [
    "Yash turned my vague brief into an actual product. Rude. 🎯",
    "I said ‘make it pop.’ He brought metrics. Show-off. 📊",
    "His edge-case list has edge cases. We are safe. 🛡️",
    "Quick 5-min sync? Yash already solved it. 📅",
    "He asks ‘why’ until the roadmap develops self-awareness. 😂",
    "Figma: +48 notes. Somehow all of them useful. ✨",
    "I brought scope creep. Yash brought information architecture. 🧭",
    "The board loved it. I will accept partial credit. 🏆",
    "He made the complex flow look obvious again. Suspicious. 🤨",
    "Team bonus: one samosa and a flawless handoff. 🥟",
  ];

  const devJokes = [
    "Yash named every state. I had nothing to complain about. 😭",
    "His handoff was so clean I checked the wrong file twice. 🧼",
    "No 7.5px radius. He respects engineers and integers. 🤝",
    "He prototypes the edge cases before I can say ‘later.’ ⚡",
    "The Figma tokens matched production. Actual witchcraft. 🪄",
    "Safari broke it. Yash had already designed the fallback. 🦁",
    "I opened Dev Mode and briefly felt unemployed. 😂",
    "The animation has reduced motion too. Of course it does. ♿",
    "Zero mystery spacing. My debugger misses him. 📐",
    "Vite built in 2.5s; Yash reviewed it in 2.4. 🔥",
    "He can read console errors. Designer DLC unlocked. 💻",
  ];

  const backendJokes = [
    "Yash designed the empty state before my API had data. Respect. 🗄️",
    "Returned 200 OK. His UX even made empty arrays useful. 🤡",
    "He asked about latency before the PM asked about gradients. ⚡",
    "The error copy is clearer than my logs. Slightly offended. 😂",
    "Yash mapped permissions. Security finally smiled. 🔐",
    "LLM: 4s. His loading state: somehow worth waiting for. ✨",
    "He understands 200, 400, 500—and stakeholder emotions. 🧠",
    "AWS bill is scary. His flows are not. 💸",
    "Zero rollback today. Credit to the annoyingly thorough designer. 🛡️",
    "Even the webhook failure has a pleasant recovery path. Show-off. 🔁",
  ];

  const pmTimeout = useRef<any>(null);
  const devTimeout = useRef<any>(null);
  const backendTimeout = useRef<any>(null);
  const isPlayingScript = useRef<boolean>(false);
  const scriptTimeoutRef = useRef<any>(null);

  interface BanterTurn {
    speaker: "pm" | "dev" | "backend" | "yash";
    text: string;
    durationMs?: number;
  }

  // Section-specific contextual team conversations (Hero, Work, Stack, About, Process, Experience, Testimonials, Contact)
  const SECTION_CONVERSATIONS: Record<string, BanterTurn[]> = {
    hero: [
      { speaker: "pm", text: "I think button isn't highlighted properly 🤔", durationMs: 4400 },
      { speaker: "yash", text: "It's token primary-600. Want it to shoot lasers? 💀", durationMs: 4600 },
      { speaker: "dev", text: "Contrast is 18:1, please no blinking red CSS 😭", durationMs: 4200 },
      { speaker: "backend", text: "Clicks tracked in PostHog, chill out 😂", durationMs: 4200 },
    ],
    work: [
      { speaker: "pm", text: "Mobius closed ₹100Cr+ deal! 💰", durationMs: 4400 },
      { speaker: "yash", text: "Unified 0➔1 node builder 🚀", durationMs: 4400 },
      { speaker: "dev", text: "60fps interactive demo live! 📱", durationMs: 4200 },
      { speaker: "backend", text: "50k nodes, zero downtime 🛡️", durationMs: 4200 },
    ],
    stack: [
      { speaker: "pm", text: "Why so many tools in stack? 🧰", durationMs: 4200 },
      { speaker: "yash", text: "Hover to see why & when 🔍", durationMs: 4400 },
      { speaker: "dev", text: "Figma + Claude = God mode ⚡", durationMs: 4200 },
      { speaker: "backend", text: "Vercel edge is 8ms worldwide 🌍", durationMs: 4200 },
    ],
    about: [
      { speaker: "pm", text: "Is that your real desk Yash? 🪴", durationMs: 4200 },
      { speaker: "yash", text: "Yep, 1 plant surviving in Hyd ✨", durationMs: 4400 },
      { speaker: "dev", text: "Drag the polaroids around! 📝", durationMs: 4200 },
      { speaker: "backend", text: "Coffee intake is enterprise ☕", durationMs: 4200 },
    ],
    process: [
      { speaker: "pm", text: "Can we skip Phase 1 research? 😅", durationMs: 4200 },
      { speaker: "yash", text: "No! Deal before data always 💡", durationMs: 4400 },
      { speaker: "dev", text: "Edge cases saved 40h dev time 🛡️", durationMs: 4200 },
      { speaker: "backend", text: "Clean architecture = 0 bugs 🎉", durationMs: 4200 },
    ],
    experience: [
      { speaker: "pm", text: "4+ years Enterprise SaaS? 🏆", durationMs: 4200 },
      { speaker: "yash", text: "FinTech to AI node canvas 🚀", durationMs: 4400 },
      { speaker: "dev", text: "0 critical bugs in 18 sprints 💻", durationMs: 4200 },
      { speaker: "backend", text: "Promoted to Senior Designer 🌟", durationMs: 4200 },
    ],
    testimonials: [
      { speaker: "pm", text: "Who wrote these reviews? 💬", durationMs: 4200 },
      { speaker: "yash", text: "Real PMs & Leads I worked with 💙", durationMs: 4400 },
      { speaker: "dev", text: "Tulasi approved after 40 notes 😂", durationMs: 4200 },
      { speaker: "backend", text: "Zero hostage situations 🤝", durationMs: 4200 },
    ],
    contact: [
      { speaker: "pm", text: "Visitor scrolled to the end! 🚀", durationMs: 4200 },
      { speaker: "yash", text: "Hit copy email to hire me ✉️", durationMs: 4400 },
      { speaker: "dev", text: "Available immediately! ⚡", durationMs: 4200 },
      { speaker: "backend", text: "Let's build something crazy 🔥", durationMs: 4200 },
    ],
  };

  const COLLABORATION_SCRIPTS: BanterTurn[][] = [
    // 1. The 'Quick' Scope Creep
    [
      { speaker: "pm", text: "Quick AI toggle by Thursday? 🤖", durationMs: 4400 },
      { speaker: "yash", text: "Needs 14 states & 3 weeks UX ✨", durationMs: 4400 },
      { speaker: "dev", text: "RIP my weekend plans 💀", durationMs: 4200 },
      { speaker: "backend", text: "DB schema is locked bro 😂", durationMs: 4400 },
      { speaker: "pm", text: "Okay, standard dropdown it is 😅", durationMs: 4000 },
    ],

    // 2. Friday 5 PM Production Release
    [
      { speaker: "pm", text: "Can we deploy right now? 🚀", durationMs: 4200 },
      { speaker: "dev", text: "Friday 5 PM is a war crime 😭", durationMs: 4400 },
      { speaker: "backend", text: "I pre-typed 'git revert' 💻", durationMs: 4200 },
      { speaker: "yash", text: "At least the 404 looks pretty ✨", durationMs: 4400 },
      { speaker: "pm", text: "Monday 9 AM it is 🫡", durationMs: 4000 },
    ],

    // 3. Figma vs Code Handoff
    [
      { speaker: "dev", text: "Why 4 nested frames in Figma? 📐", durationMs: 4400 },
      { speaker: "yash", text: "Flexbox & Subgrid integrity! 🎨", durationMs: 4400 },
      { speaker: "pm", text: "Does this boost conversion 14%? 📈", durationMs: 4000 },
      { speaker: "backend", text: "As long as API returns 200 OK 😂", durationMs: 4200 },
      { speaker: "dev", text: "Tokens synced without conflicts 🚀", durationMs: 4200 },
    ],

    // 4. The ₹100Cr+ Enterprise Win & Samosa Bonus
    [
      { speaker: "pm", text: "Mobius closed ₹100Cr+ deal! 💰", durationMs: 4400 },
      { speaker: "yash", text: "Unified 0➔1 node builder 🚀", durationMs: 4400 },
      { speaker: "backend", text: "50k nodes, 99.99% uptime 🛡️", durationMs: 4200 },
      { speaker: "dev", text: "0 critical bugs in 18 sprints 🎉", durationMs: 4000 },
      { speaker: "pm", text: "Team bonus: 1 cold samosa 🥟", durationMs: 4200 },
    ],

    // 5. The PaisaPop Drop-Off Post-Mortem
    [
      { speaker: "yash", text: "PaisaPop: 9 screens down to 5 📉", durationMs: 4400 },
      { speaker: "pm", text: "KYC drop-off dropped from 70% 🚀", durationMs: 4200 },
      { speaker: "backend", text: "AA bank auto-fetch in 1.2s ⚡", durationMs: 4200 },
      { speaker: "dev", text: "60fps slider demo live! 📱", durationMs: 4200 },
      { speaker: "yash", text: "Deal before data ✨", durationMs: 4200 },
    ],

    // 6. AI Hype vs Real Product Utility
    [
      { speaker: "pm", text: "Can we add AI sparkles everywhere? ✨", durationMs: 4200 },
      { speaker: "yash", text: "Without UX, it's just confetti 🤖", durationMs: 4400 },
      { speaker: "backend", text: "LLM latency is 4.8 seconds 🥶", durationMs: 4200 },
      { speaker: "dev", text: "Regex does it in 3ms ⚡", durationMs: 4000 },
      { speaker: "pm", text: "True. Let's keep it 10x useful 🎯", durationMs: 4000 },
    ],

    // 7. Visitor Speedrunning the Portfolio
    [
      { speaker: "pm", text: "Visitor is speedrunning! 🏎️💨", durationMs: 4200 },
      { speaker: "dev", text: "Testing all Framer springs ⚡", durationMs: 4200 },
      { speaker: "backend", text: "Server latency solid at 8ms 📊", durationMs: 4200 },
      { speaker: "yash", text: "Try the live simulators below! 🍿", durationMs: 4400 },
      { speaker: "pm", text: "Hire Yash before rivals do! ✉️", durationMs: 4200 },
    ],

    // 8. Design Tokens & Dark Mode
    [
      { speaker: "dev", text: "Who hardcoded hex in PR? 🚨", durationMs: 4200 },
      { speaker: "yash", text: "Figma tokens are CSS-synced 🎨", durationMs: 4400 },
      { speaker: "backend", text: "I only know 200 and 500 😂", durationMs: 4200 },
      { speaker: "pm", text: "Dark mode looks sick, ship it! 🌓", durationMs: 4200 },
      { speaker: "dev", text: "Merged cleanly to main 🚀", durationMs: 4000 },
    ],

    // 9. The suspiciously clean handoff
    [
      { speaker: "dev", text: "Where are the missing states? I need drama. 🔍", durationMs: 4200 },
      { speaker: "yash", text: "Page 47. Empty, error, loading, success. ✨", durationMs: 4400 },
      { speaker: "backend", text: "He even designed the timeout I denied existed. 😶", durationMs: 4300 },
      { speaker: "pm", text: "Great. I will present this as alignment. 😂", durationMs: 4200 },
      { speaker: "dev", text: "Annoyingly excellent handoff, Yash. 🚀", durationMs: 4200 },
    ],

    // 10. Pixel perfection versus reality
    [
      { speaker: "pm", text: "Can anyone see that 2px gap? 🤏", durationMs: 4100 },
      { speaker: "dev", text: "Yash can. From Hyderabad. With one eye closed. 👁️", durationMs: 4400 },
      { speaker: "backend", text: "He also found my 2-second API gap. Rude, but useful. ⚡", durationMs: 4400 },
      { speaker: "yash", text: "Details are where trust hides. 🎯", durationMs: 4200 },
      { speaker: "pm", text: "Fine. The pixels and the metrics both improved. 🏆", durationMs: 4200 },
    ],

    // 11. Designer who reads the logs
    [
      { speaker: "backend", text: "Why is the designer reading my logs? 🫣", durationMs: 4200 },
      { speaker: "yash", text: "Because 'something went wrong' is not UX. 😌", durationMs: 4300 },
      { speaker: "dev", text: "He fixed the flow before I finished reproducing it. 💀", durationMs: 4300 },
      { speaker: "pm", text: "Cross-functional collaboration, sponsored by Yash. 🤝", durationMs: 4200 },
      { speaker: "backend", text: "Keep him. He makes our errors look intentional. ✨", durationMs: 4200 },
    ],
  ];

  const triggerPmTalk = (phrase?: string, durationMs: number = 4600) => {
    if (pmTimeout.current) clearTimeout(pmTimeout.current);
    const p = phrase || pmJokes[Math.floor(Math.random() * pmJokes.length)];
    setPmSpeech(p);
    pmTimeout.current = setTimeout(() => {
      setPmSpeech("");
    }, durationMs);
  };

  const triggerDevTalk = (phrase?: string, durationMs: number = 4600) => {
    if (devTimeout.current) clearTimeout(devTimeout.current);
    const p = phrase || devJokes[Math.floor(Math.random() * devJokes.length)];
    setDevSpeech(p);
    devTimeout.current = setTimeout(() => {
      setDevSpeech("");
    }, durationMs);
  };

  const triggerBackendTalk = (phrase?: string, durationMs: number = 4600) => {
    if (backendTimeout.current) clearTimeout(backendTimeout.current);
    const p = phrase || backendJokes[Math.floor(Math.random() * backendJokes.length)];
    setBackendSpeech(p);
    backendTimeout.current = setTimeout(() => {
      setBackendSpeech("");
    }, durationMs);
  };

  const triggerYashTalk = (phrase: string, durationMs: number = 4600) => {
    if (speechTimeout.current) clearTimeout(speechTimeout.current);
    setYashSpeech(phrase);
    speechTimeout.current = setTimeout(() => {
      setYashSpeech("");
    }, durationMs);
  };

  const playConversationChain = (script: BanterTurn[]) => {
    if (isPlayingScript.current) return;
    isPlayingScript.current = true;

    let currentStep = 0;

    const runNextStep = () => {
      if (currentStep >= script.length) {
        isPlayingScript.current = false;
        return;
      }

      const turn = script[currentStep];
      const duration = turn.durationMs || 4400;

      if (turn.speaker === "pm") triggerPmTalk(turn.text, duration);
      else if (turn.speaker === "dev") triggerDevTalk(turn.text, duration);
      else if (turn.speaker === "backend") triggerBackendTalk(turn.text, duration);
      else if (turn.speaker === "yash") triggerYashTalk(turn.text, duration);

      currentStep++;
      scriptTimeoutRef.current = setTimeout(runNextStep, duration + 850);
    };

    runNextStep();
  };

  const handleGuideAction = (sectionId: string, customMessage: string) => {
    setShowAssistantMenu(false);
    triggerYashTalk(customMessage, 4500);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Skip listener
  useEffect(() => {
    const handleSkip = () => {
      isIntroSkipped.current = true;
      setIsFrameToolActive(false);
      setPmSpeech("PM");
      setDevSpeech("Frontend Dev");
      setBackendSpeech("Backend Dev");
      triggerYashTalk("Yash (Me) ✨", 2000);
    };
    window.addEventListener("skip_portfolio_intro", handleSkip);
    return () => window.removeEventListener("skip_portfolio_intro", handleSkip);
  }, []);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(window.matchMedia("(hover: none) or (pointer: coarse)").matches);
    };
    checkTouch();
    window.addEventListener("resize", checkTouch);

    const handleMouseMove = (e: MouseEvent) => {
      const target = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      if (!target) return;

      const projectTarget = target.closest("[data-cursor-project]") as HTMLElement | null;
      if (projectTarget) {
        const projectName = projectTarget.getAttribute("data-cursor-project");

        // If mouse entered a NEW project card, reset prompt flag & clear any existing timer
        if (activeProjectRef.current !== projectName) {
          activeProjectRef.current = projectName;
          promptShownRef.current = false;
          if (promptTimeoutRef.current) clearTimeout(promptTimeoutRef.current);
        }

        // Show prompt for 5 seconds ONLY once per card entry
        if (!promptShownRef.current && projectName) {
          promptShownRef.current = true;
          setCursorLabel(`Click to view "${projectName}" 🔍`);

          if (promptTimeoutRef.current) clearTimeout(promptTimeoutRef.current);
          promptTimeoutRef.current = setTimeout(() => {
            setCursorLabel("You");
          }, 5000);
        }
      } else {
        // Left project card completely
        if (activeProjectRef.current !== null) {
          activeProjectRef.current = null;
          promptShownRef.current = false;
          if (promptTimeoutRef.current) clearTimeout(promptTimeoutRef.current);
          setCursorLabel("You");
        }
      }

      // Calculate user speed to trigger funny dialogues
      const now = Date.now();
      const dt = (now - lastUserPos.current.time) / 1000;
      if (dt > 0.05) {
        const dx = e.clientX - lastUserPos.current.x;
        const dy = e.clientY - lastUserPos.current.y;
        const speed = Math.hypot(dx, dy) / dt;

        lastUserPos.current = { x: e.clientX, y: e.clientY, time: now };

        // If user is zooming fast across the screen
        if (speed > 2200 && Math.random() < 0.2 && now - introStartTime.current > 16500) {
          const fastPhrases = [
            "Bro is speedrunning my portfolio like Subway Surfers 🏃‍♂️💨",
            "Did you drink 4 Red Bulls or is this just your scroll speed? 🏎️",
            "Wait up! The auto-layout pixels have feelings too! 😮‍💨",
            "Speedrunning straight to the contact button? I respect that 🏁",
            "Whoa slow down, you're gonna break the React DOM tree! 🌳",
            "Calm down bro, the case studies aren't going anywhere 😂",
          ];
          triggerYashTalk(fastPhrases[Math.floor(Math.random() * fastPhrases.length)], 3200);
        }
      }
    };

    // Robust IntersectionObserver for Section-Aware Dynamic Remarks & Banter
    const sections = [
      "hero",
      "stack",
      "work",
      "about",
      "testimonials",
      "experience",
      "contact",
      "cover",
      "context",
      "current-journey",
      "the-numbers",
      "scope",
      "research",
      "competitive",
      "insights",
      "problem-restatement",
      "verification-strategy",
      "design-principles",
      "moscow",
      "initial-exploration",
      "critique",
      "iterations",
      "final-experience",
      "key-screens",
      "edge-cases",
      "reflection",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
            const id = entry.target.id;
            if (id && id !== activeSectionRef.current) {
              activeSectionRef.current = id;
              if (Date.now() - introStartTime.current > 14000 || isIntroSkipped.current) {
                // Section-specific team conversation scripts
                if (SECTION_CONVERSATIONS[id]) {
                  playConversationChain(SECTION_CONVERSATIONS[id]);
                } else {
                  const phrases = sectionDialogues[id] || sectionDialogues.hero;
                  const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
                  triggerYashTalk(randomPhrase, 4000);
                }
              }
            }
          }
        });
      },
      { threshold: [0.25, 0.5] }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Custom event listener for instant Case Study section and screen changes
    const handleCaseStudySectionChange = (e: Event) => {
      const customEvt = e as CustomEvent<{ sectionId: string; phrase?: string }>;
      const secId = customEvt.detail?.sectionId;
      if (secId) {
        activeSectionRef.current = secId;
        const customPhrase = customEvt.detail?.phrase;
        if (customPhrase) {
          triggerYashTalk(customPhrase, 4000);
        } else if (sectionDialogues[secId]) {
          const phrases = sectionDialogues[secId];
          const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
          triggerYashTalk(randomPhrase, 4000);
        }

        // Case study collaborative reaction
        if (Math.random() < 0.5 && !isPlayingScript.current) {
          setTimeout(() => {
            playConversationChain(COLLABORATION_SCRIPTS[4]); // Case study drop-off fix chain
          }, 1400);
        }
      }
    };
    window.addEventListener("case_study_section_change", handleCaseStudySectionChange);

    // Idle collaboration timer: plays multi-person team conversations periodically
    const idleInterval = setInterval(() => {
      if (mouse.isInsideWindow && (Date.now() - introStartTime.current > 14000 || isIntroSkipped.current)) {
        if (!isPlayingScript.current) {
          const randomScript = COLLABORATION_SCRIPTS[Math.floor(Math.random() * COLLABORATION_SCRIPTS.length)];
          playConversationChain(randomScript);
        }
      }
    }, 18000);

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", checkTouch);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("case_study_section_change", handleCaseStudySectionChange);
      observer.disconnect();
      clearInterval(idleInterval);
      if (speechTimeout.current) clearTimeout(speechTimeout.current);
    };
  }, [mouse.isInsideWindow]);

  // ─────────────────────────────────────────────────────────────
  // 100% UNANCHORED AUTONOMOUS HUMAN AGENT SIMULATION FOR YASH + TEAM
  // ─────────────────────────────────────────────────────────────
  useEffect(() => {
    let animFrame: number;

    let curX = 200;
    let curY = 140;

    let curPm = { x: -100, y: 100 };
    let curDev = { x: 1200, y: 150 };
    let curBackend = { x: 500, y: 900 };

    let isMoving = false;
    let moveStartTime = 0;
    let moveDuration = 2400;

    let p0 = { x: 200, y: 140 };
    let p1 = { x: 200, y: 140 };
    let p2 = { x: 200, y: 140 };
    let p3 = { x: 200, y: 140 };

    let nextDecisionTime = Date.now() + 17000;
    let speechPhaseSet = -1;

    const getUserPosition = () => {
      return {
        x: mouse.x || window.innerWidth * 0.5,
        y: mouse.y || window.innerHeight * 0.4,
      };
    };

    const cubicBezier = (t: number, p0: number, p1: number, p2: number, p3: number) => {
      const u = 1 - t;
      return (
        u * u * u * p0 +
        3 * u * u * t * p1 +
        3 * u * t * t * p2 +
        t * t * t * p3
      );
    };

    const easeInOutCubic = (t: number) => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const selectWaypoint = (startX: number, startY: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const sec = activeSectionRef.current;
      const scrollY = window.scrollY;
      const isAtBottom = window.innerHeight + scrollY >= (document.documentElement.scrollHeight - 350);

      if (showAssistantMenu) return;

      let targetX: number;
      let targetY: number;

      // ─────────────────────────────────────────────────────────────
      // 1. HERO SECTION: Cursors actively roam around the canvas
      // ─────────────────────────────────────────────────────────────
      if (sec === "hero" && scrollY < 400) {
        if (Math.random() < 0.6 && mouse.isInsideWindow) {
          // Playfully move near user cursor
          const angle = Math.random() * Math.PI * 2;
          const radius = 90 + Math.random() * 150;
          targetX = Math.max(60, Math.min(vw - 160, mouse.x + Math.cos(angle) * radius));
          targetY = Math.max(90, Math.min(vh - 120, mouse.y + Math.sin(angle) * radius));
        } else {
          // Roam around the hero artboard
          targetX = 100 + Math.random() * (vw - 240);
          targetY = 120 + Math.random() * (Math.min(vh, 620) - 200);
        }
      }
      else if (sec === "about") {
        const aboutEl = document.getElementById("about");
        const rect = aboutEl?.getBoundingClientRect();
        const left = rect ? Math.max(70, rect.left + 70) : 90;
        const right = rect ? Math.min(vw - 180, rect.right - 180) : vw - 180;
        const top = rect ? Math.max(vh * 0.58, rect.top + 360) : vh * 0.58;
        const bottom = rect ? Math.min(vh - 100, rect.bottom - 90) : vh - 120;
        targetX = left + Math.random() * Math.max(80, right - left);
        targetY = top + Math.random() * Math.max(80, bottom - top);
      }
      // ─────────────────────────────────────────────────────────────
      // 2. FOOTER / CONTACT SECTION: Cursors come together & gather!
      // ─────────────────────────────────────────────────────────────
      else if (sec === "contact" || isAtBottom) {
        const contactEl = document.getElementById("contact");
        if (contactEl) {
          const r = contactEl.getBoundingClientRect();
          targetX = Math.max(r.left + 60, Math.min(r.right - 160, r.left + r.width * 0.5 + (Math.random() - 0.5) * 140));
          targetY = Math.max(r.top + 40, Math.min(r.bottom - 60, r.top + r.height * 0.45 + (Math.random() - 0.5) * 70));
        } else {
          targetX = vw * 0.5 + (Math.random() - 0.5) * 160;
          targetY = vh - 180 + (Math.random() - 0.5) * 70;
        }
      }
      // ─────────────────────────────────────────────────────────────
      // 3. SCROLLING DOWN: Cursors dock peacefully in Bottom-Right Corner
      // ─────────────────────────────────────────────────────────────
      else {
        targetX = Math.max(120, vw - 240 + (Math.random() - 0.5) * 70);
        targetY = Math.max(120, vh - 130 + (Math.random() - 0.5) * 50);
      }

      const travelDist = Math.hypot(targetX - startX, targetY - startY);
      moveDuration = Math.max(2000, Math.min(4500, travelDist * 4.4 + 1000));

      const midX = (startX + targetX) / 2;
      const midY = (startY + targetY) / 2;
      const curveMagnitude = Math.min(80, travelDist * 0.25);
      const perpAngle = Math.atan2(targetY - startY, targetX - startX) + (Math.random() > 0.5 ? Math.PI / 3 : -Math.PI / 3);

      p0 = { x: startX, y: startY };
      p1 = {
        x: midX + Math.cos(perpAngle) * curveMagnitude,
        y: midY + Math.sin(perpAngle) * curveMagnitude,
      };
      p2 = {
        x: midX - Math.cos(perpAngle) * curveMagnitude * 0.5,
        y: midY - Math.sin(perpAngle) * curveMagnitude * 0.5,
      };
      p3 = { x: targetX, y: targetY };

      isMoving = true;
      moveStartTime = Date.now();
    };

    const updateLoop = () => {
      const now = Date.now();

      if (snapAboutPosRef.current) {
        curX = snapAboutPosRef.current.x;
        curY = snapAboutPosRef.current.y;
        curPm = { x: curX - 180, y: curY - 100 };
        curDev = { x: curX + 210, y: curY - 30 };
        curBackend = { x: curX + 35, y: curY + 110 };
        isMoving = false;
        nextDecisionTime = now + 500;
        snapAboutPosRef.current = null;
      }

      setIsFrameToolActive(false);
      setCursorScale(1);

      if (isMoving && !showAssistantMenu) {
        const elapsed = now - moveStartTime;
        const rawT = Math.min(1, elapsed / moveDuration);
        const easeT = easeInOutCubic(rawT);

        curX = cubicBezier(easeT, p0.x, p1.x, p2.x, p3.x);
        curY = cubicBezier(easeT, p0.y, p1.y, p2.y, p3.y);

        if (rawT >= 1) {
          isMoving = false;
          nextDecisionTime = now + 900 + Math.random() * 2200;
        }
      } else if (!showAssistantMenu) {
        // Natural human breathing & micro-hovering
        const breathTime = now / 1000;
        curX += Math.sin(breathTime * 1.8) * 0.4;
        curY += Math.cos(breathTime * 1.4) * 0.4;

        if (now > nextDecisionTime) {
          selectWaypoint(curX, curY);
        }
      }

      // Final strict viewport protection for Yash cursor (leaving room for right-orbit Dev bubble)
      curX = Math.max(240, Math.min(window.innerWidth - 360, curX));
      curY = Math.max(120, Math.min(window.innerHeight - 150, curY));

      setYashPos({ x: curX, y: curY });

      // ─────────────────────────────────────────────────────────────
      // TEAM CURSORS (ORBIT YASH WITH CLEAR BUBBLE SEPARATION)
      // ─────────────────────────────────────────────────────────────
      const time = now / 1000;

      // 1. PM: Upper-left orbit
      const pmTarget = {
        x: curX + Math.cos(time * 0.9) * 28 - 220,
        y: curY + Math.sin(time * 0.9) * 18 - 105,
      };

      // 2. Frontend Dev: Right-upper orbit
      const devTarget = {
        x: curX + Math.cos(time * 0.85 + 1.8) * 28 + 255,
        y: curY + Math.sin(time * 0.85 + 1.8) * 20 - 85,
      };

      // 3. Backend Dev: Lower-left orbit
      const backendTarget = {
        x: curX + Math.cos(time * 0.95 + 3.6) * 32 - 140,
        y: curY + Math.sin(time * 0.95 + 3.6) * 20 + 108,
      };

      // Clamping teammate targets strictly within the viewport
      curPm.x = Math.max(16, Math.min(window.innerWidth - 200, curPm.x + (pmTarget.x - curPm.x) * 0.08));
      curPm.y = Math.max(20, Math.min(window.innerHeight - 50, curPm.y + (pmTarget.y - curPm.y) * 0.08));

      curDev.x = Math.max(16, Math.min(window.innerWidth - 200, curDev.x + (devTarget.x - curDev.x) * 0.075));
      curDev.y = Math.max(20, Math.min(window.innerHeight - 50, curDev.y + (devTarget.y - curDev.y) * 0.075));

      curBackend.x = Math.max(16, Math.min(window.innerWidth - 200, curBackend.x + (backendTarget.x - curBackend.x) * 0.07));
      curBackend.y = Math.max(20, Math.min(window.innerHeight - 50, curBackend.y + (backendTarget.y - curBackend.y) * 0.07));

      setPmPos({ x: curPm.x, y: curPm.y });
      setDevPos({ x: curDev.x, y: curDev.y });
      setBackendPos({ x: curBackend.x, y: curBackend.y });

      animFrame = requestAnimationFrame(updateLoop);
    };

    animFrame = requestAnimationFrame(updateLoop);

    return () => {
      cancelAnimationFrame(animFrame);
    };
  }, [mouse.isInsideWindow, showAssistantMenu]);

  if (reducedMotion || isTouchDevice) return null;

  if (isTouchDevice) {
    return null;
  }

  // Show the PM, Frontend Dev, Backend Dev, and Yash collaborator cast once
  // the user enters the About Me section (keeping the Hero clear for construction).
  const collaboratorsVisible = isInAboutSection;

  return (
    <>
      {/* ─────────────────────────────────────────────────────────────
          1. REAL-TIME MULTIPLAYER COLLABORATORS (PM, DEV, BACKEND)
          ───────────────────────────────────────────────────────────── */}
      {!hideCollaborators && (
        <>
          {/* PM Cursor (Purple) */}
          <div
            className="fixed top-0 left-0 z-[9997] select-none pointer-events-none hidden md:flex items-start"
            style={{
              transform: `translate3d(${pmPos.x}px, ${pmPos.y}px, 0)`,
              opacity: collaboratorsVisible ? 1 : 0,
              scale: collaboratorsVisible ? 1 : 0.92,
              pointerEvents: collaboratorsVisible ? "auto" : "none",
              transition: "transform 0.42s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.32s ease, scale 0.32s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div className="flex items-start -translate-x-[1px] -translate-y-[1px]">
              <svg className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] shrink-0 z-10" viewBox="0 0 16 16" fill="none">
                <path d="M1 1 L14 6 L8.5 8.5 L6 14 Z" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="1.25" strokeLinejoin="round" />
              </svg>
              <motion.button
                whileHover={{ scale: 1.08, rotate: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                onClick={() => {
                  if (!isPlayingScript.current) {
                    playConversationChain(COLLABORATION_SCRIPTS[0]);
                  } else {
                    triggerPmTalk();
                  }
                }}
                title="Click PM to discuss sprint goals & outcomes!"
                className="ml-1.5 mt-1 select-none cursor-pointer pointer-events-auto"
              >
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 450, damping: 30 }}
                  className={`bg-[#7C3AED]/95 backdrop-blur-md border border-white/20 text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-[0_4px_14px_rgba(124,58,237,0.3)] select-none ${
                    pmSpeech && pmSpeech.trim() !== ""
                      ? "px-3.5 py-1.5 flex flex-col items-start text-left max-w-[280px]"
                      : "px-2.5 py-1 flex items-center"
                  }`}
                >
                  {pmSpeech && pmSpeech.trim() !== "" ? (
                    <>
                      <span className="text-[10px] font-sans font-medium text-purple-200 leading-tight">PM 💬</span>
                      <span className="text-[12px] font-sans font-bold text-white leading-snug mt-0.5">
                        {pmSpeech}
                      </span>
                    </>
                  ) : (
                    <span className="text-[11px] font-sans font-bold text-white leading-none whitespace-nowrap">
                      PM 💬
                    </span>
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>

          {/* Frontend Dev Cursor (Emerald) */}
          <div
            className="fixed top-0 left-0 z-[9997] select-none pointer-events-none hidden md:flex items-start"
            style={{
              transform: `translate3d(${devPos.x}px, ${devPos.y}px, 0)`,
              opacity: collaboratorsVisible ? 1 : 0,
              scale: collaboratorsVisible ? 1 : 0.92,
              pointerEvents: collaboratorsVisible ? "auto" : "none",
              transition: "transform 0.46s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.36s ease 0.04s, scale 0.36s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div className="flex items-start -translate-x-[1px] -translate-y-[1px]">
              <svg className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] shrink-0 z-10" viewBox="0 0 16 16" fill="none">
                <path d="M1 1 L14 6 L8.5 8.5 L6 14 Z" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.25" strokeLinejoin="round" />
              </svg>
              <motion.button
                whileHover={{ scale: 1.08, rotate: 2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                onClick={() => {
                  if (!isPlayingScript.current) {
                    playConversationChain(COLLABORATION_SCRIPTS[1]);
                  } else {
                    triggerDevTalk();
                  }
                }}
                title="Click Frontend Dev to check Framer Motion & design tokens!"
                className="ml-1.5 mt-1 select-none cursor-pointer pointer-events-auto"
              >
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 450, damping: 30 }}
                  className={`bg-[#10B981]/95 backdrop-blur-md border border-white/20 text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-[0_4px_14px_rgba(16,185,129,0.3)] select-none ${
                    devSpeech && devSpeech.trim() !== ""
                      ? "px-3.5 py-1.5 flex flex-col items-start text-left max-w-[280px]"
                      : "px-2.5 py-1 flex items-center"
                  }`}
                >
                  {devSpeech && devSpeech.trim() !== "" ? (
                    <>
                      <span className="text-[10px] font-sans font-medium text-emerald-200 leading-tight">Frontend Dev ⚡</span>
                      <span className="text-[12px] font-sans font-bold text-white leading-snug mt-0.5">
                        {devSpeech}
                      </span>
                    </>
                  ) : (
                    <span className="text-[11px] font-sans font-bold text-white leading-none whitespace-nowrap">
                      Frontend Dev ⚡
                    </span>
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>

          {/* Backend Dev Cursor (Orange) */}
          <div
            className="fixed top-0 left-0 z-[9997] select-none pointer-events-none hidden md:flex items-start"
            style={{
              transform: `translate3d(${backendPos.x}px, ${backendPos.y}px, 0)`,
              opacity: collaboratorsVisible ? 1 : 0,
              scale: collaboratorsVisible ? 1 : 0.92,
              pointerEvents: collaboratorsVisible ? "auto" : "none",
              transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease 0.08s, scale 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div className="flex items-start -translate-x-[1px] -translate-y-[1px]">
              <svg className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] shrink-0 z-10" viewBox="0 0 16 16" fill="none">
                <path d="M1 1 L14 6 L8.5 8.5 L6 14 Z" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.25" strokeLinejoin="round" />
              </svg>
              <motion.button
                whileHover={{ scale: 1.08, rotate: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                onClick={() => {
                  if (!isPlayingScript.current) {
                    playConversationChain(COLLABORATION_SCRIPTS[2]);
                  } else {
                    triggerBackendTalk();
                  }
                }}
                title="Click Backend Dev to inspect API architecture!"
                className="ml-1.5 mt-1 select-none cursor-pointer pointer-events-auto"
              >
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 450, damping: 30 }}
                  className={`bg-[#EA580C]/95 backdrop-blur-md border border-white/20 text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-[0_4px_14px_rgba(234,88,12,0.3)] select-none ${
                    backendSpeech && backendSpeech.trim() !== ""
                      ? "px-3.5 py-1.5 flex flex-col items-start text-left max-w-[280px]"
                      : "px-2.5 py-1 flex items-center"
                  }`}
                >
                  {backendSpeech && backendSpeech.trim() !== "" ? (
                    <>
                      <span className="text-[10px] font-sans font-medium text-orange-200 leading-tight">Backend Dev 🛡️</span>
                      <span className="text-[12px] font-sans font-bold text-white leading-snug mt-0.5">
                        {backendSpeech}
                      </span>
                    </>
                  ) : (
                    <span className="text-[11px] font-sans font-bold text-white leading-none whitespace-nowrap">
                      Backend Dev 🛡️
                    </span>
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </>
      )}

      {/* ─────────────────────────────────────────────────────────────
          2. YOU (VISITOR) CURSOR - ROYAL BLUE FIGMA CHEVRON
          ───────────────────────────────────────────────────────────── */}
      <div
        className="fixed top-0 left-0 z-[9999] pointer-events-none select-none transition-opacity duration-200"
        style={{
          transform: `translate3d(${mouse.x}px, ${mouse.y}px, 0)`,
          opacity: mouse.isInsideWindow ? 1 : 0,
        }}
      >
        <div className="relative flex items-start -translate-x-[1px] -translate-y-[1px]">
          {/* Royal Blue Figma Chevron Pointer */}
          <svg
            className="w-[18px] h-[18px] drop-shadow-[0_2px_5px_rgba(0,0,0,0.4)] shrink-0 z-10"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M1 1 L14 6 L8.5 8.5 L6 14 Z"
              fill="#1E60FF"
              stroke="#FFFFFF"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
          </svg>

          <div
            className="ml-1.5 mt-1 px-3.5 py-1 bg-[#1E60FF] text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-md transition-all flex items-center"
          >
            <span className="font-sans font-bold text-[12px] leading-snug tracking-tight">
              {hoverContextLabel || "You"}
            </span>
          </div>
        </div>
      </div>

      {/* Visible Canvas Click Feedback Ripple */}
      {clickRipple && (
        <div
          key={clickRipple.id}
          className="fixed pointer-events-none z-[9997] -translate-x-1/2 -translate-y-1/2"
          style={{
            left: clickRipple.x,
            top: clickRipple.y,
            width: 44,
            height: 44,
          }}
        >
          {/* Outer Ripple Ring */}
          <motion.div
            initial={{ scale: 0.15, opacity: 0.9 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full rounded-full border-2 border-[#2563EB] bg-[#2563EB]/15"
          />
          {/* Inner Quick Dot Flash */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0.9 }}
            animate={{ scale: 0.2, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-[#2563EB]"
          />
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          3. YASH (ME) ✨ - FIGMA FRAME TOOL & LIVE TALKING CURSOR
          ───────────────────────────────────────────────────────────── */}
      {!hideCollaborators && (
      <div
        className="fixed top-0 left-0 z-[9998] select-none pointer-events-none origin-top-left"
        style={{
          transform: `translate3d(${yashPos.x}px, ${yashPos.y}px, 0) scale(${cursorScale})`,
          opacity: collaboratorsVisible ? 1 : 0,
          pointerEvents: collaboratorsVisible ? "auto" : "none",
          transition: "transform 0.34s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.32s ease 0.12s",
        }}
      >
        <div className="relative flex items-start -translate-x-[1px] -translate-y-[1px]">
          {/* Frame Tool Crosshair Icon during Drawing OR Standard Pointer */}
          {isFrameToolActive ? (
            <div className="relative shrink-0 z-10">
              <svg className="w-5 h-5 text-slate-900 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <rect x="14" y="14" width="7" height="7" stroke="#2563EB" strokeWidth="2" fill="none" />
              </svg>
            </div>
          ) : (
            <svg
              className="w-4 h-4 drop-shadow-[0_0_8px_rgba(236,72,153,0.85)] drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)] shrink-0 z-10 pointer-events-none"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M1 1 L14 6 L8.5 8.5 L6 14 Z"
                fill="#EC4899"
                stroke="#FFFFFF"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
            </svg>
          )}

          {/* Interactive Talking Pill Badge with Live Typewriter Animation */}
          <div className="relative pointer-events-auto">
            <button
              onClick={() => {
                const jokes = [
                  "Hey! What part of the matrix can I show you? 🕶️",
                  "Click an option below or I will delete all your Figma auto-layouts 😈",
                  "I vibe coded this whole site... my PM is still writing the Jira ticket 😭",
                  "Designing 0-to-1 tools so PMs have less meetings to invite me to 😂",
                  "Where to? The case studies are actually entertaining, I promise! 🍿",
                ];
                if (!showAssistantMenu) {
                  triggerYashTalk(jokes[Math.floor(Math.random() * jokes.length)], 4000);
                }
                setShowAssistantMenu(!showAssistantMenu);
              }}
              title="Click Yash to explore the portfolio!"
              className="ml-1.5 mt-1 select-none cursor-pointer group"
            >
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 450, damping: 30 }}
                className={`bg-gradient-to-r from-[#EC4899] via-[#F43F5E] to-[#E11D48] text-white rounded-r-2xl rounded-bl-2xl rounded-tl-none shadow-[0_2px_10px_rgba(0,0,0,0.18)] select-none group-hover:scale-105 transition-transform ${
                  displayedSpeech && displayedSpeech.trim() !== ""
                    ? "px-3.5 py-1.5 flex flex-col items-start text-left max-w-[280px]"
                    : "px-2.5 py-1 flex items-center"
                }`}
              >
                {displayedSpeech && displayedSpeech.trim() !== "" ? (
                  <>
                    <span className="text-[10px] font-sans font-medium text-white/85 leading-tight">Yash</span>
                    <span className="text-[12.5px] font-sans font-bold text-white leading-snug mt-0.5">
                      {displayedSpeech}
                      {isTyping && (
                        <span className="inline-block w-[1.5px] h-3 bg-white ml-0.5 animate-pulse align-middle" />
                      )}
                    </span>
                  </>
                ) : (
                  <span className="text-[11px] font-sans font-bold text-white leading-none whitespace-nowrap">
                    Yash 💬
                  </span>
                )}
              </motion.div>
            </button>

            {/* Minimalist Tour Guide Popover Menu */}
            {showAssistantMenu && (
              <div className="absolute top-10 left-0 w-60 p-2.5 bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-2xl rounded-2xl text-left space-y-1 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between px-2 py-1 border-b border-slate-100 font-mono text-[11px] font-semibold text-slate-500">
                  <span className="flex items-center gap-1.5 text-slate-900">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E62E9B]" />
                    <span>Quick Navigate</span>
                  </span>
                  <button
                    onClick={() => setShowAssistantMenu(false)}
                    className="text-slate-400 hover:text-slate-700 p-0.5 rounded hover:bg-slate-100 transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>

                <div className="pt-1 space-y-0.5 font-sans text-xs">
                  {/* Case Study Shortcuts */}
                  <button
                    onClick={() => {
                      setShowAssistantMenu(false);
                      const screensEl =
                        document.getElementById("production-screens") ||
                        document.getElementById("final-screens") ||
                        document.getElementById("screens") ||
                        document.getElementById("outcomes");
                      if (screensEl) {
                        screensEl.scrollIntoView({ behavior: "smooth", block: "start" });
                        triggerYashTalk("Jumped to Production Screens! 📱", 3000);
                      } else {
                        triggerYashTalk("Production Screens grid highlighted below! 📱", 3000);
                      }
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-emerald-50 hover:text-emerald-900 font-bold transition-colors flex items-center justify-between group text-emerald-800"
                  >
                    <span className="flex items-center gap-1.5">
                      <span>📱</span>
                      <span>Jump to Final Screens</span>
                    </span>
                    <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 text-emerald-600 transition-opacity" />
                  </button>

                  <button
                    onClick={() => {
                      setShowAssistantMenu(false);
                      window.open("https://www.figma.com", "_blank");
                      triggerYashTalk("Figma File & Token Library opened in new tab! 🎨", 4000);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-purple-50 hover:text-purple-900 font-medium transition-colors flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-1.5">
                      <span>🎨</span>
                      <span>Access Figma File &amp; Tokens</span>
                    </span>
                    <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 text-purple-600 transition-opacity" />
                  </button>

                  <button
                    onClick={() =>
                      handleGuideAction(
                        "work",
                        "Production Case Studies: Mobius, PaisaPop, Lucio AI & Ved! 🚀"
                      )
                    }
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-pink-50 hover:text-pink-900 font-medium transition-colors flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-1.5">
                      <span>📂</span>
                      <span>All Case Studies</span>
                    </span>
                    <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 text-pink-600 transition-opacity" />
                  </button>

                  <button
                    onClick={() =>
                      handleGuideAction(
                        "contact",
                        "Let's chat! Open for 0-to-1 Product Design roles 💼"
                      )
                    }
                    className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-blue-50 hover:text-[#2563EB] font-bold transition-colors flex items-center justify-between group text-[#2563EB]"
                  >
                    <span className="flex items-center gap-1.5">
                      <span>✉️</span>
                      <span>Contact Yash</span>
                    </span>
                    <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 text-[#2563EB] transition-opacity" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      )}
    </>
  );
};
