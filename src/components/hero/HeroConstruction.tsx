import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { animate, useReducedMotion, type AnimationPlaybackControls } from "framer-motion";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  MousePointer2,
  RotateCcw,
  SkipForward,
} from "lucide-react";
import { soundManager } from "../../utils/sound";
import { WashiTape } from "../ui/WashiTape";
import {
  type AgentState,
  clamp01,
  easeOutCubic,
  evaluateHeroTimeline,
  type Geometry,
  lerp,
  type Rect,
  type ShowcaseCardMeta,
  type TextBoxMeta,
} from "./heroTimeline";

const SESSION_KEY = "hero-construction-seen-v6";

const DECK_STACK_BACK = [
  { x: 10, y: -8, rotate: -2.4, scale: 0.965, zIndex: 24, opacity: 0.95 },
  { x: -10, y: 9, rotate: 4.1, scale: 0.93, zIndex: 18, opacity: 0.88 },
  { x: 14, y: 12, rotate: -4.4, scale: 0.895, zIndex: 12, opacity: 0.78 },
  { x: -6, y: 14, rotate: 2.2, scale: 0.865, zIndex: 6, opacity: 0.66 },
];

function AgentCursor({ agent, compact }: { agent: AgentState; compact: boolean }) {
  if (!agent.visible) return null;
  return (
    <div
      className="pointer-events-none absolute left-0 top-0 z-[75] will-change-transform"
      style={{
        transform: `translate3d(${agent.x}px, ${agent.y}px, 0) scale(${agent.pressing ? 0.86 : 1})`,
        transition: "transform 60ms ease-out",
      }}
    >
      {agent.pulsing && (
        <span
          className="absolute -left-3.5 -top-3.5 h-7 w-7 animate-ping rounded-full border-2 opacity-65"
          style={{ borderColor: agent.color }}
        />
      )}

      {/* Figma-style SVG cursor with exact tip pinned at (0, 0) */}
      <svg
        width={compact ? 14 : 17}
        height={compact ? 14 : 17}
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="block drop-shadow-[0_2px_4px_rgba(15,23,42,0.28)]"
      >
        <path
          d="M0.5 0.5 L14 5.8 L8.2 8.2 L5.8 14 Z"
          fill={agent.color}
          stroke="#FFFFFF"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
      </svg>

      {!compact && (
        <div
          style={{ backgroundColor: agent.color, boxShadow: `0 6px 16px ${agent.color}38` }}
          className="-mt-0.5 ml-3 w-max rounded-r-xl rounded-bl-xl rounded-tl-none px-2.5 py-1 text-left font-sans text-white"
        >
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-extrabold leading-none">{agent.name}</span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/90" />
          </div>
          <div className="mt-0.5 font-mono text-[8px] font-semibold leading-none text-white/85">
            {agent.task}
          </div>
        </div>
      )}
    </div>
  );
}

function CornerHandles({ color = "#7C3AED" }: { color?: string }) {
  return (
    <>
      {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos) => (
        <span
          key={pos}
          style={{ borderColor: color }}
          className={`absolute h-2 w-2 border-[1.5px] bg-white ${pos}`}
        />
      ))}
    </>
  );
}

interface HeroConstructionProps {
  children: React.ReactNode;
  className?: string;
}

