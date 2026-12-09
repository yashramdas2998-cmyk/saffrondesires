import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { HeroConstruction } from "../components/hero/HeroConstruction";
import { HeroProjectDeck } from "../components/hero/HeroProjectDeck";
import { HeroResumePeek } from "../components/hero/HeroResumePeek";
import { WashiTape } from "../components/ui/WashiTape";
import { HeroPortraitCutout } from "../components/ui/HeroPortraitCutout";
import { projects as defaultProjects } from "../data/projects";
import { Project } from "../types/portfolio";
import { soundManager } from "../utils/sound";

interface HeroProps {
  onExploreWork: () => void;
  onInspectProject?: (project: Project) => void;
  projects?: Project[];
  onOpenContact?: () => void;
  onOpenPlayground?: () => void;
  onCopyEmail?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreWork,
  onInspectProject,
  projects = defaultProjects,
}) => {
  const [primaryMagnet, setPrimaryMagnet] = useState({ x: 0, y: 0 });
  const [secondaryMagnet, setSecondaryMagnet] = useState({ x: 0, y: 0 });
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 24, mass: 0.75 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 24, mass: 0.75 });
  const depthX = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const depthY = useTransform(smoothY, [-0.5, 0.5], [-3, 3]);

  return (
    <div className="relative flex min-h-[88vh] w-full items-center justify-center overflow-hidden px-3 pb-2 pt-12 sm:px-6 sm:pb-4 sm:pt-14">
      <HeroResumePeek />
      <section id="hero" aria-label="Introduction" style={{ minHeight: "clamp(650px, 80vh, 720px)" }} onPointerMove={(event) => { if (event.pointerType === "touch") return; const rect = event.currentTarget.getBoundingClientRect(); pointerX.set((event.clientX - rect.left) / rect.width - 0.5); pointerY.set((event.clientY - rect.top) / rect.height - 0.5); }} onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }} className="relative z-20 mx-auto flex min-h-[690px] w-full max-w-[1440px] items-center justify-center text-center sm:min-h-[720px]">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: "min(1320px, 96vw)", height: "clamp(590px, 74vh, 650px)" }}>
          <motion.div style={{ x: depthX, y: depthY }} className="absolute inset-0">
            <HeroConstruction className="h-full w-full">
              <div className="pointer-events-none absolute inset-0 hidden overflow-visible min-[900px]:block">
                <div className="pointer-events-auto absolute -right-[1%] top-[2%] z-20 w-[32%] xl:-right-[2%] xl:w-[34%]">
                  <HeroProjectDeck
                    projects={projects}
                    onSelectProject={onInspectProject}
                  />
                </div>

                <div aria-hidden="true" data-hero-construct="profile-frame" className="absolute -bottom-[5%] right-[10%] z-30 w-[205px] xl:right-[11%] xl:w-[235px]">
                  <div data-hero-construct="profile-img" className="w-full">
                    <HeroPortraitCutout />
                  </div>
                </div>

                <div data-hero-construct="sticky-frame" className="absolute left-[4.5%] top-[10%] z-20 -rotate-[3deg] border border-slate-950 bg-[#fde68a] px-3 py-2 font-mono text-[9px] font-black uppercase tracking-[0.1em] text-slate-950 shadow-[4px_4px_0_#0f172a]">
                  <WashiTape color="pink" size="sm" rotation={4} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
                  Complexity → clarity
                </div>
              </div>

              <div data-hero-construct="content-frame" className="absolute left-[4%] top-[11%] z-10 flex h-[80%] w-[92%] flex-col items-center justify-center px-4 pt-3 text-center sm:px-10 min-[900px]:left-[10%] min-[900px]:top-[19%] min-[900px]:h-[62%] min-[900px]:w-[58%] min-[900px]:items-start min-[900px]:text-left xl:left-[9%] xl:w-[58%]">
                <div data-hero-construct="text" data-hero-key="eyebrow" className="mb-3 font-sans text-xs font-semibold tracking-[-0.01em] text-blue-700 sm:mb-4 sm:text-[13px] min-[900px]:text-left"><span>Yash Ramdas — Product Designer for Enterprise SaaS &amp; AI</span></div>
                <h1 className="max-w-[680px] text-balance font-sans font-black leading-[0.96] tracking-[-0.055em] text-slate-950" style={{ fontSize: "clamp(2.5rem, 5.25vw, 4.25rem)" }}>
                  <span className="sr-only">I design the moment complex systems finally click.</span>
                  <span data-hero-construct="text" data-hero-key="headline-one" aria-hidden="true" className="block pb-1">I design the moment</span>
                  <span data-hero-construct="text" data-hero-key="headline-two" aria-hidden="true" className="block pb-2">complex systems <span data-hero-construct="accent-span" className="text-blue-600">finally click.</span></span>
                </h1>
                <p data-hero-construct="text" data-hero-key="description" className="mt-3 max-w-xl text-balance font-sans text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-lg">I untangle high-stakes AI and enterprise workflows, then turn them into clear products teams can ship—and people can use.</p>
                <div className="mt-5 flex w-full flex-wrap items-center justify-center gap-3 sm:mt-7 min-[900px]:justify-start">
                  <motion.button data-hero-construct="button-primary" style={{ x: primaryMagnet.x, y: primaryMagnet.y }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.985 }} onMouseMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); setPrimaryMagnet({ x: ((event.clientX - rect.left) / rect.width - 0.5) * 8, y: ((event.clientY - rect.top) / rect.height - 0.5) * 8 }); }} onMouseLeave={() => setPrimaryMagnet({ x: 0, y: 0 })} onClick={() => { soundManager.playClick(); onExploreWork(); }} transition={{ type: "spring", stiffness: 350, damping: 25 }} data-cursor-action="VIEW" className="group inline-flex h-11 w-[156px] cursor-pointer items-center justify-center gap-2 rounded-[2px] border-[1.5px] border-slate-950 bg-slate-950 px-4 font-sans text-[12px] font-extrabold text-white shadow-[3px_3px_0_#94a3b8] transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-black hover:shadow-[4px_5px_0_#94a3b8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4"><span>View my work</span><ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" /></motion.button>
                  <motion.a data-hero-construct="button-secondary" href="https://cal.com/productdesignwithyash" target="_blank" rel="noreferrer" aria-label="Book a design conversation with Yash" style={{ x: secondaryMagnet.x, y: secondaryMagnet.y }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.985 }} onMouseMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); setSecondaryMagnet({ x: ((event.clientX - rect.left) / rect.width - 0.5) * 8, y: ((event.clientY - rect.top) / rect.height - 0.5) * 8 }); }} onMouseLeave={() => setSecondaryMagnet({ x: 0, y: 0 })} onClick={() => soundManager.playClick()} transition={{ type: "spring", stiffness: 350, damping: 25 }} data-cursor-action="OPEN" className="group inline-flex h-11 w-[156px] cursor-pointer items-center justify-center rounded-[2px] border-[1.5px] border-slate-950 bg-white px-4 font-sans text-[12px] font-extrabold text-slate-950 shadow-[3px_3px_0_#cbd5e1] transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-[4px_5px_0_#94a3b8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-4"><span>Let&apos;s talk</span></motion.a>
                </div>
              </div>
            </HeroConstruction>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
