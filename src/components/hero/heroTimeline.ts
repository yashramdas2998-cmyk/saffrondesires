import React from "react";

export type Rect = { x: number; y: number; width: number; height: number };

export type TextBoxMeta = Rect & {
  key: string;
  text: string;
  accentText?: string;
  style: {
    fontFamily: string;
    fontSizePx: number;
    fontWeight: string;
    lineHeight: string;
    letterSpacing: string;
    textTransform: React.CSSProperties["textTransform"];
    textAlign: React.CSSProperties["textAlign"];
    display: string;
    paddingBottom: string;
    color: string;
  };
};

export type ShowcaseCardMeta = {
  src: string;
  headerLeft: string;
  headerRight: string;
  title: string;
  subtitle: string;
};

export type Geometry = {
  rootW: number;
  rootH: number;
  heroFrame: Rect;
  contentFrame: Rect;
  ctaGroup: Rect | null;
  showcaseFrame: Rect | null;
  showcaseImg: Rect | null;
  showcaseMeta: ShowcaseCardMeta;
  profileFrame: Rect | null;
  profileImg: Rect | null;
  stickyFrame: Rect | null;
  buttonPrimary: Rect | null;
  buttonSecondary: Rect | null;
  texts: TextBoxMeta[];
};

export type AgentName = "Layout Agent" | "Typography Agent" | "Styling Agent" | "Component Agent";

export type AgentState = {
  name: AgentName;
  color: string;
  x: number;
  y: number;
  visible: boolean;
  pressing: boolean;
  pulsing: boolean;
  task: string;
};

export type CursorWaypoint = {
  t: number;
  x: number;
  y: number;
  task: string;
  mode?: "curve" | "drag" | "hold";
  arc?: number;
  pressing?: boolean;
  clicks?: number[];
};

export const AGENT_META: Record<AgentName, { color: string }> = {
  "Layout Agent": { color: "#7C3AED" },
  "Typography Agent": { color: "#2563EB" },
  "Styling Agent": { color: "#EA580C" },
  "Component Agent": { color: "#059669" },
};

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const seg = (t: number, start: number, end: number) =>
  clamp01((t - start) / Math.max(0.0001, end - start));
export const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

export function curvedPoint(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  u: number,
  arc = 30
): { x: number; y: number } {
  const e = easeInOutCubic(clamp01(u));
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = (x0 + x1) * 0.5 + nx * arc;
  const cy = (y0 + y1) * 0.5 + ny * arc;
  const oneMinus = 1 - e;
  return {
    x: oneMinus * oneMinus * x0 + 2 * oneMinus * e * cx + e * e * x1,
    y: oneMinus * oneMinus * y0 + 2 * oneMinus * e * cy + e * e * y1,
  };
}

function sampleWaypoints(
  name: AgentName,
  waypoints: CursorWaypoint[],
  t: number,
  enterAt: number,
  exitAt: number
): AgentState {
  const color = AGENT_META[name].color;
  if (waypoints.length === 0 || t < enterAt || t > exitAt) {
    return { name, color, x: 0, y: 0, visible: false, pressing: false, pulsing: false, task: "" };
  }

  let idx = 0;
  while (idx < waypoints.length - 1 && t > waypoints[idx + 1].t) {
    idx++;
  }

  const k0 = waypoints[idx];
  const k1 = waypoints[Math.min(idx + 1, waypoints.length - 1)];

  let x = k0.x;
  let y = k0.y;
  let u = 0;

  if (k1.t > k0.t) {
    u = clamp01((t - k0.t) / (k1.t - k0.t));
    const mode = k1.mode ?? "curve";
    if (mode === "hold") {
      x = k0.x;
      y = k0.y;
    } else if (mode === "drag") {
      const e = easeOutCubic(u);
      x = lerp(k0.x, k1.x, e);
      y = lerp(k0.y, k1.y, e);
    } else {
      const pt = curvedPoint(k0.x, k0.y, k1.x, k1.y, u, k1.arc ?? 24);
      x = pt.x;
      y = pt.y;
    }
  }

  let pulsing = false;
  let clickPress = false;
  for (const wp of waypoints) {
    if (!wp.clicks) continue;
    for (const ct of wp.clicks) {
      if (t >= ct - 0.03 && t <= ct + 0.05) clickPress = true;
      if (t >= ct - 0.01 && t <= ct + 0.14) pulsing = true;
    }
  }

  const pressing = Boolean((k1.pressing && u > 0.02 && u < 0.96) || clickPress);

  return {
    name,
    color,
    x,
    y,
    visible: true,
    pressing,
    pulsing,
    task: k1.t > k0.t ? k1.task : k0.task,
  };
}

export interface TextConstructionState {
  box: TextBoxMeta;
  visible: boolean;
  boxDragU: number;
  draftWidth: number;
  typedString: string;
  isTyping: boolean;
  isSelected: boolean;
  selectionRatio: number;
  showBoxOutline: boolean;
  showInspector: boolean;
  inspectorPos: { x: number; y: number };
  activeControl: "font" | "size" | "weight" | null;
  currentFontSize: number;
  useFinalFont: boolean;
  useFinalWeight: boolean;
  useFinalLineHeight: boolean;
  useFinalSpacing: boolean;
  boxWidthScale: number;
  resizingBox: boolean;
  u: number;
}

export interface ButtonConstructionState {
  rect: Rect;
  visible: boolean;
  w: number;
  h: number;
  fillApplied: boolean;
  radiusApplied: boolean;
  radiusPx: number;
  typed: string;
  isTyping: boolean;
  typographyApplied: boolean;
  iconVisible: boolean;
  showPaddingGuides: boolean;
  grouped: boolean;
  showInspector: boolean;
  activeControl: "fill" | "radius" | "icon" | "group" | null;
  u: number;
}

