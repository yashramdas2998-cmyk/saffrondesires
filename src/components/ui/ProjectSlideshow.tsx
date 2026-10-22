import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Project } from "../../types/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { ProjectVisualMockup } from "./ProjectVisualMockup";

type ProjectSlide = {
  src?: string;
  alt: string;
  label: string;
};

const projectSlides: Record<string, ProjectSlide[]> = {
  paisapop: [
    { alt: "PaisaPop loan journey overview", label: "Loan journey redesign" },
    { src: "/case-studies/paisapop-screen-6-cibil-score-offer.png", alt: "PaisaPop credit score and loan offer screen", label: "Offer before paperwork" },
    { src: "/case-studies/paisapop-screen-12-aa-consent.png", alt: "PaisaPop Account Aggregator consent screen", label: "One-tap bank consent" },
  ],
  "mobius-canvas": [
    { alt: "Mobius Unified Canvas overview", label: "Unified ML workspace" },
    { src: "/images/case-study/unified-canvas/10_cockpit_live_runtime.png", alt: "Mobius live runtime cockpit", label: "Live runtime cockpit" },
    { src: "/images/case-study/unified-canvas/14_cockpit_issues_failures_view.png", alt: "Mobius issues and failures view", label: "Failure diagnosis in context" },
  ],
  finova: [
    { alt: "FinovaERP payment approval overview", label: "Approval workspace" },
    { src: "/case-studies/finova-payment-approval-cover.png", alt: "FinovaERP enterprise payment approval interface", label: "Evidence at decision time" },
    { src: "/case-studies/finova-cover-hero.jpg", alt: "FinovaERP payment workflow case study", label: "Traceable approval flow" },
  ],
  "lucio-legal": [
    { alt: "Lucio AI legal copilot overview", label: "Legal copilot" },
    { src: "/case-studies/lucio/lucio-prompt-interface.png", alt: "Lucio AI prompt interface", label: "Guided legal prompting" },
    { src: "/case-studies/lucio/lucio-step-response.png", alt: "Lucio AI cited response", label: "Verifiable cited response" },
  ],
  "cms-dita": [
    { alt: "Ved enterprise DITA authoring workspace", label: "Structured authoring workspace" },
    { src: "/case-studies/figma-variables-tokens.png", alt: "Design tokens and variables used across the product system", label: "System tokens & variables" },
  ],
};

interface ProjectSlideshowProps {
  project: Project;
  isHovered: boolean;
  onOpen?: () => void;
}

export const ProjectSlideshow: React.FC<ProjectSlideshowProps> = ({ project, isHovered, onOpen }) => {
  const slides = projectSlides[project.id] ?? [{ alt: `${project.title} overview`, label: "Project overview" }];
  const [activeSlide, setActiveSlide] = useState(0);
  const [isFocused, setIsFocused] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setActiveSlide(0);
  }, [project.id]);

  useEffect(() => {
    if (slides.length < 2 || reducedMotion || (!isHovered && !isFocused)) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isFocused, isHovered, reducedMotion, slides.length]);

  const showSlide = (next: number) => {
    setActiveSlide((next + slides.length) % slides.length);
  };

  const stopCardNavigation = (event: React.SyntheticEvent) => {
    event.stopPropagation();
  };

  const active = slides[activeSlide];

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${project.client || project.title} project highlights`}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") showSlide(activeSlide - 1);
        if (event.key === "ArrowRight") showSlide(activeSlide + 1);
      }}
    >
      <div
        className="relative overflow-hidden bg-slate-950 border border-slate-100 shadow-inner rounded-lg cursor-pointer"
        onClick={() => onOpen?.()}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${project.id}-${activeSlide}`}
            initial={reducedMotion ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            drag={slides.length > 1 && !reducedMotion ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.08}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45) showSlide(activeSlide + 1);
              if (info.offset.x > 45) showSlide(activeSlide - 1);
            }}
          >
            {active.src ? (
              <div className="aspect-[16/10] min-h-[220px] sm:min-h-[260px] max-h-[300px] bg-[#0A0D14] flex items-center justify-center p-2 sm:p-3">
                <motion.img
                  src={active.src}
                  alt={active.alt}
                  initial={{ opacity: 0, scale: 1.015, filter: "blur(8px)" }}
                  animate={loadedSrc === active.src ? { opacity: 1, scale: 1, filter: "blur(0px)" } : { opacity: 0, scale: 1.015, filter: "blur(8px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onLoad={() => setLoadedSrc(active.src || null)}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
            ) : (
              <ProjectVisualMockup type={project.visualType} isHovered={isHovered} />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent pointer-events-none">
          <div className="text-left text-white min-w-0">
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/65">Frame {String(activeSlide + 1).padStart(2, "0")}</div>
            <div className="font-sans text-xs sm:text-sm font-bold truncate">{active.label}</div>
          </div>

          {slides.length > 1 && (
            <div className="flex gap-1.5 pointer-events-auto">
              <button
                type="button"
                onClick={(event) => { stopCardNavigation(event); showSlide(activeSlide - 1); }}
                className="w-9 h-9 grid place-items-center bg-white text-slate-950 border border-white/70 shadow-md rounded-full transition-transform hover:-translate-x-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label="Previous project image"
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                onClick={(event) => { stopCardNavigation(event); showSlide(activeSlide + 1); }}
                className="w-9 h-9 grid place-items-center bg-[#2563EB] text-white border border-blue-400 shadow-md rounded-full transition-transform hover:translate-x-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                aria-label="Next project image"
              >
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      </div>

      {slides.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-3" aria-label="Choose project image">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.label}
              type="button"
              onClick={(event) => { stopCardNavigation(event); showSlide(slideIndex); }}
              className="group/dot relative h-6 px-1 flex items-center focus-visible:outline-none"
              aria-label={`Show ${slide.label}`}
              aria-current={slideIndex === activeSlide ? "true" : undefined}
            >
              <motion.span
                animate={{ width: slideIndex === activeSlide ? 24 : 8, backgroundColor: slideIndex === activeSlide ? "#2563EB" : "#CBD5E1" }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="block h-1.5 rounded-full group-hover/dot:bg-slate-500"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
