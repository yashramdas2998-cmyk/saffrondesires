import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Project } from "../../types/portfolio";
import { WashiTape } from "../ui/WashiTape";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { soundManager } from "../../utils/sound";

interface HeroProjectDeckProps {
  projects: Project[];
  onSelectProject?: (project: Project) => void;
}

const AUTO_SWAP_MS = 5000;

const HERO_DECK_MEDIA: Record<string, { src: string; badge: string; alt: string }> = {
  "mobius-canvas": {
    src: "/images/project-thumbnails/unified-canvas-v7.png",
    badge: "ML canvas",
    alt: "Unified Canvas ML pipeline workspace preview",
  },
  "cms-dita": {
    src: "/images/project-thumbnails/cms-ved-v3.png",
    badge: "DITA CMS",
    alt: "Ved structured XML authoring workspace preview",
  },
  paisapop: {
    src: "/images/project-thumbnails/paisapop-v1.png",
    badge: "Fintech app",
    alt: "PaisaPop mobile credit and loan offer flow preview",
  },
  finova: {
    src: "/images/project-thumbnails/finova-erp-v1.png",
    badge: "Enterprise ERP",
    alt: "FinovaERP payment approval workspace preview",
  },
  "lucio-legal": {
    src: "/images/project-thumbnails/lucio-v1.png",
    badge: "Legal AI",
    alt: "Lucio legal AI copilot laptop interface preview",
  },
};

const SLOT_POSE = [
  { x: 0, y: 0, rotate: 1.3, scale: 1, zIndex: 30, opacity: 1 },
  { x: 10, y: -8, rotate: -2.4, scale: 0.965, zIndex: 24, opacity: 0.95 },
  { x: -10, y: 9, rotate: 4.1, scale: 0.93, zIndex: 18, opacity: 0.88 },
  { x: 14, y: 12, rotate: -4.4, scale: 0.895, zIndex: 12, opacity: 0.78 },
  { x: -6, y: 14, rotate: 2.2, scale: 0.865, zIndex: 6, opacity: 0.66 },
];