export interface StyleInspectorState {
  title: string;
  x: number;
  y: number;
  swatches: string[];
  activeIdx: number;
  chip1: string;
  chip1Active: boolean;
  chip2: string;
  chip2Active: boolean;
}

export interface HeroTimelineSnapshot {
  toolOverlayOpacity: number;
  revealRealHero: boolean;

  heroVisible: boolean;
  heroW: number;
  heroH: number;
  contentVisible: boolean;
  contentW: number;
  contentH: number;
  ctaSlotVisible: boolean;
  ctaSlotW: number;
  ctaSlotH: number;
  showcaseVisible: boolean;
  showcaseDrawU: number;
  showcaseStackU: number;
  profileVisible: boolean;
  profileDrawU: number;
  stickyVisible: boolean;
  stickyDrawU: number;

  showCenterGuide: boolean;
  showTopSnapGuide: boolean;
  showButtonSpacing: boolean;
  showGridAlignmentRefine: boolean;

  textStates: TextConstructionState[];
  showcaseHeaderTyped1: string;
  showcaseHeaderTyped2: string;
  showcaseTitleTyped: string;
  showcaseSubTyped: string;
  stickyTyped: string;

  stickyFillApplied: boolean;
  stickyStrokeApplied: boolean;
  stickyTiltApplied: boolean;
  stickyTapePlaced: boolean;
  eyebrowColorApplied: boolean;
  accentColorApplied: boolean;
  showcaseFillApplied: boolean;
  showcaseStrokeApplied: boolean;
  showcaseShadowApplied: boolean;
  showcaseControlsVisible: boolean;
  showcaseTapePlaced: boolean;
  profileBackdropStyled: boolean;
  profileDoodleDrawU: number;

  activeInspector: StyleInspectorState | null;

  btn1State: ButtonConstructionState | null;
  btn2State: ButtonConstructionState | null;
  showcaseDragU: number;
  showcaseImgPlaced: boolean;
  showcaseCropScale: number;
  showcaseCropAdjusting: boolean;
  profileDragU: number;
  profileImgPlaced: boolean;
  profileScale: number;
  profileAdjusting: boolean;

  stage: string;
  agents: AgentState[];
}