export const HeroConstruction: React.FC<HeroConstructionProps> = ({ children, className = "" }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [geo, setGeo] = useState<Geometry | null>(null);
  const [playing, setPlaying] = useState(false);
  const [hasCompletedOnce, setHasCompletedOnce] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [failed, setFailed] = useState(false);
  const [compact, setCompact] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 900 : false
  );

  const animControlRef = useRef<AnimationPlaybackControls | null>(null);
  const lastSoundSecRef = useRef<number>(-1);
  const lastKeyCharRef = useRef<number>(0);

  const measureGeometry = useCallback((): Geometry | null => {
    const root = rootRef.current;
    if (!root) return null;
    const rootRect = root.getBoundingClientRect();
    if (rootRect.width < 10 || rootRect.height < 10) return null;

    const toLocal = (el: Element | null): Rect | null => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return null;
      return {
        x: r.left - rootRect.left,
        y: r.top - rootRect.top,
        width: r.width,
        height: r.height,
      };
    };

    // Recover unrotated layout bounds centered around CSS-transformed element
    const toUnrotatedLocal = (el: HTMLElement | null): Rect | null => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return null;
      const ow = el.offsetWidth || r.width;
      const oh = el.offsetHeight || r.height;
      return {
        x: r.left - rootRect.left + (r.width - ow) / 2,
        y: r.top - rootRect.top + (r.height - oh) / 2,
        width: ow,
        height: oh,
      };
    };

    const contentFrame = toLocal(root.querySelector("[data-hero-construct='content-frame']")) ?? {
      x: rootRect.width * 0.06,
      y: rootRect.height * 0.16,
      width: rootRect.width * 0.62,
      height: rootRect.height * 0.64,
    };

    const buttonPrimary = toLocal(root.querySelector("[data-hero-construct='button-primary']"));
    const buttonSecondary = toLocal(root.querySelector("[data-hero-construct='button-secondary']"));

    let ctaGroup: Rect | null = null;
    if (buttonPrimary && buttonSecondary) {
      const minX = Math.min(buttonPrimary.x, buttonSecondary.x);
      const minY = Math.min(buttonPrimary.y, buttonSecondary.y);
      const maxX = Math.max(buttonPrimary.x + buttonPrimary.width, buttonSecondary.x + buttonSecondary.width);
      const maxY = Math.max(buttonPrimary.y + buttonPrimary.height, buttonSecondary.y + buttonSecondary.height);
      ctaGroup = { x: minX - 4, y: minY - 4, width: maxX - minX + 8, height: maxY - minY + 8 };
    }

    // Read active deck card metadata dynamically from DOM so card content matches 1:1
    const showcaseEl = root.querySelector<HTMLElement>("[data-hero-construct='showcase-frame']");
    const showcaseImgEl = root.querySelector<HTMLImageElement>("[data-hero-construct='showcase-img']");
    const activeArticle =
      showcaseEl?.querySelector<HTMLElement>("article[aria-hidden='false']") ??
      showcaseEl?.querySelector<HTMLElement>("article");
    const headerSpans = activeArticle?.querySelectorAll("div.mb-2 span");
    const footerBtn = activeArticle?.querySelector("button[aria-label^='Open '] div");
    const footerSub = activeArticle?.querySelectorAll("button[aria-label^='Open '] div")?.[1];

    const showcaseMeta: ShowcaseCardMeta = {
      src: showcaseImgEl?.getAttribute("src") || "/images/project-thumbnails/paisapop-v1.png",
      headerLeft: headerSpans?.[0]?.textContent?.trim() || "Shipped system / 01",
      headerRight: headerSpans?.[1]?.textContent?.trim() || "Fintech app",
      title: footerBtn?.textContent?.trim() || "See the Loan Offer Before Sharing Sensitive Data",
      subtitle: footerSub?.textContent?.trim() || "PAISAPOP — 2024",
    };

    const texts: TextBoxMeta[] = Array.from(
      root.querySelectorAll<HTMLElement>("[data-hero-construct='text']")
    ).map((node, index) => {
      const r = node.getBoundingClientRect();
      const cs = window.getComputedStyle(node);
      const accentEl = node.querySelector<HTMLElement>("[data-hero-construct='accent-span']");
      const fullText = (node.textContent || "").replace(/\s+/g, " ").trim();
      const accentText = accentEl ? (accentEl.textContent || "").trim() : undefined;

      return {
        key: node.dataset.heroKey || String(index),
        text: fullText,
        accentText,
        x: r.left - rootRect.left,
        y: r.top - rootRect.top,
        width: Math.max(r.width, 40),
        height: Math.max(r.height, 20),
        style: {
          fontFamily: cs.fontFamily,
          fontSizePx: parseFloat(cs.fontSize) || 16,
          fontWeight: cs.fontWeight,
          lineHeight: cs.lineHeight,
          letterSpacing: cs.letterSpacing,
          textTransform: (cs.textTransform || "none") as React.CSSProperties["textTransform"],
          textAlign: (cs.textAlign || "left") as React.CSSProperties["textAlign"],
          display: cs.display || "block",
          paddingBottom: cs.paddingBottom || "0px",
          color: cs.color,
        },
      };
    });

    const padX = Math.max(12, rootRect.width * 0.015);
    const padY = Math.max(12, rootRect.height * 0.025);

    return {
      rootW: rootRect.width,
      rootH: rootRect.height,
      heroFrame: {
        x: padX,
        y: padY,
        width: rootRect.width - padX * 2,
        height: rootRect.height - padY * 2,
      },
      contentFrame,
      ctaGroup,
      showcaseFrame: toUnrotatedLocal(showcaseEl),
      showcaseImg: toUnrotatedLocal(showcaseImgEl),
      showcaseMeta,
      profileFrame: toUnrotatedLocal(root.querySelector<HTMLElement>("[data-hero-construct='profile-frame']")),
      profileImg: toUnrotatedLocal(root.querySelector<HTMLElement>("[data-hero-construct='profile-img']")),
      stickyFrame: toUnrotatedLocal(root.querySelector<HTMLElement>("[data-hero-construct='sticky-frame']")),
      buttonPrimary,
      buttonSecondary,
      texts,
    };
  }, []);

  useLayoutEffect(() => {
    const update = () => {
      setCompact(window.innerWidth < 900);
      const measured = measureGeometry();
      if (measured) setGeo(measured);
    };
    update();

    if (typeof document !== "undefined" && "fonts" in document) {
      void document.fonts.ready.then(update).catch(() => {});
    }

    const ro = new ResizeObserver(update);
    if (rootRef.current) ro.observe(rootRef.current);
    return () => ro.disconnect();
  }, [measureGeometry]);

  const stopLoop = useCallback(() => {
    if (animControlRef.current) {
      animControlRef.current.stop();
      animControlRef.current = null;
    }
  }, []);

  const finish = useCallback(() => {
    stopLoop();
    setPlaying(false);
    setHasCompletedOnce(true);
    soundManager.stopTypingLoop();
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* ignore storage errors */
    }
  }, [stopLoop]);

  const startPlayback = useCallback(() => {
    try {
      stopLoop();
      const isCompact = typeof window !== "undefined" && window.innerWidth < 900;
      setCompact(isCompact);
      const duration = isCompact ? 5.3 : 8.0;

      const measured = measureGeometry();
      if (!measured || measured.texts.length === 0) {
        setFailed(true);
        setPlaying(false);
        return;
      }
      setGeo(measured);
      setFailed(false);
      setElapsedSec(0);
      lastSoundSecRef.current = -1;
      lastKeyCharRef.current = 0;
      setPlaying(true);

      animControlRef.current = animate(0, duration, {
        duration,
        ease: "linear",
        onUpdate: (sec) => {
          const prev = lastSoundSecRef.current;
          if (prev < 1.06 && sec >= 1.06) soundManager.playSnap();
          if (prev < 1.50 && sec >= 1.50) soundManager.playClick();
          if (prev < 3.16 && sec >= 3.16) soundManager.playClick();
          if (prev < 4.60 && sec >= 4.60) soundManager.playClick();
          if (prev < 6.01 && sec >= 6.01) soundManager.playSnap();
          lastSoundSecRef.current = sec;
          setElapsedSec(sec);
        },
        onComplete: () => {
          finish();
        },
      });
    } catch {
      setFailed(true);
      finish();
    }
  }, [finish, measureGeometry, stopLoop]);

  useEffect(() => {
    const forceReview = new URLSearchParams(window.location.search).has("hero-construction");
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (!reducedMotion && (forceReview || !seen)) {
      let cancelled = false;
      const kickoff = () => {
        if (!cancelled) startPlayback();
      };

      if (typeof document !== "undefined" && "fonts" in document) {
        Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 140)),
        ]).then(() => requestAnimationFrame(kickoff));
      } else {
        requestAnimationFrame(kickoff);
      }

      return () => {
        cancelled = true;
        stopLoop();
      };
    } else {
      setHasCompletedOnce(true);
      setPlaying(false);
    }
    return () => stopLoop();
    // Intentionally run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const timelineState = useMemo(() => {
    if (!geo || !playing) return null;
    return evaluateHeroTimeline(geo, elapsedSec, compact);
  }, [compact, elapsedSec, geo, playing]);

  useEffect(() => {
    if (!timelineState) return;
    const totalChars =
      timelineState.textStates.reduce((acc, st) => acc + st.typedString.length, 0) +
      timelineState.showcaseTitleTyped.length;
    if (totalChars > lastKeyCharRef.current && totalChars % 4 === 0) {
      soundManager.playKeyClick();
    }
    lastKeyCharRef.current = totalChars;
  }, [timelineState]);

  const showLiveCanvas = playing && !failed && timelineState !== null;
  const showConstructedElements = showLiveCanvas && !timelineState.revealRealHero;
  const realHeroOpacity = !showLiveCanvas ? 1 : timelineState.revealRealHero ? 1 : 0;

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {/* Real semantic production Hero — layout always reserved; revealed seamlessly right before overlay dissolves */}
      <div
        className="relative z-10 h-full w-full"
        style={{
          opacity: realHeroOpacity,
          pointerEvents: showLiveCanvas && !timelineState?.revealRealHero ? "none" : "auto",
        }}
      >
        {children}
      </div>

      {/* Live Multi-Agent Construction Canvas (hidden from assistive tech) */}
      {showLiveCanvas && timelineState && geo && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-40 overflow-visible">
          {/* Temporary Canvas Grid & Alignment Tools (dissolves smoothly in final 0.7s) */}
          <div style={{ opacity: timelineState.toolOverlayOpacity }} className="absolute inset-0 overflow-visible">
            {/* Subtle Stitch blueprint canvas grid */}
            <div
              className="absolute inset-0 rounded-[4px] opacity-65"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(37,99,235,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.065) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* 1. Main Hero Frame Blueprint */}
            {timelineState.heroVisible && (
              <div
                style={{
                  left: geo.heroFrame.x,
                  top: geo.heroFrame.y,
                  width: timelineState.heroW,
                  height: timelineState.heroH,
                }}
                className="absolute border-[1.5px] border-purple-500/80 bg-white/25"
              >
                <span className="absolute -top-6 left-0 bg-[#7C3AED] px-2 py-0.5 font-mono text-[9px] font-bold text-white shadow-xs">
                  Hero / Frame
                </span>
                <CornerHandles color="#7C3AED" />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#7C3AED] px-2 py-0.5 font-mono text-[9px] font-bold text-white shadow-sm">
                  {Math.round(timelineState.heroW)} × {Math.round(timelineState.heroH)}
                </span>
              </div>
            )}

            {/* 2. Nested Content Frame */}
            {timelineState.contentVisible && (
              <div
                style={{
                  left: geo.contentFrame.x,
                  top: geo.contentFrame.y,
                  width: timelineState.contentW,
                  height: timelineState.contentH,
                }}
                className="absolute border border-dashed border-purple-400/80 bg-transparent"
              >
                <span className="absolute -top-5 left-0 rounded-sm bg-purple-100 px-1.5 py-0.5 font-mono text-[8px] font-bold text-purple-700">
                  Content / Frame
                </span>
                <CornerHandles color="#9333EA" />
              </div>
            )}

            {/* 3. Nested CTA Group Layout Slot */}
            {timelineState.ctaSlotVisible && geo.ctaGroup && (
              <div
                style={{
                  left: geo.ctaGroup.x,
                  top: geo.ctaGroup.y,
                  width: timelineState.ctaSlotW,
                  height: timelineState.ctaSlotH,
                }}
                className="absolute border border-dashed border-purple-400/75"
              >
                <span className="absolute -top-4 left-0 font-mono text-[7.5px] font-bold text-purple-600">
                  Actions / Flex Row
                </span>
              </div>
            )}

            {/* Smart Alignment Guides & Spacing Indicators */}
            {timelineState.showCenterGuide && (
              <div
                style={{ left: geo.contentFrame.x }}
                className="absolute bottom-[5%] top-[5%] w-px bg-fuchsia-500/85"
              />
            )}
            {timelineState.showTopSnapGuide && geo.showcaseFrame && (
              <div
                style={{ top: geo.showcaseFrame.y }}
                className="absolute left-[3%] right-[2%] h-px bg-fuchsia-500/85"
              />
            )}
            {timelineState.showGridAlignmentRefine && geo.showcaseFrame && (
              <div
                style={{
                  left: geo.contentFrame.x + geo.contentFrame.width,
                  top: geo.showcaseFrame.y + 32,
                  width: Math.max(12, geo.showcaseFrame.x - (geo.contentFrame.x + geo.contentFrame.width)),
                }}
                className="absolute flex items-center justify-center border-t border-dashed border-fuchsia-500/80 font-mono text-[8px] font-bold text-fuchsia-600"
              >
                <span className="-mt-4 rounded bg-fuchsia-50 px-1">Gutter snap</span>
              </div>
            )}
            {timelineState.showButtonSpacing && geo.buttonPrimary && geo.buttonSecondary && (
              <div
                style={{
                  left: geo.buttonPrimary.x + geo.buttonPrimary.width,
                  top: geo.buttonPrimary.y + geo.buttonPrimary.height * 0.5,
                  width: Math.max(8, geo.buttonSecondary.x - (geo.buttonPrimary.x + geo.buttonPrimary.width)),
                }}
                className="absolute flex items-center justify-center border-t border-pink-500 font-mono text-[8px] font-bold text-pink-600"
              >
                <span className="-mt-4 rounded bg-pink-50 px-1">12px</span>
              </div>
            )}
          </div>

          {/* ─── CONSTRUCTED UI LAYER (Hidden once identical real hero takes over) ─── */}
          {showConstructedElements && (
            <div className="pointer-events-none absolute inset-0 overflow-visible">
              {/* 1. Desktop Stacked Project Deck (`HeroProjectDeck`) */}
              {!compact && timelineState.showcaseVisible && geo.showcaseFrame && (
                <div
                  style={{
                    left: geo.showcaseFrame.x,
                    top: geo.showcaseFrame.y,
                    width: geo.showcaseFrame.width * timelineState.showcaseDrawU,
                    height: geo.showcaseFrame.height * timelineState.showcaseDrawU,
                  }}
                  className="absolute z-10 overflow-visible"
                >
                  <span
                    style={{ opacity: timelineState.toolOverlayOpacity }}
                    className="absolute -top-5 left-0 font-mono text-[8px] font-bold text-purple-600"
                  >
                    Project Deck / 01–05
                  </span>

                  {/* Background Stacked Deck Cards Fanning Out */}
                  {timelineState.showcaseStackU > 0.02 &&
                    DECK_STACK_BACK.map((pose, idx) => (
                      <div
                        key={idx}
                        style={{
                          zIndex: pose.zIndex,
                          opacity: pose.opacity * timelineState.showcaseStackU,
                          transform: `translate(${pose.x * timelineState.showcaseStackU}px, ${
                            pose.y * timelineState.showcaseStackU
                          }px) rotate(${pose.rotate * timelineState.showcaseStackU}deg) scale(${lerp(
                            0.98,
                            pose.scale,
                            timelineState.showcaseStackU
                          )})`,
                          borderColor: timelineState.showcaseStrokeApplied ? "#cbd5e1" : "#94a3b8",
                          borderStyle: timelineState.showcaseStrokeApplied ? "solid" : "dashed",
                          backgroundColor: timelineState.showcaseFillApplied
                            ? "rgba(255,255,255,0.95)"
                            : "rgba(255,255,255,0.35)",
                          boxShadow: timelineState.showcaseShadowApplied ? "4px 6px 0 #e2e8f0" : "none",
                        }}
                        className="absolute inset-0 border p-2 transition-[background-color,border-color,box-shadow] duration-150"
                      />
                    ))}

                  {/* Front Interactive Deck Card */}
                  <div
                    style={{
                      zIndex: 30,
                      backgroundColor: timelineState.showcaseFillApplied ? "#f8fafc" : "rgba(255,255,255,0.24)",
                      borderColor: timelineState.showcaseStrokeApplied ? "#cbd5e1" : "#94a3b8",
                      borderStyle: timelineState.showcaseStrokeApplied ? "solid" : "dashed",
                      boxShadow: timelineState.showcaseShadowApplied ? "8px 10px 0 #dbeafe" : "none",
                      transform: `rotate(${timelineState.showcaseShadowApplied ? 1.3 : 0}deg)`,
                    }}
                    className="relative h-full w-full border p-2 transition-[background-color,border-color,box-shadow,transform] duration-150"
                  >
                    {/* Washi Tape Corners Placed by Component Agent */}
                    {timelineState.showcaseTapePlaced && (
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

                    {timelineState.showcaseDrawU > 0.88 && (
                      <>
                        <div className="mb-2 flex items-center justify-between border-b border-slate-200 px-1 pb-2 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-slate-500">
                          <span>{timelineState.showcaseHeaderTyped1 || "\u00A0"}</span>
                          <span className={timelineState.showcaseFillApplied ? "text-blue-600" : "text-slate-400"}>
                            {timelineState.showcaseHeaderTyped2}
                          </span>
                        </div>

                        <div className="relative aspect-[1.38/1] w-full overflow-hidden border border-dashed border-slate-300 bg-slate-100/80">
                          {timelineState.showcaseImgPlaced ? (
                            <>
                              <img
                                src={geo.showcaseMeta.src}
                                alt=""
                                style={{ transform: `scale(${timelineState.showcaseCropScale})` }}
                                className="h-full w-full object-cover object-center transition-transform duration-100"
                              />
                              {timelineState.showcaseCropAdjusting && (
                                <div className="pointer-events-none absolute inset-0 border-2 border-[#059669]">
                                  <CornerHandles color="#059669" />
                                  <span className="absolute right-1.5 top-1.5 rounded bg-[#059669] px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-white">
                                    Crop {timelineState.showcaseCropScale.toFixed(2)}×
                                  </span>
                                </div>
                              )}
                            </>
                          ) : (
                            <div className="flex h-full w-full items-center justify-center font-mono text-[8px] uppercase text-slate-400">
                              Image Drop Slot
                            </div>
                          )}
                        </div>

                        {/* Card Footer & Controls */}
                        <div className="mt-2 flex items-center justify-between gap-2 px-1">
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-sans text-[11px] font-extrabold leading-tight tracking-[-0.02em] text-slate-900">
                              {timelineState.showcaseTitleTyped || "\u00A0"}
                            </div>
                            <div className="truncate font-mono text-[8px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                              {timelineState.showcaseSubTyped || "\u00A0"}
                            </div>
                          </div>

                          {timelineState.showcaseControlsVisible && (
                            <div className="flex shrink-0 items-center gap-1">
                              <span className="flex h-6 w-6 items-center justify-center rounded-[2px] border border-slate-200 bg-white text-slate-600">
                                <ChevronLeft size={12} />
                              </span>
                              <div className="flex items-center gap-1 px-0.5">
                                <span className="h-1.5 w-3.5 rounded-full bg-blue-600" />
                                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                                <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                              </div>
                              <span className="flex h-6 w-6 items-center justify-center rounded-[2px] border border-slate-200 bg-white text-slate-600">
                                <ChevronRight size={12} />
                              </span>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Floating Dragged Deck Asset Thumbnail Before Drop */}
              {!compact && geo.showcaseImg && timelineState.showcaseDragU > 0 && !timelineState.showcaseImgPlaced && (
                <div
                  style={{
                    left: lerp(
                      Math.min(geo.rootW - 140, geo.showcaseImg.x + geo.showcaseImg.width + 10),
                      geo.showcaseImg.x + geo.showcaseImg.width * 0.08,
                      easeOutCubic(timelineState.showcaseDragU)
                    ),
                    top: lerp(
                      Math.max(12, geo.showcaseImg.y - 36),
                      geo.showcaseImg.y + geo.showcaseImg.height * 0.08,
                      easeOutCubic(timelineState.showcaseDragU)
                    ),
                    width: lerp(112, geo.showcaseImg.width * 0.84, easeOutCubic(timelineState.showcaseDragU)),
                  }}
                  className="pointer-events-none absolute z-[65] overflow-hidden rounded border-2 border-[#059669] bg-white shadow-2xl"
                >
                  <img src={geo.showcaseMeta.src} alt="" className="aspect-[1.38/1] w-full object-cover" />
                  <div className="bg-[#059669] px-1.5 py-0.5 font-mono text-[7px] font-bold text-white">
                    project-cover.png
                  </div>
                </div>
              )}

              {/* 2. Desktop Portrait Cutout & Hand-Drawn Ink Doodle (`HeroPortraitCutout`) */}
              {!compact && timelineState.profileVisible && geo.profileFrame && (
                <div
                  style={{
                    left: geo.profileFrame.x,
                    top: geo.profileFrame.y,
                    width: geo.profileFrame.width * timelineState.profileDrawU,
                    height: geo.profileFrame.height * timelineState.profileDrawU,
                  }}
                  className="absolute z-30 select-none overflow-visible"
                >
                  <span
                    style={{ opacity: timelineState.toolOverlayOpacity }}
                    className="absolute -top-5 left-0 font-mono text-[8px] font-bold text-purple-600"
                  >
                    Cutout / Portrait
                  </span>

                  {/* Hand-drawn doodle callout drawn stroke-by-stroke */}
                  {timelineState.profileDoodleDrawU > 0.02 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-3 z-20 w-[124px] xl:-right-14 xl:-top-2 xl:w-[136px]"
                    >
                      <svg
                        viewBox="0 0 140 120"
                        className="h-auto w-full overflow-visible text-slate-900"
                        fill="none"
                      >
                        <path
                          d="M78 14 L74 3 M90 16 L98 4 M97 25 L110 21"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeDasharray="60"
                          strokeDashoffset={60 * (1 - timelineState.profileDoodleDrawU)}
                        />
                        <g
                          transform="translate(26, 30) rotate(6)"
                          style={{ opacity: clamp01((timelineState.profileDoodleDrawU - 0.15) / 0.45) }}
                        >
                          <text
                            x="0"
                            y="0"
                            fill="currentColor"
                            fontSize="15.5"
                            fontWeight="800"
                            letterSpacing="-0.02em"
                            style={{ fontFamily: "var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif)" }}
                          >
                            Hi, this
                          </text>
                          <text
                            x="12"
                            y="19"
                            fill="currentColor"
                            fontSize="15.5"
                            fontWeight="800"
                            letterSpacing="-0.02em"
                            style={{ fontFamily: "var(--font-sans, 'Plus Jakarta Sans', system-ui, sans-serif)" }}
                          >
                            is me!
                          </text>
                        </g>
                        <path
                          d="M93 52 C110 74, 96 105, 42 104"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeDasharray="110"
                          strokeDashoffset={110 * (1 - timelineState.profileDoodleDrawU)}
                        />
                        <path
                          d="M52 96 L40 104 L51 113"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray="40"
                          strokeDashoffset={40 * (1 - clamp01((timelineState.profileDoodleDrawU - 0.6) / 0.4))}
                        />
                      </svg>
                    </div>
                  )}

                  {timelineState.profileImgPlaced ? (
                    <div className="relative h-full w-full">
                      <img
                        src="/yash-cutout.webp?v=2"
                        alt=""
                        draggable={false}
                        style={{
                          transform: `scale(${timelineState.profileScale})`,
                          maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 89%, rgba(0,0,0,0) 100%)",
                          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 89%, rgba(0,0,0,0) 100%)",
                          filter: timelineState.profileBackdropStyled
                            ? "drop-shadow(0 10px 18px rgba(15,23,42,0.12))"
                            : "none",
                        }}
                        className="relative z-10 block h-auto w-full object-contain transition-transform duration-100"
                      />
                      {timelineState.profileAdjusting && (
                        <div className="pointer-events-none absolute inset-0 z-20 border-2 border-[#059669]">
                          <CornerHandles color="#059669" />
                        </div>
                      )}
                    </div>
                  ) : (
                    timelineState.profileDrawU > 0.7 && (
                      <div className="flex h-full w-full items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-white/30 font-mono text-[8px] uppercase text-slate-400">
                        Cutout Slot
                      </div>
                    )
                  )}
                </div>
              )}

              {/* Floating Dragged Portrait Cutout Thumbnail Before Drop */}
              {!compact && geo.profileImg && timelineState.profileDragU > 0 && !timelineState.profileImgPlaced && (
                <div
                  style={{
                    left: lerp(
                      Math.min(geo.rootW - 100, geo.profileImg.x + geo.profileImg.width + 20),
                      geo.profileImg.x + 8,
                      easeOutCubic(timelineState.profileDragU)
                    ),
                    top: lerp(
                      geo.profileImg.y + 18,
                      geo.profileImg.y + 4,
                      easeOutCubic(timelineState.profileDragU)
                    ),
                    width: lerp(80, geo.profileImg.width * 0.9, easeOutCubic(timelineState.profileDragU)),
                  }}
                  className="pointer-events-none absolute z-[65] overflow-hidden rounded border-2 border-[#059669] bg-white/90 p-1 shadow-2xl"
                >
                  <img src="/yash-cutout.webp?v=2" alt="" className="aspect-[1/1] w-full object-contain" />
                  <div className="bg-[#059669] px-1 py-0.5 font-mono text-[6.5px] font-bold text-white">
                    yash-cutout.webp
                  </div>
                </div>
              )}

              {/* 3. Desktop Sticky Note Frame + Top Pink Washi Tape */}
              {!compact && timelineState.stickyVisible && geo.stickyFrame && (
                <div
                  style={{
                    left: geo.stickyFrame.x,
                    top: geo.stickyFrame.y,
                    width: geo.stickyFrame.width * timelineState.stickyDrawU,
                    height: geo.stickyFrame.height,
                    backgroundColor: timelineState.stickyFillApplied ? "#fde68a" : "transparent",
                    borderColor: timelineState.stickyStrokeApplied ? "#0f172a" : "#94a3b8",
                    borderStyle: timelineState.stickyStrokeApplied ? "solid" : "dashed",
                    boxShadow: timelineState.stickyTiltApplied ? "4px 4px 0 #0f172a" : "none",
                    transform: `rotate(${timelineState.stickyTiltApplied ? -3 : 0}deg)`,
                  }}
                  className="absolute z-20 flex items-center justify-center overflow-visible whitespace-nowrap border px-3 py-2 font-mono text-[9px] font-black uppercase tracking-[0.1em] text-slate-950 transition-all duration-150"
                >
                  {timelineState.stickyTapePlaced && (
                    <WashiTape
                      color="pink"
                      size="sm"
                      rotation={4}
                      className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2"
                    />
                  )}
                  {timelineState.stickyTyped}
                </div>
              )}

              {/* 4. Typography Construction Layers (10-Step Pipeline per Text Element) */}
              {timelineState.textStates.map((st) => {
                if (!st.visible) return null;
                const { box } = st;
                const isHeadlineTwo = box.key === "headline-two" && box.accentText;
                const basePartLen = isHeadlineTwo
                  ? Math.max(0, box.text.length - (box.accentText?.length || 0))
                  : st.typedString.length;
                const typedBase = isHeadlineTwo ? st.typedString.slice(0, basePartLen) : st.typedString;
                const typedAccent = isHeadlineTwo ? st.typedString.slice(basePartLen) : "";

                const isEyebrow = box.key === "eyebrow";
                const resolvedColor = isEyebrow
                  ? timelineState.eyebrowColorApplied
                    ? box.style.color
                    : "#64748B"
                  : st.useFinalWeight
                  ? box.style.color
                  : "#475569";

                const totalChars = st.typedString.length;
                const selectedCharsCount = st.isSelected ? Math.ceil(totalChars * st.selectionRatio) : 0;
                const boxDisplayWidth = st.u < 0.16 ? st.draftWidth : box.width * st.boxWidthScale;

                return (
                  <div
                    key={box.key}
                    style={{
                      left: box.x,
                      top: box.y,
                      width: boxDisplayWidth,
                      minHeight: st.u < 0.16 ? Math.min(28, box.height * 0.7) : box.height,
                      fontFamily: st.useFinalFont ? box.style.fontFamily : '"JetBrains Mono", monospace',
                      fontSize: `${st.currentFontSize}px`,
                      fontWeight: st.useFinalWeight ? box.style.fontWeight : "400",
                      lineHeight: st.useFinalLineHeight ? box.style.lineHeight : "1.35",
                      letterSpacing: st.useFinalSpacing ? box.style.letterSpacing : "0em",
                      textTransform: st.useFinalFont ? box.style.textTransform : "none",
                      textAlign: box.style.textAlign,
                      paddingBottom: box.style.paddingBottom,
                      color: resolvedColor,
                    }}
                    className="absolute overflow-visible"
                  >
                    {/* Step 2 & 9: Text Bounding Box & Resize Handles */}
                    {st.showBoxOutline && (
                      <span
                        style={{ opacity: timelineState.toolOverlayOpacity }}
                        className="pointer-events-none absolute -inset-1 border border-blue-500/85"
                      >
                        <CornerHandles color="#2563EB" />
                        {st.resizingBox && (
                          <span className="absolute -bottom-5 right-0 rounded bg-[#2563EB] px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">
                            W: {Math.round(boxDisplayWidth)}px
                          </span>
                        )}
                      </span>
                    )}

                    {/* Steps 6–8: Interactive Typography Property Bar */}
                    {st.showInspector && (
                      <div
                        style={{
                          left: st.inspectorPos.x - box.x,
                          top: st.inspectorPos.y - box.y,
                          opacity: timelineState.toolOverlayOpacity,
                        }}
                        className="pointer-events-none absolute z-30 flex h-[30px] w-[248px] items-center justify-between gap-1 rounded-md border border-blue-200 bg-white/95 px-1.5 font-mono text-[8px] font-bold text-slate-700 shadow-lg backdrop-blur"
                      >
                        <span
                          className={`flex h-[20px] w-[88px] items-center justify-center rounded px-1 ${
                            st.activeControl === "font"
                              ? "bg-[#2563EB] text-white"
                              : st.useFinalFont
                              ? "bg-blue-50 text-blue-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {st.useFinalFont ? "Jakarta Sans" : "Mono Draft"}
                        </span>
                        <span
                          className={`flex h-[20px] w-[62px] items-center justify-center rounded px-1 ${
                            st.activeControl === "size"
                              ? "bg-[#2563EB] text-white"
                              : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {Math.round(st.currentFontSize)}px
                        </span>
                        <span
                          className={`flex h-[20px] w-[76px] items-center justify-center rounded px-1 ${
                            st.activeControl === "weight"
                              ? "bg-[#2563EB] text-white"
                              : st.useFinalWeight
                              ? "bg-blue-50 text-blue-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          Wt {st.useFinalWeight ? box.style.fontWeight : "400"}
                        </span>
                      </div>
                    )}

                    {/* Typed Characters + Progressive Blue Selection Highlight */}
                    <span className="relative">
                      {st.isSelected && selectedCharsCount > 0 ? (
                        <>
                          <span className="bg-[#2563EB]/20 box-decoration-clone">
                            {typedBase.slice(0, selectedCharsCount)}
                          </span>
                          <span>{typedBase.slice(selectedCharsCount)}</span>
                          {isHeadlineTwo && typedAccent && (
                            <span
                              style={{
                                color: timelineState.accentColorApplied ? "#2563EB" : undefined,
                              }}
                              className={
                                selectedCharsCount > basePartLen
                                  ? "bg-[#2563EB]/20 box-decoration-clone"
                                  : undefined
                              }
                            >
                              {typedAccent}
                            </span>
                          )}
                        </>
                      ) : (
                        <>
                          <span>{typedBase}</span>
                          {isHeadlineTwo && typedAccent && (
                            <span
                              style={{
                                color: timelineState.accentColorApplied ? "#2563EB" : undefined,
                              }}
                            >
                              {typedAccent}
                            </span>
                          )}
                        </>
                      )}

                      {/* Step 3: Blinking Insertion Caret */}
                      {st.isTyping && (
                        <span className="ml-0.5 inline-block h-[0.92em] w-[2px] animate-pulse bg-[#2563EB] align-[-0.08em]" />
                      )}
                    </span>
                  </div>
                );
              })}

              {/* 5. Component-Built CTA Buttons (8-Step Assembly) */}
              {[
                { st: timelineState.btn1State, primary: true, icon: <ArrowDown size={14} /> },
                { st: timelineState.btn2State, primary: false, icon: null },
              ].map(({ st, primary, icon }, btnIdx) => {
                if (!st || !st.visible) return null;
                const fillBg = st.fillApplied ? (primary ? "#0f172a" : "#ffffff") : "transparent";
                const borderColor = st.fillApplied ? "#0f172a" : "#059669";
                const textColor = primary
                  ? st.fillApplied
                    ? "#ffffff"
                    : "#475569"
                  : "#0f172a";

                return (
                  <div key={btnIdx} className="overflow-visible">
                    <div
                      style={{
                        left: st.rect.x,
                        top: st.rect.y,
                        width: st.w,
                        height: st.h,
                        backgroundColor: fillBg,
                        borderColor,
                        borderRadius: `${st.radiusPx}px`,
                        boxShadow: st.grouped
                          ? primary
                            ? "3px 3px 0 #94a3b8"
                            : "3px 3px 0 #cbd5e1"
                          : "none",
                        fontFamily: st.typographyApplied
                          ? '"Plus Jakarta Sans", -apple-system, sans-serif'
                          : '"JetBrains Mono", monospace',
                        fontWeight: st.typographyApplied ? 800 : 500,
                        color: textColor,
                      }}
                      className="absolute flex items-center justify-center gap-2 overflow-hidden border-[1.5px] px-4 text-[12px]"
                    >
                      {st.showPaddingGuides && (
                        <>
                          <span className="pointer-events-none absolute bottom-0 left-0 top-0 flex w-4 items-center justify-center bg-emerald-500/20 font-mono text-[6.5px] font-bold text-emerald-700">
                            16
                          </span>
                          <span className="pointer-events-none absolute bottom-0 right-0 top-0 flex w-4 items-center justify-center bg-emerald-500/20 font-mono text-[6.5px] font-bold text-emerald-700">
                            16
                          </span>
                        </>
                      )}

                      <span>
                        {st.typed}
                        {st.isTyping && (
                          <span className="ml-0.5 inline-block h-[1em] w-[1.5px] animate-pulse bg-[#059669] align-[-0.1em]" />
                        )}
                      </span>
                      {st.iconVisible && icon}

                      {!st.grouped && (
                        <span className="pointer-events-none absolute inset-0 border border-[#059669]" />
                      )}
                    </div>

                    {st.showInspector && (
                      <div
                        style={{
                          left: st.rect.x,
                          top: st.rect.y + st.rect.height + 10,
                          opacity: timelineState.toolOverlayOpacity,
                        }}
                        className="pointer-events-none absolute z-[66] flex h-[28px] w-[178px] items-center justify-between gap-1 rounded border border-emerald-200 bg-white/95 px-1.5 font-mono text-[7.5px] font-bold text-slate-700 shadow-lg backdrop-blur"
                      >
                        <span
                          className={`flex h-[18px] w-[52px] items-center justify-center rounded ${
                            st.activeControl === "fill"
                              ? "bg-[#059669] text-white"
                              : st.fillApplied
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100"
                          }`}
                        >
                          Fill
                        </span>
                        <span
                          className={`flex h-[18px] w-[52px] items-center justify-center rounded ${
                            st.activeControl === "radius"
                              ? "bg-[#059669] text-white"
                              : st.radiusApplied
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100"
                          }`}
                        >
                          R:{st.radiusPx}px
                        </span>
                        <span
                          className={`flex h-[18px] w-[54px] items-center justify-center rounded ${
                            st.activeControl === "icon" || st.activeControl === "group"
                              ? "bg-[#059669] text-white"
                              : st.iconVisible
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100"
                          }`}
                        >
                          {primary ? (st.iconVisible ? "+Icon ✓" : "+Icon") : st.grouped ? "Group ✓" : "Group"}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* 6. Contextual Floating Property Panel (Styling Agent) */}
          {timelineState.activeInspector && (
            <div
              style={{
                left: timelineState.activeInspector.x,
                top: timelineState.activeInspector.y,
                opacity: timelineState.toolOverlayOpacity,
              }}
              className="absolute z-[68] w-[176px] rounded-lg border border-slate-200 bg-white/95 p-2.5 text-left shadow-xl backdrop-blur"
            >
              <div className="mb-1.5 flex items-center justify-between font-mono text-[8px] font-bold uppercase tracking-wider text-slate-600">
                <span>{timelineState.activeInspector.title}</span>
                <span className="text-[#EA580C]">Tokens</span>
              </div>
              <div className="flex items-center gap-1.5">
                {timelineState.activeInspector.swatches.map((hex, idx) => (
                  <span
                    key={`${hex}-${idx}`}
                    style={{
                      backgroundColor: hex === "transparent" ? "#fff" : hex,
                      boxShadow:
                        idx === timelineState.activeInspector?.activeIdx
                          ? "0 0 0 2px #EA580C"
                          : undefined,
                    }}
                    className="h-5 w-5 rounded border border-slate-300"
                  />
                ))}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[7.5px] font-semibold">
                <span
                  className={`rounded border px-1.5 py-0.5 text-center ${
                    timelineState.activeInspector.chip1Active
                      ? "border-orange-300 bg-orange-50 text-orange-700"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  {timelineState.activeInspector.chip1}
                </span>
                <span
                  className={`rounded border px-1.5 py-0.5 text-center ${
                    timelineState.activeInspector.chip2Active
                      ? "border-orange-300 bg-orange-50 text-orange-700"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  {timelineState.activeInspector.chip2}
                </span>
              </div>
            </div>
          )}

          {/* 7. Four Synchronized Color-Coded Agent Cursors */}
          <div style={{ opacity: timelineState.toolOverlayOpacity }}>
            {timelineState.agents.map((agent) => (
              <AgentCursor key={agent.name} agent={agent} compact={compact} />
            ))}
          </div>

          {/* Live Stage Status + Discreet Skip Control (Clear of desktop cards) */}
          <div
            style={{ opacity: timelineState.toolOverlayOpacity }}
            className="absolute bottom-3 left-3 z-[76] flex items-center gap-2 rounded-[4px] border border-slate-200 bg-white/95 px-2.5 py-1.5 font-mono text-[9px] font-bold text-slate-700 shadow-sm backdrop-blur"
          >
            <MousePointer2 size={12} className="text-[#2563EB]" />
            <span>{timelineState.stage}</span>
          </div>

          <button
            type="button"
            onClick={finish}
            style={{ opacity: timelineState.toolOverlayOpacity }}
            className="pointer-events-auto absolute bottom-3 right-3 z-[76] flex h-8 items-center gap-1.5 rounded-[4px] border border-slate-300 bg-white/95 px-3 font-mono text-[9px] font-bold uppercase tracking-[0.09em] text-slate-700 shadow-sm backdrop-blur transition-colors hover:border-slate-950 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 min-[900px]:left-[275px] min-[900px]:right-auto"
          >
            <SkipForward size={12} />
            <span>Skip</span>
          </button>
        </div>
      )}

      {/* Minimal Replay Construction Control after completion — clear of Portrait cutout */}
      {!playing && hasCompletedOnce && !reducedMotion && (
        <button
          type="button"
          onClick={startPlayback}
          aria-label="Replay hero construction animation"
          className="pointer-events-auto absolute bottom-2 right-3 z-30 flex h-8 items-center gap-1.5 rounded-[4px] border border-slate-300/80 bg-white/85 px-2.5 font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-slate-600 opacity-75 shadow-sm backdrop-blur transition-all hover:border-slate-950 hover:text-slate-950 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 min-[900px]:left-[6%] min-[900px]:right-auto"
        >
          <RotateCcw size={11} />
          <span>Replay construction</span>
        </button>
      )}
    </div>
  );
};