export const HeroProjectDeck: React.FC<HeroProjectDeckProps> = ({
  projects,
  onSelectProject,
}) => {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [shufflingCard, setShufflingCard] = useState<{
    id: string;
    phase: "out" | "tuck";
    dir: 1 | -1;
  } | null>(null);
  const shuffleTimerRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const deckProjects = useMemo(() => projects.slice(0, 5), [projects]);
  const total = deckProjects.length;

  const clearShuffleTimers = useCallback(() => {
    if (shuffleTimerRef.current !== null) {
      window.clearTimeout(shuffleTimerRef.current);
      shuffleTimerRef.current = null;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearShuffleTimers(), [clearShuffleTimers]);

  const stepDeck = useCallback(
    (dir: 1 | -1) => {
      if (total < 2) return;

      const departingIndex =
        dir === 1 ? activeIndex : (activeIndex - 1 + total) % total;
      const movingId = deckProjects[departingIndex]?.id;

      setActiveIndex((prev) => (prev + dir + total) % total);

      if (reducedMotion || !movingId) return;

      clearShuffleTimers();
      setShufflingCard({ id: movingId, phase: "out", dir });

      shuffleTimerRef.current = window.setTimeout(() => {
        setShufflingCard((prev) =>
          prev && prev.id === movingId ? { ...prev, phase: "tuck" } : prev
        );
      }, 220);

      settleTimerRef.current = window.setTimeout(() => {
        setShufflingCard((prev) => (prev && prev.id === movingId ? null : prev));
      }, 520);
    },
    [activeIndex, clearShuffleTimers, deckProjects, reducedMotion, total]
  );

  const goToIndex = useCallback(
    (targetIndex: number) => {
      if (targetIndex === activeIndex || total < 2) return;
      clearShuffleTimers();
      setShufflingCard(null);
      setActiveIndex(((targetIndex % total) + total) % total);
    },
    [activeIndex, clearShuffleTimers, total]
  );

  useEffect(() => {
    if (total < 2 || isPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      stepDeck(1);
    }, AUTO_SWAP_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, stepDeck, total]);

  if (total === 0) return null;

  return (
    <div
      data-hero-construct="showcase-frame"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="pointer-events-auto relative select-none"
      aria-label="Shipped project card deck"
    >
      {/* Keep layout footprint locked to front card proportions */}
      <div className="relative w-full">
        {/* Invisible spacer mirrors card height cleanly */}
        <div aria-hidden="true" className="invisible border border-transparent p-2">
          <div className="mb-2 pb-2 text-[8px]">Spacer</div>
          <div className="aspect-[1.38/1] w-full" />
          <div className="mt-2 h-[34px]" />
        </div>

        {deckProjects.map((project, index) => {
          const offset = (index - activeIndex + total) % total;
          const isFront = offset === 0;
          const basePose = SLOT_POSE[Math.min(offset, SLOT_POSE.length - 1)];
          const media = HERO_DECK_MEDIA[project.id] ?? {
            src: "/case-studies/unified-canvas-cover.png",
            badge: project.category,
            alt: `${project.title} preview`,
          };

          const isFlungOut =
            shufflingCard?.id === project.id && shufflingCard.phase === "out";

          const animatedTarget = isFlungOut
            ? {
                x: shufflingCard.dir === 1 ? 66 : -54,
                y: -16,
                rotate: shufflingCard.dir === 1 ? 8.5 : -7,
                scale: 0.96,
                opacity: 0.94,
              }
            : {
                x: basePose.x,
                y: basePose.y,
                rotate: basePose.rotate,
                scale: basePose.scale,
                opacity: basePose.opacity,
              };

          const cardZIndex = isFlungOut ? 40 : basePose.zIndex;

          return (
            <motion.article
              key={project.id}
              initial={false}
              animate={animatedTarget}
              whileHover={
                isFront
                  ? {
                      y: -4,
                      rotate: 0.3,
                      scale: 1.015,
                    }
                  : undefined
              }
              transition={{
                type: "spring",
                stiffness: 290,
                damping: 25,
                mass: 0.85,
              }}
              style={{ zIndex: cardZIndex, originX: 0.5, originY: 0.5 }}
              onClick={() => {
                if (isFront) {
                  soundManager.playClick();
                  onSelectProject?.(project);
                } else {
                  soundManager.playClick();
                  goToIndex(index);
                }
              }}
              aria-hidden={!isFront}
              data-cursor-action={isFront ? "OPEN" : undefined}
              className={[
                "group/deck absolute inset-0 border p-2 transition-shadow duration-200",
                isFront
                  ? "cursor-pointer border-slate-300 bg-[#f8fafc] shadow-[8px_10px_0_#dbeafe] hover:border-slate-400 hover:shadow-[10px_13px_0_#bfdbfe]"
                  : "cursor-pointer border-slate-300/90 bg-white/95 shadow-[4px_6px_0_#e2e8f0]",
              ].join(" ")}
            >
              {isFront && (
                <>
                  <WashiTape
                    color="yellow"
                    size="md"
                    rotation={-12}
                    className="pointer-events-none absolute -left-2 -top-2.5"
                  />
                  <WashiTape
                    color="pink"
                    size="md"
                    rotation={14}
                    className="pointer-events-none absolute -right-2 -top-2.5"
                  />
                </>
              )}

              {/* Card Header Meta */}
              <div className="mb-2 flex items-center justify-between border-b border-slate-200 px-1 pb-2 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-slate-500">
                <span>Shipped system / {project.number ?? String(index + 1).padStart(2, "0")}</span>
                <span className="text-blue-600">{media.badge}</span>
              </div>

              {/* Project Preview Thumbnail */}
              <div className="relative overflow-hidden border border-slate-200/80 bg-slate-100">
                <img
                  data-hero-construct={isFront ? "showcase-img" : undefined}
                  src={media.src}
                  alt={media.alt}
                  draggable={false}
                  className="aspect-[1.38/1] w-full object-cover object-center transition-transform duration-300 group-hover/deck:scale-[1.02]"
                />
                {isFront && (
                  <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-[2px] border border-slate-900/15 bg-white/92 px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.08em] text-slate-800 opacity-0 shadow-sm backdrop-blur transition-opacity duration-200 group-hover/deck:opacity-100">
                    Case study <ArrowUpRight size={10} />
                  </span>
                )}
              </div>

              {/* Card Footer & Deck Navigation */}
              <div className="mt-2 flex items-center justify-between gap-2 px-1">
                {isFront ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      soundManager.playClick();
                      onSelectProject?.(project);
                    }}
                    aria-label={`Open ${project.title} case study (${project.client})`}
                    className="min-w-0 flex-1 cursor-pointer rounded-[2px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1"
                  >
                    <div className="truncate font-sans text-[11px] font-extrabold leading-tight tracking-[-0.02em] text-slate-900 group-hover/deck:text-blue-600">
                      {project.title}
                    </div>
                    <div className="truncate font-mono text-[8px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                      {[project.client, project.year].filter(Boolean).join(" — ")}
                    </div>
                  </button>
                ) : (
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-sans text-[11px] font-extrabold leading-tight tracking-[-0.02em] text-slate-900">
                      {project.title}
                    </div>
                    <div className="truncate font-mono text-[8px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                      {[project.client, project.year].filter(Boolean).join(" — ")}
                    </div>
                  </div>
                )}

                {isFront && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex shrink-0 items-center gap-1"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        stepDeck(-1);
                      }}
                      aria-label="Previous project card"
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-900 hover:text-slate-950"
                    >
                      <ChevronLeft size={12} />
                    </button>

                    <div className="flex items-center gap-1 px-0.5" role="tablist" aria-label="Choose project card">
                      {deckProjects.map((dotProject, dotIdx) => (
                        <button
                          key={dotProject.id}
                          type="button"
                          role="tab"
                          aria-selected={dotIdx === activeIndex}
                          aria-label={`Show ${dotProject.title}`}
                          onClick={() => {
                            soundManager.playClick();
                            goToIndex(dotIdx);
                          }}
                          className={[
                            "h-1.5 cursor-pointer rounded-full transition-all duration-200",
                            dotIdx === activeIndex
                              ? "w-3.5 bg-blue-600"
                              : "w-1.5 bg-slate-300 hover:bg-slate-400",
                          ].join(" ")}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        stepDeck(1);
                      }}
                      aria-label="Next project card"
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-900 hover:text-slate-950"
                    >
                      <ChevronRight size={12} />
                    </button>
                  </div>
                )}
              </div>

              {/* 5s Auto-swap Progress Hairline */}
              {isFront && !reducedMotion && (
                <div className="mt-1.5 h-[2px] w-full overflow-hidden rounded-full bg-slate-200/80">
                  <motion.div
                    key={`${project.id}-${isPaused ? "paused" : "live"}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPaused ? 0 : 1 }}
                    transition={
                      isPaused
                        ? { duration: 0.15 }
                        : { duration: AUTO_SWAP_MS / 1000, ease: "linear" }
                    }
                    style={{ originX: 0 }}
                    className="h-full w-full bg-blue-600/80"
                  />
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};