export function evaluateHeroTimeline(
  geo: Geometry,
  t: number,
  compact: boolean
): HeroTimelineSnapshot {
  const d = compact ? 5.3 / 8.0 : 1.0;

  const fadeStart = compact ? 4.72 : 7.22;
  const fadeEnd = compact ? 5.26 : 7.94;
  const revealRealHero = t >= (compact ? 4.82 : 7.36);
  const toolOverlayOpacity = 1 - easeInOutCubic(seg(t, fadeStart, fadeEnd));

  // ─── 1. LAYOUT AGENT (Proximity-ordered Frames & Containers) ───
  const heroStart = compact ? 0.16 : 0.22;
  const heroEnd = compact ? 0.85 : 1.06;
  const heroDrawU = easeOutCubic(seg(t, heroStart, heroEnd));
  const heroVisible = t >= heroStart - 0.02;
  const heroW = Math.max(8, geo.heroFrame.width * heroDrawU);
  const heroH = Math.max(8, geo.heroFrame.height * heroDrawU);

  const contentStart = compact ? 1.00 : 1.22;
  const contentEnd = compact ? 1.32 : 1.50;
  const contentDrawU = easeOutCubic(seg(t, contentStart, contentEnd));
  const contentVisible = t >= contentStart - 0.02;
  const contentW = Math.max(8, geo.contentFrame.width * contentDrawU);
  const contentH = Math.max(8, geo.contentFrame.height * contentDrawU);

  // Left-side frames first (minimal cursor distance)
  const stickyStart = 1.64;
  const stickyEnd = 1.80;
  const stickyDrawU = !compact && geo.stickyFrame ? easeOutCubic(seg(t, stickyStart, stickyEnd)) : 0;
  const stickyVisible = !compact && Boolean(geo.stickyFrame) && t >= stickyStart - 0.02;

  const ctaStart = compact ? 1.48 : 1.92;
  const ctaEnd = compact ? 1.68 : 2.10;
  const ctaSlotU = geo.ctaGroup ? easeOutCubic(seg(t, ctaStart, ctaEnd)) : 0;
  const ctaSlotVisible = Boolean(geo.ctaGroup) && t >= ctaStart - 0.02 && t < (compact ? 4.80 : 7.05);
  const ctaSlotW = geo.ctaGroup ? Math.max(8, geo.ctaGroup.width * ctaSlotU) : 0;
  const ctaSlotH = geo.ctaGroup ? Math.max(8, geo.ctaGroup.height * ctaSlotU) : 0;

  // Right-side frames next (smooth curved crossing)
  const showcaseStart = 2.28;
  const showcaseEnd = 2.52;
  const showcaseDrawU = !compact && geo.showcaseFrame ? easeOutCubic(seg(t, showcaseStart, showcaseEnd)) : 0;
  const showcaseVisible = !compact && Boolean(geo.showcaseFrame) && t >= showcaseStart - 0.02;
  const showcaseStackU = !compact ? easeOutCubic(seg(t, 2.52, 2.86)) : 0;

  const profileStart = 2.66;
  const profileEnd = 2.88;
  const profileDrawU = !compact && geo.profileFrame ? easeOutCubic(seg(t, profileStart, profileEnd)) : 0;
  const profileVisible = !compact && Boolean(geo.profileFrame) && t >= profileStart - 0.02;

  const showCenterGuide =
    (t >= contentEnd - 0.06 && t <= contentEnd + 0.34) || (t >= (compact ? 4.55 : 6.84) && t <= fadeStart + 0.14);
  const showTopSnapGuide =
    !compact && ((t >= showcaseEnd - 0.06 && t <= showcaseEnd + 0.32) || (t >= 6.84 && t <= fadeStart + 0.14));
  const showGridAlignmentRefine = t >= (compact ? 4.60 : 6.84) && t <= fadeStart + 0.14;

  // ─── 2. TYPOGRAPHY AGENT (10-Step Pipeline per Main Text Element) ───
  const textWindows: [number, number][] = compact
    ? [
        [1.36, 1.98], // eyebrow
        [2.02, 2.66], // headline-one
        [2.70, 3.38], // headline-two
        [3.42, 4.04], // description
      ]
    : [
        [1.54, 2.28], // eyebrow
        [2.32, 3.18], // headline-one
        [3.22, 4.20], // headline-two
        [4.24, 5.26], // description
      ];

  const textStates: TextConstructionState[] = geo.texts.map((box, idx) => {
    const [s, e] = textWindows[idx] || [4.24, 5.26];
    const u = seg(t, s, e);
    const visible = t >= s + 0.02;
    const boxDragU = easeOutCubic(clamp01((u - 0.07) / 0.09));
    const draftWidth = box.width * lerp(0.18, 1.06, boxDragU);

    // Type char-by-char (u: 0.16 -> 0.48)
    const typingU = clamp01((u - 0.16) / 0.32);
    const chars = Array.from(box.text);
    const charCount = Math.ceil(chars.length * typingU);
    const typedString = chars.slice(0, charCount).join("");
    const isTyping = u >= 0.16 && u < 0.48;

    // Selection highlight sweep (u: 0.48 -> 0.58)
    const selSweep = clamp01((u - 0.48) / 0.10);
    const isSelected = u >= 0.49 && u < 0.87;
    const selectionRatio = u < 0.58 ? selSweep : u < 0.87 ? 1 : 0;

    // Contextual Typography Property Controls (u: 0.58 -> 0.86)
    const showInspector = u >= 0.57 && u < 0.88;
    const useFinalFont = u >= 0.64;
    const sizeU = easeOutCubic(clamp01((u - 0.66) / 0.10));
    const currentFontSize = lerp(13, box.style.fontSizePx, sizeU);
    const useFinalWeight = u >= 0.80;
    const useFinalLineHeight = u >= 0.82;
    const useFinalSpacing = u >= 0.83;

    // Step 9: adjust box width via handle drag (u: 0.86 -> 0.94)
    const resizingBox = u >= 0.86 && u < 0.93;
    const resizeU = easeOutCubic(clamp01((u - 0.86) / 0.07));
    const boxWidthScale = u < 0.86 ? 1.06 : lerp(1.06, 1.0, resizeU);
    const showBoxOutline = u >= 0.06 && u < 0.94;

    let activeControl: "font" | "size" | "weight" | null = null;
    if (u >= 0.58 && u < 0.66) activeControl = "font";
    else if (u >= 0.66 && u < 0.77) activeControl = "size";
    else if (u >= 0.77 && u < 0.86) activeControl = "weight";

    const inspX = Math.max(8, Math.min(geo.rootW - 252, box.x));
    const inspY = Math.max(8, box.y - 44);

    return {
      box,
      visible,
      boxDragU,
      draftWidth,
      typedString,
      isTyping,
      isSelected,
      selectionRatio,
      showBoxOutline,
      showInspector,
      inspectorPos: { x: inspX, y: inspY },
      activeControl,
      currentFontSize,
      useFinalFont,
      useFinalWeight,
      useFinalLineHeight,
      useFinalSpacing,
      boxWidthScale,
      resizingBox,
      u,
    };
  });

  // Secondary micro-copy typing inside deck & sticky note
  const { headerLeft, headerRight, title, subtitle } = geo.showcaseMeta;
  const stStr = "Complexity → clarity";

  const stickyTyped = !compact ? stStr.slice(0, Math.ceil(stStr.length * seg(t, 1.84, 2.20))) : "";
  const showcaseHeaderTyped1 = !compact
    ? headerLeft.slice(0, Math.ceil(headerLeft.length * seg(t, 2.54, 2.84)))
    : "";
  const showcaseHeaderTyped2 = !compact
    ? headerRight.slice(0, Math.ceil(headerRight.length * seg(t, 2.82, 3.04)))
    : "";
  const showcaseTitleTyped = !compact
    ? title.slice(0, Math.ceil(title.length * seg(t, 5.30, 5.66)))
    : "";
  const showcaseSubTyped = !compact
    ? subtitle.slice(0, Math.ceil(subtitle.length * seg(t, 5.64, 5.84)))
    : "";

  // ─── 3. STYLING AGENT (Contextual Swatches & Design Tokens) ───
  const stickyFillApplied = !compact && t >= 2.94;
  const stickyStrokeApplied = !compact && t >= 3.12;
  const stickyTiltApplied = !compact && t >= 3.28;

  const eyebrowColorApplied = t >= (compact ? 2.58 : 3.56);
  const accentColorApplied = t >= (compact ? 3.18 : 4.18);

  const showcaseFillApplied = !compact && t >= 4.60;
  const showcaseStrokeApplied = !compact && t >= 4.80;
  const showcaseShadowApplied = !compact && t >= 5.00;
  const showcaseControlsVisible = !compact && t >= 5.55;

  const profileBackdropStyled = !compact && t >= 5.48;

  let activeInspector: StyleInspectorState | null = null;
  if (!compact && t >= 2.72 && t < 3.40 && geo.stickyFrame) {
    activeInspector = {
      title: "Sticky / Tokens",
      x: Math.min(geo.rootW - 196, geo.stickyFrame.x + 8),
      y: geo.stickyFrame.y + geo.stickyFrame.height + 12,
      swatches: ["#FFFFFF", "#FDE68A", "#FACC15", "#0F172A"],
      activeIdx: stickyFillApplied ? 1 : 0,
      chip1: stickyStrokeApplied ? "Stroke 1px" : "Stroke 0",
      chip1Active: stickyStrokeApplied,
      chip2: stickyTiltApplied ? "Tilt -3°" : "Tilt 0°",
      chip2Active: stickyTiltApplied,
    };
  } else if (t >= (compact ? 2.38 : 3.40) && t < (compact ? 3.36 : 4.34)) {
    const eyebrow = geo.texts[0];
    const h2 = geo.texts[2];
    const isSecond = t >= (compact ? 2.78 : 3.74);
    const anchor = !isSecond && eyebrow ? eyebrow : h2;
    if (anchor) {
      activeInspector = {
        title: isSecond ? "Accent / Token" : "Eyebrow / Token",
        x: Math.max(10, Math.min(geo.rootW - 196, anchor.x + anchor.width * (isSecond ? 0.48 : 0.2))),
        y: Math.max(8, anchor.y - 84),
        swatches: ["#64748B", "#1D4ED8", "#2563EB", "#0F172A"],
        activeIdx: isSecond ? (accentColorApplied ? 2 : 0) : eyebrowColorApplied ? 1 : 0,
        chip1: isSecond && accentColorApplied ? "#2563EB" : eyebrowColorApplied ? "#1D4ED8" : "#64748B",
        chip1Active: isSecond ? accentColorApplied : eyebrowColorApplied,
        chip2: isSecond ? "Weight 900" : "Weight 600",
        chip2Active: true,
      };
    }
  } else if (!compact && t >= 4.38 && t < 5.16 && geo.showcaseFrame) {
    activeInspector = {
      title: "Deck / Surface",
      x: Math.max(12, geo.showcaseFrame.x - 196),
      y: Math.max(14, geo.showcaseFrame.y + 12),
      swatches: ["transparent", "#F8FAFC", "#DBEAFE", "#0F172A"],
      activeIdx: showcaseFillApplied ? 1 : 0,
      chip1: showcaseStrokeApplied ? "Border 1px" : "Dashed",
      chip1Active: showcaseStrokeApplied,
      chip2: showcaseShadowApplied ? "8·10 · 1.3°" : "Flat",
      chip2Active: showcaseShadowApplied,
    };
  } else if (!compact && t >= 5.20 && t < 5.82 && geo.profileFrame) {
    activeInspector = {
      title: "Cutout / Ink",
      x: Math.max(12, geo.profileFrame.x - 198),
      y: Math.min(geo.rootH - 96, geo.profileFrame.y + 16),
      swatches: ["#CBD5E1", "#0F172A", "#2563EB", "#F9A8D4"],
      activeIdx: profileBackdropStyled ? 1 : 0,
      chip1: profileBackdropStyled ? "Drop Shadow" : "Wireframe",
      chip1Active: profileBackdropStyled,
      chip2: profileBackdropStyled ? "Ink #0F172A" : "Draft",
      chip2Active: profileBackdropStyled,
    };
  }

  // ─── 4. COMPONENT AGENT (Buttons + Asset Drag/Crop + Washi Tape + Doodle Ink) ───
  const b1Start = compact ? 3.42 : 3.84;
  const b1End = compact ? 4.08 : 4.76;
  const b2Start = compact ? 4.10 : 4.78;
  const b2End = compact ? 4.68 : 5.62;

  const buildButton = (
    rect: Rect | null,
    label: string,
    hasIcon: boolean,
    start: number,
    end: number
  ): ButtonConstructionState | null => {
    if (!rect) return null;
    const u = seg(t, start, end);
    const visible = t >= start + 0.01;
    const dragU = easeOutCubic(clamp01(u / 0.24));
    const fillApplied = u >= 0.34;
    const radiusApplied = u >= 0.45;
    const radiusPx = Math.round(lerp(8, 2, clamp01((u - 0.38) / 0.09)));
    const typeU = clamp01((u - 0.48) / 0.22);
    const typed = label.slice(0, Math.ceil(label.length * typeU));
    const isTyping = u >= 0.48 && u < 0.70;
    const typographyApplied = u >= 0.72;
    const iconVisible = hasIcon && u >= 0.79;
    const showPaddingGuides = u >= 0.84 && u < 0.94;
    const grouped = u >= 0.92;
    const showInspector = u >= 0.24 && u < 0.94;

    let activeControl: "fill" | "radius" | "icon" | "group" | null = null;
    if (u >= 0.24 && u < 0.37) activeControl = "fill";
    else if (u >= 0.37 && u < 0.48) activeControl = "radius";
    else if (u >= 0.72 && u < 0.84) activeControl = hasIcon ? "icon" : "group";
    else if (u >= 0.84 && u < 0.94) activeControl = "group";

    return {
      rect,
      visible,
      w: Math.max(10, rect.width * dragU),
      h: Math.max(10, rect.height * dragU),
      fillApplied,
      radiusApplied,
      radiusPx,
      typed,
      isTyping,
      typographyApplied,
      iconVisible,
      showPaddingGuides,
      grouped,
      showInspector,
      activeControl,
      u,
    };
  };

  const btn1State = buildButton(geo.buttonPrimary, "View my work", true, b1Start, b1End);
  const btn2State = buildButton(geo.buttonSecondary, "Let's talk", false, b2Start, b2End);

  const showButtonSpacing =
    Boolean(geo.buttonPrimary && geo.buttonSecondary) &&
    ((t >= b2End - 0.08 && t <= b2End + 0.36) || (t >= (compact ? 4.58 : 6.84) && t <= fadeStart + 0.14));

  // Decorative & Asset construction timing (Desktop)
  const stickyTapePlaced = !compact && t >= 6.84;

  const showcaseDragU = !compact ? seg(t, 5.72, 6.02) : 0;
  const showcaseImgPlaced = !compact && t >= 6.01;
  const showcaseCropAdjusting = !compact && t >= 6.01 && t < 6.22;
  const showcaseCropScale = !compact ? lerp(1.18, 1.0, easeOutCubic(seg(t, 6.02, 6.20))) : 1;
  const showcaseTapePlaced = !compact && t >= 6.26;

  const profileDragU = !compact ? seg(t, 6.32, 6.56) : 0;
  const profileImgPlaced = !compact && t >= 6.55;
  const profileAdjusting = !compact && t >= 6.55 && t < 6.72;
  const profileScale = !compact ? lerp(1.12, 1.0, easeOutCubic(seg(t, 6.56, 6.70))) : 1;
  const profileDoodleDrawU = !compact ? easeOutCubic(seg(t, 6.72, 7.00)) : 0;

  // ─── 5. FOUR CONTINUOUS BEZIER CURSORS (LOW-VELOCITY, ZERO TELEPORTING) ───
  const layoutWaypoints: CursorWaypoint[] = [
    { t: compact ? 0.02 : 0.02, x: -34, y: geo.heroFrame.y + 36, task: "Layout Agent ready" },
    { t: heroStart - 0.02, x: geo.heroFrame.x, y: geo.heroFrame.y, task: "Draw Hero / Frame", arc: -28, clicks: [heroStart - 0.01] },
    { t: heroStart, x: geo.heroFrame.x, y: geo.heroFrame.y, mode: "hold", task: "Press & drag Hero" },
    {
      t: heroEnd,
      x: geo.heroFrame.x + geo.heroFrame.width,
      y: geo.heroFrame.y + geo.heroFrame.height,
      mode: "drag",
      pressing: true,
      task: `Hero / Frame · ${Math.round(heroW)}×${Math.round(heroH)}`,
    },
    { t: contentStart, x: geo.contentFrame.x, y: geo.contentFrame.y, task: "Content / Frame", arc: 40, clicks: [contentStart] },
    {
      t: contentEnd,
      x: geo.contentFrame.x + geo.contentFrame.width,
      y: geo.contentFrame.y + geo.contentFrame.height,
      mode: "drag",
      pressing: true,
      task: `Content · ${Math.round(contentW)}×${Math.round(contentH)}`,
    },
    ...(!compact && geo.stickyFrame
      ? [
          { t: stickyStart, x: geo.stickyFrame.x, y: geo.stickyFrame.y, task: "Sticky / Note", arc: -34, clicks: [stickyStart] } as CursorWaypoint,
          {
            t: stickyEnd,
            x: geo.stickyFrame.x + geo.stickyFrame.width,
            y: geo.stickyFrame.y + geo.stickyFrame.height,
            mode: "drag" as const,
            pressing: true,
            task: "Sticky / Note",
          },
        ]
      : []),
    ...(geo.ctaGroup
      ? [
          { t: ctaStart, x: geo.ctaGroup.x, y: geo.ctaGroup.y, task: "Actions / Auto-Layout", arc: 22, clicks: [ctaStart] } as CursorWaypoint,
          {
            t: ctaEnd,
            x: geo.ctaGroup.x + geo.ctaGroup.width,
            y: geo.ctaGroup.y + geo.ctaGroup.height,
            mode: "drag" as const,
            pressing: true,
            task: "CTA Row Frame",
          },
        ]
      : []),
    ...(!compact && geo.showcaseFrame
      ? [
          { t: showcaseStart, x: geo.showcaseFrame.x, y: geo.showcaseFrame.y, task: "Deck / Frame", arc: -36, clicks: [showcaseStart] } as CursorWaypoint,
          {
            t: showcaseEnd,
            x: geo.showcaseFrame.x + geo.showcaseFrame.width,
            y: geo.showcaseFrame.y + geo.showcaseFrame.height,
            mode: "drag" as const,
            pressing: true,
            task: "Project Deck · 5 cards",
          },
        ]
      : []),
    ...(!compact && geo.profileFrame
      ? [
          { t: profileStart, x: geo.profileFrame.x, y: geo.profileFrame.y, task: "Portrait / Frame", arc: 22, clicks: [profileStart] } as CursorWaypoint,
          {
            t: profileEnd,
            x: geo.profileFrame.x + geo.profileFrame.width,
            y: geo.profileFrame.y + geo.profileFrame.height,
            mode: "drag" as const,
            pressing: true,
            task: "Portrait Cutout",
          },
        ]
      : []),
    {
      t: compact ? 2.40 : 3.25,
      x: geo.heroFrame.x + geo.heroFrame.width * 0.54,
      y: geo.heroFrame.y + 14,
      task: "Auto-layout grid active",
      arc: -28,
    },
    {
      t: compact ? 4.48 : 6.66,
      x: geo.heroFrame.x + geo.heroFrame.width * 0.54,
      y: geo.heroFrame.y + 14,
      mode: "hold",
      task: "Syncing alignment",
    },
    {
      t: compact ? 4.68 : 6.88,
      x: geo.contentFrame.x,
      y: geo.contentFrame.y + 24,
      task: "Verify grid alignment",
      arc: -28,
      clicks: [compact ? 4.69 : 6.89],
    },
    {
      t: compact ? 4.86 : 7.14,
      x: geo.contentFrame.x,
      y: geo.contentFrame.y + geo.contentFrame.height - 16,
      mode: "drag",
      task: "Snap vertical rail",
    },
    {
      t: compact ? 4.98 : 7.30,
      x: geo.heroFrame.x + 28,
      y: geo.heroFrame.y + 22,
      task: "Deselect all",
      clicks: [compact ? 4.99 : 7.31],
    },
    {
      t: compact ? 5.20 : 7.66,
      x: geo.rootW + 56,
      y: -36,
      task: "Complete",
      arc: -26,
    },
  ];

  // Typography Agent waypoints (smooth multi-window flow without fast hops)
  const typeWaypoints: CursorWaypoint[] = [
    { t: compact ? 1.24 : 1.48, x: geo.contentFrame.x + 12, y: geo.contentFrame.y - 16, task: "Text Tool [T]" },
  ];

  textStates.forEach((st, idx) => {
    const [s, e] = textWindows[idx] || [4.24, 5.26];
    const span = e - s;
    const b = st.box;
    const insp = st.inspectorPos;

    // Gentle curve from previous text's right handle into this text layer
    typeWaypoints.push({
      t: s + span * 0.08,
      x: b.x,
      y: b.y + 6,
      task: `Create ${b.key} box`,
      arc: -18,
      clicks: [s + span * 0.08],
    });
    typeWaypoints.push({
      t: s + span * 0.16,
      x: b.x + b.width * 1.04,
      y: b.y + Math.min(28, b.height * 0.65),
      mode: "drag",
      pressing: true,
      task: `Text box · ${b.key}`,
    });
    typeWaypoints.push({
      t: s + span * 0.48,
      x: Math.min(b.x + b.width * 0.92, b.x + Math.max(40, b.width * 0.85)),
      y: b.y + Math.min(b.height * 0.72, 46),
      task: `Typing ${b.key}`,
      arc: 10,
    });
    typeWaypoints.push({
      t: s + span * 0.58,
      x: b.x + 10,
      y: b.y + Math.min(b.height * 0.55, 26),
      mode: "drag",
      pressing: true,
      task: `Select ${b.key}`,
    });
    typeWaypoints.push({
      t: s + span * 0.64,
      x: insp.x + 48,
      y: insp.y + 15,
      task: "Font: Plus Jakarta Sans",
      arc: -14,
      clicks: [s + span * 0.64],
    });
    typeWaypoints.push({
      t: s + span * 0.76,
      x: insp.x + 126,
      y: insp.y + 15,
      mode: "drag",
      pressing: true,
      task: `Size ➔ ${Math.round(b.style.fontSizePx)}px`,
    });
    typeWaypoints.push({
      t: s + span * 0.82,
      x: insp.x + 206,
      y: insp.y + 15,
      task: `Weight ${b.style.fontWeight} · Tracking`,
      arc: -8,
      clicks: [s + span * 0.82],
    });
    typeWaypoints.push({
      t: s + span * 0.88,
      x: b.x + b.width * 1.06,
      y: b.y + b.height * 0.5,
      task: "Resize text bounds",
      arc: 16,
      clicks: [s + span * 0.88],
    });
    typeWaypoints.push({
      t: s + span * 0.935,
      x: b.x + b.width,
      y: b.y + b.height * 0.5,
      mode: "drag",
      pressing: true,
      task: "Snap text width",
    });
    typeWaypoints.push({
      t: s + span * 0.975,
      x: Math.min(geo.rootW - 12, b.x + b.width + 16),
      y: b.y + b.height * 0.5,
      task: "Deselect layer",
      arc: 6,
      clicks: [s + span * 0.96],
    });
  });

  if (!compact && geo.showcaseFrame) {
    const sf = geo.showcaseFrame;
    typeWaypoints.push(
      { t: 5.42, x: sf.x + 18, y: sf.y + sf.height - 32, task: "Deck title label", arc: -36, clicks: [5.42] },
      { t: 5.84, x: sf.x + sf.width * 0.65, y: sf.y + sf.height - 20, task: "Format metadata", arc: 10 },
      { t: 6.26, x: geo.rootW + 52, y: geo.rootH * 0.22, task: "Typography complete", arc: -24 }
    );
  } else {
    typeWaypoints.push({
      t: compact ? 4.30 : 5.65,
      x: geo.rootW + 52,
      y: geo.rootH * 0.20,
      task: "Typography complete",
      arc: -24,
    });
  }

  // Styling Agent waypoints
  const styleWaypoints: CursorWaypoint[] = [];
  if (!compact && geo.stickyFrame && geo.showcaseFrame && geo.profileFrame) {
    const sInspX = Math.min(geo.rootW - 196, geo.stickyFrame.x + 8);
    const sInspY = geo.stickyFrame.y + geo.stickyFrame.height + 12;
    const eyebrow = geo.texts[0];
    const h2 = geo.texts[2];
    const eInspX = eyebrow ? Math.max(10, Math.min(geo.rootW - 196, eyebrow.x + eyebrow.width * 0.2)) : geo.rootW * 0.2;
    const eInspY = eyebrow ? Math.max(8, eyebrow.y - 84) : geo.rootH * 0.2;
    const aInspX = h2 ? Math.max(10, Math.min(geo.rootW - 196, h2.x + h2.width * 0.48)) : geo.rootW * 0.4;
    const aInspY = h2 ? Math.max(8, h2.y - 84) : geo.rootH * 0.35;
    const shInspX = Math.max(12, geo.showcaseFrame.x - 196);
    const shInspY = Math.max(14, geo.showcaseFrame.y + 12);
    const prInspX = Math.max(12, geo.profileFrame.x - 198);
    const prInspY = Math.min(geo.rootH - 96, geo.profileFrame.y + 16);

    styleWaypoints.push(
      { t: 2.52, x: geo.rootW * 0.45, y: -26, task: "Styling Agent ready" },
      { t: 2.74, x: geo.stickyFrame.x + 28, y: geo.stickyFrame.y + 12, task: "Select Sticky", arc: -28, clicks: [2.74] },
      { t: 2.94, x: sInspX + 20 + 1 * 26, y: sInspY + 34, task: "Fill #FDE68A", arc: 14, clicks: [2.94] },
      { t: 3.12, x: sInspX + 48, y: sInspY + 62, task: "Stroke 1px", arc: 8, clicks: [3.12] },
      { t: 3.28, x: sInspX + 132, y: sInspY + 62, task: "Tilt -3° · Shadow", arc: 8, clicks: [3.28] },
      { t: 3.56, x: eInspX + 20 + 1 * 26, y: eInspY + 34, task: "Eyebrow #1D4ED8", arc: -24, clicks: [3.56] },
      { t: 4.18, x: aInspX + 20 + 2 * 26, y: aInspY + 34, task: "Accent #2563EB", arc: 22, clicks: [4.18] },
      { t: 4.42, x: geo.showcaseFrame.x + 24, y: geo.showcaseFrame.y + 20, task: "Select Deck", arc: -30, clicks: [4.42] },
      { t: 4.60, x: shInspX + 20 + 1 * 26, y: shInspY + 34, task: "Surface #F8FAFC", arc: 14, clicks: [4.60] },
      { t: 4.80, x: shInspX + 48, y: shInspY + 62, task: "Border #CBD5E1", arc: 8, clicks: [4.80] },
      { t: 5.00, x: shInspX + 132, y: shInspY + 62, task: "Shadow & Tilt 1.3°", arc: 8, clicks: [5.00] },
      { t: 5.24, x: geo.profileFrame.x + 24, y: geo.profileFrame.y + 24, task: "Select Cutout", arc: 24, clicks: [5.24] },
      { t: 5.48, x: prInspX + 20 + 1 * 26, y: prInspY + 34, task: "Ink & Drop Shadow", arc: 12, clicks: [5.48] },
      { t: 5.98, x: geo.rootW + 54, y: geo.rootH * 0.65, task: "Styling complete", arc: 22 }
    );
  } else {
    const eyebrow = geo.texts[0];
    const h2 = geo.texts[2];
    const eInspX = eyebrow ? Math.max(10, Math.min(geo.rootW - 196, eyebrow.x + eyebrow.width * 0.2)) : geo.rootW * 0.3;
    const eInspY = eyebrow ? Math.max(8, eyebrow.y - 84) : geo.rootH * 0.2;
    const aInspX = h2 ? Math.max(10, Math.min(geo.rootW - 196, h2.x + h2.width * 0.48)) : geo.rootW * 0.3;
    const aInspY = h2 ? Math.max(8, h2.y - 84) : geo.rootH * 0.4;
    styleWaypoints.push(
      { t: 2.34, x: geo.rootW + 20, y: geo.rootH * 0.25, task: "Styling Agent ready" },
      { t: 2.58, x: eInspX + 20 + 1 * 26, y: eInspY + 34, task: "Eyebrow #1D4ED8", arc: -20, clicks: [2.58] },
      { t: 3.18, x: aInspX + 20 + 2 * 26, y: aInspY + 34, task: "Accent #2563EB", arc: 20, clicks: [3.18] },
      { t: 3.65, x: geo.rootW + 46, y: geo.rootH * 0.4, task: "Styling complete", arc: 18 }
    );
  }

  // Component Agent waypoints (8-step CTAs + deck image/tape + cutout/doodle)
  const compWaypoints: CursorWaypoint[] = [];
  if (geo.buttonPrimary) {
    const b1 = geo.buttonPrimary;
    const b1Span = b1End - b1Start;
    compWaypoints.push(
      { t: b1Start - 0.22, x: b1.x - 36, y: geo.rootH + 24, task: "Component Agent" },
      { t: b1Start, x: b1.x, y: b1.y, task: "Draw Primary CTA", arc: -22, clicks: [b1Start] },
      {
        t: b1Start + b1Span * 0.24,
        x: b1.x + b1.width,
        y: b1.y + b1.height,
        mode: "drag",
        pressing: true,
        task: `Rect ${Math.round(b1.width)}×${Math.round(b1.height)}`,
      },
      { t: b1Start + b1Span * 0.34, x: b1.x + 30, y: b1.y + b1.height + 24, task: "Fill #0F172A", arc: 14, clicks: [b1Start + b1Span * 0.34] },
      { t: b1Start + b1Span * 0.45, x: b1.x + 88, y: b1.y + b1.height + 24, task: "Radius 2px", arc: 8, clicks: [b1Start + b1Span * 0.45] },
      { t: b1Start + b1Span * 0.70, x: b1.x + b1.width * 0.6, y: b1.y + b1.height * 0.5, task: "Type label", arc: -12 },
      { t: b1Start + b1Span * 0.79, x: b1.x + 146, y: b1.y + b1.height + 24, task: "Insert ArrowDown", arc: 12, clicks: [b1Start + b1Span * 0.79] },
      { t: b1Start + b1Span * 0.93, x: b1.x + b1.width - 10, y: b1.y + 10, task: "Padding & Group", arc: -10, clicks: [b1Start + b1Span * 0.92] }
    );
  }
  if (geo.buttonSecondary) {
    const b2 = geo.buttonSecondary;
    const b2Span = b2End - b2Start;
    compWaypoints.push(
      { t: b2Start + 0.06, x: b2.x, y: b2.y, task: "Draw Secondary CTA", arc: -20, clicks: [b2Start + 0.06] },
      {
        t: b2Start + b2Span * 0.24,
        x: b2.x + b2.width,
        y: b2.y + b2.height,
        mode: "drag",
        pressing: true,
        task: `Rect ${Math.round(b2.width)}×${Math.round(b2.height)}`,
      },
      { t: b2Start + b2Span * 0.34, x: b2.x + 30, y: b2.y + b2.height + 24, task: "Fill #FFFFFF", arc: 14, clicks: [b2Start + b2Span * 0.34] },
      { t: b2Start + b2Span * 0.45, x: b2.x + 88, y: b2.y + b2.height + 24, task: "Radius 2px", arc: 8, clicks: [b2Start + b2Span * 0.45] },
      { t: b2Start + b2Span * 0.70, x: b2.x + b2.width * 0.6, y: b2.y + b2.height * 0.5, task: "Type label", arc: -12 },
      { t: b2Start + b2Span * 0.86, x: b2.x + b2.width - 10, y: b2.y + 10, task: "Padding & Group", arc: -10, clicks: [b2Start + b2Span * 0.92] }
    );
  }
  if (!compact && geo.showcaseImg && geo.showcaseFrame && geo.profileImg && geo.profileFrame && geo.stickyFrame) {
    const sh = geo.showcaseImg;
    const sf = geo.showcaseFrame;
    const pr = geo.profileImg;
    const pf = geo.profileFrame;
    const shDragStartX = Math.min(geo.rootW - 44, sh.x + sh.width + 44);
    const shDragStartY = Math.max(20, sh.y - 22);
    const prDragStartX = Math.min(geo.rootW - 24, pr.x + pr.width + 40);
    const prDragStartY = pr.y + 18;

    compWaypoints.push(
      { t: 5.74, x: shDragStartX, y: shDragStartY, task: "Pick project cover", arc: -38, clicks: [5.74] },
      { t: 6.01, x: sh.x + sh.width * 0.5, y: sh.y + sh.height * 0.5, mode: "drag", pressing: true, task: "Drop asset into deck", clicks: [6.01] },
      { t: 6.06, x: sh.x + sh.width + 10, y: sh.y + sh.height + 10, task: "Crop bounds", arc: 10 },
      { t: 6.20, x: sh.x + sh.width - 2, y: sh.y + sh.height - 2, mode: "drag", pressing: true, task: "Crop & fit 1.0×" },
      { t: 6.26, x: sf.x + sf.width - 14, y: sf.y - 4, task: "Apply Washi tape", arc: -14, clicks: [6.26] },
      { t: 6.36, x: prDragStartX, y: prDragStartY, task: "Pick portrait cutout", arc: 24, clicks: [6.36] },
      { t: 6.55, x: pr.x + pr.width * 0.5, y: pr.y + pr.height * 0.5, mode: "drag", pressing: true, task: "Drop cutout", clicks: [6.55] },
      { t: 6.72, x: pf.x + pf.width + 16, y: pf.y + 12, task: "Sketch ink doodle", arc: -18, clicks: [6.72] },
      { t: 6.96, x: pf.x + pf.width + 64, y: pf.y + 44, mode: "drag", pressing: true, task: "Hi, this is me!" },
      { t: 7.22, x: geo.rootW + 54, y: geo.rootH * 0.56, task: "Components complete", arc: 22 }
    );
  } else {
    compWaypoints.push({
      t: compact ? 5.05 : 7.25,
      x: geo.rootW + 54,
      y: geo.rootH * 0.72,
      task: "Components complete",
      arc: 18,
    });
  }

  const layoutCursor = sampleWaypoints("Layout Agent", layoutWaypoints, t, 0.02, compact ? 5.20 : 7.66);
  const typeCursor = sampleWaypoints("Typography Agent", typeWaypoints, t, compact ? 1.24 : 1.48, compact ? 4.30 : 6.26);
  const styleCursor = sampleWaypoints("Styling Agent", styleWaypoints, t, compact ? 2.34 : 2.52, compact ? 3.65 : 5.98);
  const compCursor = sampleWaypoints("Component Agent", compWaypoints, t, b1Start - 0.22, compact ? 5.05 : 7.22);

  let stage = "Drawing Hero / Frame";
  if (t >= 1.15 * d && t < 2.45 * d) stage = "Drawing nested containers & guides";
  else if (t >= 2.45 * d && t < 4.35 * d) stage = "Creating text layers & applying tokens";
  else if (t >= 4.35 * d && t < 6.80 * d) stage = "Assembling deck, CTAs & cutout";
  else if (t >= 6.80 * d) stage = "Refining alignment & releasing layers";

  return {
    toolOverlayOpacity,
    revealRealHero,
    heroVisible,
    heroW,
    heroH,
    contentVisible,
    contentW,
    contentH,
    ctaSlotVisible,
    ctaSlotW,
    ctaSlotH,
    showcaseVisible,
    showcaseDrawU,
    showcaseStackU,
    profileVisible,
    profileDrawU,
    stickyVisible,
    stickyDrawU,
    showCenterGuide,
    showTopSnapGuide,
    showButtonSpacing,
    showGridAlignmentRefine,
    textStates,
    showcaseHeaderTyped1,
    showcaseHeaderTyped2,
    showcaseTitleTyped,
    showcaseSubTyped,
    stickyTyped,
    stickyFillApplied,
    stickyStrokeApplied,
    stickyTiltApplied,
    stickyTapePlaced,
    eyebrowColorApplied,
    accentColorApplied,
    showcaseFillApplied,
    showcaseStrokeApplied,
    showcaseShadowApplied,
    showcaseControlsVisible,
    showcaseTapePlaced,
    profileBackdropStyled,
    profileDoodleDrawU,
    activeInspector,
    btn1State,
    btn2State,
    showcaseDragU,
    showcaseImgPlaced,
    showcaseCropScale,
    showcaseCropAdjusting,
    profileDragU,
    profileImgPlaced,
    profileScale,
    profileAdjusting,
    stage,
    agents: [layoutCursor, typeCursor, styleCursor, compCursor],
  };
}
