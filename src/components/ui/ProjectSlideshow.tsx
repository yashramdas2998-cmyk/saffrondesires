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
  fit?: "contain" | "cover";
};

const projectSlides: Record<string, ProjectSlide[]> = {
  paisapop: [
    { src: "/images/project-thumbnails/paisapop-v1.png", alt: "PaisaPop loan offer and credit score shown on a phone against a burgundy studio background", label: "Loan journey redesign", fit: "cover" },
    { src: "/case-studies/paisapop-screen-6-cibil-score-offer.png", alt: "PaisaPop credit score and loan offer screen", label: "Offer before paperwork" },
    { src: "/case-studies/paisapop-screen-12-aa-consent.png", alt: "PaisaPop Account Aggregator consent screen", label: "One-tap bank consent" },
  ],
  "mobius-canvas": [
    { src: "/images/project-thumbnails/unified-canvas-v7.png", alt: "Unified Canvas pipeline builder displayed on a minimal widescreen monitor", label: "Build, run, and diagnose in one canvas", fit: "cover" },
    { src: "/images/case-study/unified-canvas/10_cockpit_live_runtime.png", alt: "Mobius live runtime cockpit", label: "Live runtime cockpit" },
    { src: "/images/case-study/unified-canvas/14_cockpit_issues_failures_view.png", alt: "Mobius issues and failures view", label: "Failure diagnosis in context" },
  ],
  finova: [
    { src: "/images/project-thumbnails/finova-erp-v1.png", alt: "FinovaERP payment approval workspace staged on a midnight desktop", label: "Approval workspace", fit: "cover" },
    { src: "/case-studies/finova-payment-approval-cover.png", alt: "FinovaERP enterprise payment approval interface", label: "Evidence at decision time" },
    { src: "/case-studies/finova-cover-hero.jpg", alt: "FinovaERP payment workflow case study", label: "Traceable approval flow" },
  ],
  "lucio-legal": [
    { src: "/images/project-thumbnails/lucio-v1.png", alt: "Lucio legal copilot shown on a laptop in a cobalt studio environment", label: "Legal copilot", fit: "cover" },
    { src: "/case-studies/lucio/lucio-prompt-interface.png", alt: "Lucio AI prompt interface", label: "Guided legal prompting" },
    { src: "/case-studies/lucio/lucio-step-response.png", alt: "Lucio AI cited response", label: "Verifiable cited response" },
  ],
  "cms-dita": [
    { src: "/images/project-thumbnails/cms-ved-v3.png", alt: "Ved enterprise authoring workspace displayed on a minimal widescreen monitor", label: "Structured authoring workspace", fit: "cover" },
    { src: "/images/case-study/ved/02-media-library.png", alt: "Ved multi-format media library", label: "One library for every asset" },
    { src: "/images/case-study/ved/04-content-analytics.png", alt: "Ved content analytics dashboard", label: "Content health at a glance" },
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
      className="group/slideshow relative mx-auto w-full max-w-[720px]"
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
        className="relative aspect-[16/10] overflow-hidden bg-white rounded-lg cursor-pointer"
        onClick={() => onOpen?.()}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${project.id}-${activeSlide}`}
            className="h-full w-full"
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
              <div className="absolute inset-0 bg-white">
                <motion.img
                  src={active.src}
                  alt={active.alt}
                  initial={{ opacity: 0, scale: 1.015, filter: "blur(8px)" }}
                  animate={loadedSrc === active.src ? { opacity: 1, scale: 1, filter: "blur(0px)" } : { opacity: 0, scale: 1.015, filter: "blur(8px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onLoad={() => setLoadedSrc(active.src || null)}
                  className="block h-full w-full object-cover object-center"
                  loading="lazy"
                />
              </div>
            ) : (
              <ProjectVisualMockup type={project.visualType} isHovered={isHovered} />
            )}
          </motion.div>
        </AnimatePresence>

        {slides.length > 1 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3 opacity-0 transition-opacity duration-200 group-hover/slideshow:opacity-100 group-focus-within/slideshow:opacity-100">
            <div className="pointer-events-auto flex w-full items-center justify-between">
              <button
                type="button"
                onClick={(event) => { stopCardNavigation(event); showSlide(activeSlide - 1); }}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/70 bg-white/95 text-slate-950 shadow-md backdrop-blur-sm transition-transform hover:-translate-x-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label="Previous project image"
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                onClick={(event) => { stopCardNavigation(event); showSlide(activeSlide + 1); }}
                className="grid h-9 w-9 place-items-center rounded-full border border-blue-400 bg-[#2563EB] text-white shadow-md transition-transform hover:translate-x-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                aria-label="Next project image"
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>

      {slides.length > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex items-center justify-center gap-1.5 opacity-0 transition-opacity duration-200 group-hover/slideshow:opacity-100 group-focus-within/slideshow:opacity-100" aria-label="Choose project image">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.label}
              type="button"
              onClick={(event) => { stopCardNavigation(event); showSlide(slideIndex); }}
              className="group/dot pointer-events-auto relative flex h-5 items-center px-1 focus-visible:outline-none"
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
