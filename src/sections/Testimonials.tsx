import React, { useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from "framer-motion";
import { HandDrawnUnderline, HandDrawnArrow } from "../components/ui/HandDoodles";
import { WashiTape } from "../components/ui/WashiTape";
import { CanvasElement } from "../components/canvas/InteractiveCanvasProvider";
import { CheckCircle2, Quote, Sparkles } from "lucide-react";

interface ReviewCardItem {
  id: string;
  tag: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  avatarUrl?: string;
  tapeColor: "blue" | "pink" | "yellow" | "cream";
  tapeRotation: number;
  rotation: number;
  yOffset: number;
  // Matching Palette Styling (Sunflower Yellow, Cobalt Blue, Berry Pink, Emerald Green, Slate Noir)
  cardBg: string;
  textColor: string;
  quoteColor: string;
  tagClass: string;
  authorColor: string;
  roleColor: string;
  dividerColor: string;
  avatarClass: string;
  peerBadgeClass: string;
  borderClass: string;
}

export const Testimonials: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  const reviews: ReviewCardItem[] = [
    {
      id: "tulasi-t",
      tag: "01 // DESIGN LEADERSHIP",
      quote:
        "Yash approaches design with genuine curiosity — focusing on why systems work and how users experience them. In a fast-moving AI product environment, he translated complex backend DAGs into clear, high-density interfaces. Collaborative, rapid to iterate, and constantly elevating craft.",
      author: "Tulasi Krishna P.",
      role: "Head of UX",
      company: "Mobius",
      initials: "TK",
      avatarUrl: "/testimonials/tulasi.jpg",
      tapeColor: "yellow",
      tapeRotation: -8,
      rotation: -2,
      yOffset: 0,
      // 1. Cobalt / Electric Royal Blue Card (Matching AI Products & PromptOps pill)
      cardBg: "bg-[#2563EB]",
      textColor: "text-white",
      quoteColor: "text-blue-100",
      tagClass: "bg-blue-700/70 text-blue-100 border-blue-400/40",
      authorColor: "text-white",
      roleColor: "text-blue-200",
      dividerColor: "border-blue-400/30",
      avatarClass: "border-white/40 shadow-sm",
      peerBadgeClass: "bg-white/20 text-white border-white/30",
      borderClass: "border border-blue-400/40",
    },
    {
      id: "shubhashree-t",
      tag: "02 // SYSTEMS & USER EMPATHY",
      quote:
        "An exceptional Product Designer with a razor-sharp eye for detail and strong user empathy. His designs balance aesthetics and functionality effortlessly. He brings fresh 0-to-1 ideas and ensures the shipped product delivers real measurable ROI.",
      author: "Shubhashree P.",
      role: "Product & Design Lead",
      company: "Enterprise AI",
      initials: "SP",
      avatarUrl: "/testimonials/avatar5.jpg",
      tapeColor: "blue",
      tapeRotation: 10,
      rotation: 1.5,
      yOffset: 6,
      // 2. Sunflower Gold / Amber Yellow Card (Matching SaaS UX & Workflows pill)
      cardBg: "bg-[#FBBF24]",
      textColor: "text-[#0F172A]",
      quoteColor: "text-[#451A03]",
      tagClass: "bg-[#F59E0B] text-[#78350F] border-[#D97706]",
      authorColor: "text-[#0F172A]",
      roleColor: "text-[#78350F]",
      dividerColor: "border-[#F59E0B]",
      avatarClass: "border-[#78350F] shadow-sm",
      peerBadgeClass: "bg-[#78350F]/15 text-[#78350F] border-[#78350F]/30",
      borderClass: "border border-[#F59E0B]",
    },
    {
      id: "nidhi-t",
      tag: "03 // TEAM COLLABORATION",
      quote:
        "Super professional, organized, and incredible to work with. Working with Yash was all about finding the right architectural answers together — thoughtful, energetic, and exactly the cross-functional teammate you want in the room.",
      author: "Nidhi Singh",
      role: "Senior UX Designer",
      company: "Mobius",
      initials: "NS",
      avatarUrl: "/testimonials/nidhi.jpg",
      tapeColor: "cream",
      tapeRotation: -6,
      rotation: -1.5,
      yOffset: -4,
      // 3. Berry Pink / FigJam Magenta Card (Matching Design Systems pill)
      cardBg: "bg-[#EC4899]",
      textColor: "text-white",
      quoteColor: "text-pink-100",
      tagClass: "bg-[#DB2777] text-pink-100 border-[#BE185D]",
      authorColor: "text-white",
      roleColor: "text-pink-200",
      dividerColor: "border-pink-300/30",
      avatarClass: "border-white/40 shadow-sm",
      peerBadgeClass: "bg-white/20 text-white border-white/30",
      borderClass: "border border-pink-400/40",
    },
    {
      id: "aakanksha-t",
      tag: "04 // 0➔1 SPEED & EXECUTION",
      quote:
        "Shipped our 0-to-1 canvas in record time with 0 critical bugs across 18 sprints. Yash translates gnarly backend DAGs into self-serve products users genuinely love using. Couldn't recommend him enough! 🚀",
      author: "Aakanksha S.",
      role: "Lead PM & AI Systems",
      company: "Scale Systems",
      initials: "AS",
      avatarUrl: "/testimonials/avatar4.jpg",
      tapeColor: "yellow",
      tapeRotation: 8,
      rotation: 2.5,
      yOffset: 4,
      // 4. Emerald Green Card (Matching Product Execution pill)
      cardBg: "bg-[#10B981]",
      textColor: "text-white",
      quoteColor: "text-emerald-100",
      tagClass: "bg-[#059669] text-emerald-100 border-[#047857]",
      authorColor: "text-white",
      roleColor: "text-emerald-200",
      dividerColor: "border-emerald-400/30",
      avatarClass: "border-white/40 shadow-sm",
      peerBadgeClass: "bg-white/20 text-white border-white/30",
      borderClass: "border border-emerald-400/40",
    },
    {
      id: "prachi-t",
      tag: "05 // CRAFT & DETAIL",
      quote:
        "Every design challenge felt more manageable with him around. He spots how a small detail can transform the entire product experience — something you simply cannot teach. Dependable, calm, and someone who genuinely cares about the craft.",
      author: "Prachi Mittal",
      role: "Product Designer",
      company: "Mobius",
      initials: "PM",
      avatarUrl: "/testimonials/avatar2.jpg",
      tapeColor: "pink",
      tapeRotation: -10,
      rotation: -2,
      yOffset: -5,
      // 5. Deep Dark Noir Slate Card (Signature Base Contrast)
      cardBg: "bg-[#0F172A]",
      textColor: "text-white",
      quoteColor: "text-slate-300",
      tagClass: "bg-slate-800 text-slate-200 border-slate-700",
      authorColor: "text-white",
      roleColor: "text-slate-400",
      dividerColor: "border-slate-800",
      avatarClass: "border-slate-600 shadow-sm",
      peerBadgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
      borderClass: "border border-slate-800",
    },
  ];

  // ─────────────────────────────────────────────────────────────
  // SCROLL-DRIVEN + VELOCITY-BASED MARQUEE PHYSICS
  // ─────────────────────────────────────────────────────────────
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 60,
    stiffness: 100,
    mass: 0.5,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });

  useAnimationFrame((_, delta) => {
    // Base ambient drift speed
    const baseSpeed = isHovered ? 0.015 : 0.045;
    let moveBy = -baseSpeed * (delta / 16.6);

    // Accelerate with scroll velocity in the direction of page motion
    const currentVelocity = velocityFactor.get();
    if (Math.abs(currentVelocity) > 0.01) {
      moveBy -= (currentVelocity * (delta / 16.6)) * 0.08;
    }

    let newX = baseX.get() + moveBy;
    // Seamless infinite wrap around 50%
    if (newX <= -50) {
      newX = 0;
    } else if (newX > 0) {
      newX = -50;
    }

    baseX.set(newX);
  });

  const xTransform = useTransform(baseX, (v) => `${v}%`);

  // Tripled array for continuous seamless infinite loop
  const marqueeReviews = [...reviews, ...reviews, ...reviews];

  return (
    <section
      id="testimonials"
      className="pt-6 pb-8 sm:pb-12 w-full mx-auto select-none relative z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hand-sketched Curved Dividing Section Line */}
        <div className="w-full mb-6 flex justify-center">
          <svg className="w-full max-w-4xl h-6 text-slate-300" viewBox="0 0 800 24" fill="none">
            <path d="M0 12C250 2 550 22 800 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Section Header */}
        <div className="mb-8 border-b border-slate-100 pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#2563EB] font-bold uppercase tracking-wider">
              <span className="px-3 py-0.5 bg-white border border-slate-200 text-[#1E40AF] rounded-full font-mono text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
                <Sparkles size={12} className="text-[#2563EB]" />
                <span>PEER &amp; LEADERSHIP VALIDATION // समीक्षा</span>
              </span>
              <span className="text-slate-400">· 5+ PEER REVIEWS</span>
            </div>
            <h2 className="text-knockout font-handwriting font-bold text-4xl sm:text-5xl text-[#0F172A] tracking-normal relative inline-block">
              trusted by design leads, PMs &amp; engineers 💬
              <HandDrawnUnderline color="#E62E9B" className="absolute -bottom-2 left-0 w-44 opacity-80" />
            </h2>
          </div>

          {/* Casual handwritten instruction */}
          <div className="font-handwriting text-xl text-slate-500 -rotate-1 flex items-center gap-1.5">
            <HandDrawnArrow color="#2563EB" className="w-4 h-3 -rotate-45" />
            <span>(scroll-driven marquee · hover to pause &amp; read 🎴)</span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SCROLL-DRIVEN + VELOCITY-BASED INFINITE MARQUEE (COHESIVE COLOR PALETTE)
          ───────────────────────────────────────────────────────────── */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full overflow-hidden pt-8 pb-12 sm:pt-10 sm:pb-16"
      >
        {/* Left & Right Edge Fades for Ultra-Smooth Editorial Vignette (Tight & Minimal Feathering) */}
        <div
          className="absolute left-0 top-0 bottom-0 w-8 sm:w-14 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, #FFFFFF 0%, rgba(255,255,255,0.98) 15%, rgba(255,255,255,0.92) 30%, rgba(255,255,255,0.8) 45%, rgba(255,255,255,0.6) 60%, rgba(255,255,255,0.35) 75%, rgba(255,255,255,0.12) 90%, rgba(255,255,255,0) 100%)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-8 sm:w-14 z-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, #FFFFFF 0%, rgba(255,255,255,0.98) 15%, rgba(255,255,255,0.92) 30%, rgba(255,255,255,0.8) 45%, rgba(255,255,255,0.6) 60%, rgba(255,255,255,0.35) 75%, rgba(255,255,255,0.12) 90%, rgba(255,255,255,0) 100%)",
          }}
        />

        <motion.div
          style={{ x: xTransform }}
          className="flex items-stretch gap-6 sm:gap-8 w-max pl-6 py-4"
        >
          {marqueeReviews.map((r, idx) => (
            <div
              key={`${r.id}-${idx}`}
              style={{
                transform: `rotate(${r.rotation}deg) translateY(${r.yOffset}px)`,
              }}
              className="shrink-0 transition-transform duration-300"
            >
              <CanvasElement id={`review-card-${r.id}-${idx}`}>
                <motion.div
                  whileHover={{ scale: 1.04, y: -6, zIndex: 50 }}
                  whileDrag={{ scale: 1.08, rotate: 0, zIndex: 60 }}
                  className={`w-[300px] sm:w-[330px] md:w-[350px] min-h-[340px] p-6 rounded-2xl ${r.cardBg} ${r.borderClass} shadow-[0_16px_36px_-6px_rgba(15,23,42,0.14),0_4px_12px_rgba(15,23,42,0.06)] hover:shadow-[0_24px_48px_-8px_rgba(15,23,42,0.22)] transition-all duration-200 relative flex flex-col justify-between`}
                >
                  {/* Signature Washi Tape Across Top Edge */}
                  <div className="absolute -top-3.5 left-8 z-30 pointer-events-none">
                    <WashiTape rotation={r.tapeRotation} color={r.tapeColor} />
                  </div>

                  <div>
                    {/* Top Category Tag & Quote Icon */}
                    <div className="flex items-center justify-between pt-1 mb-4">
                      <span className={`font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${r.tagClass}`}>
                        {r.tag}
                      </span>
                      <Quote size={14} className="opacity-40 shrink-0" />
                    </div>

                    {/* Body Quote (100% Legible & Unblocked) */}
                    <p className={`font-sans text-xs sm:text-[13px] leading-relaxed font-normal ${r.quoteColor}`}>
                      "{r.quote}"
                    </p>
                  </div>

                  {/* Footer Divider & Author Info */}
                  <div className="pt-5 mt-auto">
                    <div className={`w-full border-t ${r.dividerColor} mb-3.5`} />

                    <div className="flex items-center justify-between gap-2">
                      {/* Author Avatar & Details */}
                      <div className="flex items-center gap-2.5 overflow-hidden">
                        {r.avatarUrl ? (
                          <img
                            src={r.avatarUrl}
                            alt={r.author}
                            className={`w-9 h-9 rounded-full object-cover border-2 shrink-0 select-none ${r.avatarClass}`}
                          />
                        ) : (
                          <div className={`w-8 h-8 rounded-full border font-sans font-bold text-xs flex items-center justify-center shrink-0 ${r.avatarClass}`}>
                            {r.initials}
                          </div>
                        )}
                        <div className="overflow-hidden">
                          <h4 className={`font-sans font-bold text-sm truncate ${r.authorColor}`}>
                            {r.author}
                          </h4>
                          <p className={`font-sans text-[11px] truncate ${r.roleColor}`}>
                            {r.role} · {r.company}
                          </p>
                        </div>
                      </div>

                      {/* Verified Peer Seal */}
                      <div
                        title="Verified Recommendation"
                        className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold shrink-0 border ${r.peerBadgeClass}`}
                      >
                        <CheckCircle2 size={11} />
                        <span>Peer</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </CanvasElement>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
