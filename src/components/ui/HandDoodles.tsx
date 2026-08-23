import React from "react";

interface DoodleProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
}

// 1. Hand-Drawn Wobbly Underline
export const HandDrawnUnderline: React.FC<DoodleProps> = ({
  className = "",
  color = "#D97706",
  strokeWidth = 2.5,
}) => (
  <svg
    className={["w-full h-3 overflow-visible pointer-events-none", className].filter(Boolean).join(" ")}
    viewBox="0 0 200 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 8.5C45 4.5 95 10 145 5.5C165 3.5 185 7 197 6"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 2. Hand-Drawn Double Loop Sketch Circle / Oval
export const HandDrawnCircle: React.FC<DoodleProps> = ({
  className = "",
  color = "#2563EB",
  strokeWidth = 2,
}) => (
  <svg
    className={["w-full h-full overflow-visible pointer-events-none absolute inset-0 -m-1", className].filter(Boolean).join(" ")}
    viewBox="0 0 120 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 25C10 12 35 4 65 5C95 6 115 14 114 26C113 38 88 46 55 45C22 44 8 36 10 23C12 11 42 6 72 7C98 8 112 16 110 28"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 3. Hand-Drawn Curved Sketch Arrow
export const HandDrawnArrow: React.FC<DoodleProps & { direction?: "down-right" | "up-right" | "curved" }> = ({
  className = "",
  color = "#EA580C",
  strokeWidth = 2,
}) => (
  <svg
    className={["w-16 h-12 overflow-visible pointer-events-none", className].filter(Boolean).join(" ")}
    viewBox="0 0 70 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 8C20 4 45 12 55 35"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M44 32L56 37L58 24"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 4. Sketched Sparkle / Star Doodle
export const HandDrawnSparkle: React.FC<DoodleProps> = ({
  className = "",
  color = "#E62E9B",
  strokeWidth = 2,
}) => (
  <svg
    className={["w-6 h-6 overflow-visible pointer-events-none", className].filter(Boolean).join(" ")}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2C12 7.5 13.5 10.5 19 12C13.5 13.5 12 16.5 12 22C12 16.5 10.5 13.5 5 12C10.5 10.5 12 7.5 12 2Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 7V17M7 12H17"
      stroke={color}
      strokeWidth={strokeWidth * 0.75}
      strokeLinecap="round"
    />
  </svg>
);

// 5. Sketched Cute Heart Doodle
export const HandDrawnHeart: React.FC<DoodleProps> = ({
  className = "",
  color = "#E11D48",
  strokeWidth = 2,
}) => (
  <svg
    className={["w-5 h-5 overflow-visible pointer-events-none inline-block", className].filter(Boolean).join(" ")}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 21C12 21 3 13.5 3 8.5C3 5.5 5.5 3 8.5 3C10.5 3 11.5 4 12 5C12.5 4 13.5 3 15.5 3C18.5 3 21 5.5 21 8.5C21 13.5 12 21 12 21Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 6. Sketched Wobbly Squiggle
export const HandDrawnSquiggle: React.FC<DoodleProps> = ({
  className = "",
  color = "#10B981",
  strokeWidth = 2,
}) => (
  <svg
    className={["w-16 h-3 overflow-visible pointer-events-none inline-block", className].filter(Boolean).join(" ")}
    viewBox="0 0 80 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2 6C8 1 14 11 20 6C26 1 32 11 38 6C44 1 50 11 56 6C62 1 68 11 74 6C77 3 79 5 80 6"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 7. Looping Curved Pointer Arrow
export const HandDrawnLoopArrow: React.FC<DoodleProps> = ({
  className = "",
  color = "#2563EB",
  strokeWidth = 2,
}) => (
  <svg
    className={["w-12 h-12 overflow-visible pointer-events-none", className].filter(Boolean).join(" ")}
    viewBox="0 0 50 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 40C2 22 20 5 35 12C45 17 40 32 28 32C18 32 22 18 36 22"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 16L40 23L32 28"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 8. Hand-Drawn Wobbly Pencil Timeline Spine
export const HandDrawnPencilTimeline: React.FC<{
  className?: string;
  color?: string;
}> = ({
  className = "",
  color = "#CBD5E1",
}) => (
  <div className={["absolute pointer-events-none overflow-visible", className].filter(Boolean).join(" ")}>
    <svg
      className="w-4 h-full overflow-visible"
      viewBox="0 0 16 1000"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hand-Drawn Organic Wobbly Pencil Sketch Path */}
      <path
        d="M8 0 C9.5 40, 6.5 80, 8 120 C9.5 160, 6.8 200, 8 240 C9.8 280, 6.2 320, 8 360 C9.5 400, 6.5 440, 8 480 C9.8 520, 6.2 560, 8 600 C9.5 640, 6.5 680, 8 720 C9.8 760, 6.2 800, 8 840 C9.5 880, 6.5 920, 8 960 C9.2 980, 7.5 995, 8 1000"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="5 4"
      />
      {/* Subtle organic pencil jitter line */}
      <path
        d="M8 0 C7 60, 9.2 140, 8 200 C6.8 260, 9.5 340, 8 400 C6.5 460, 9.2 540, 8 600 C6.8 660, 9.5 740, 8 800 C6.5 860, 9.2 940, 8 1000"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

// 9. Hand-Drawn Scribble Knot / Brainstorm Yarn Ball Doodle
export const HandDrawnScribbleKnot: React.FC<{
  className?: string;
  color?: string;
  strokeWidth?: number;
}> = ({
  className = "",
  color = "#2563EB",
  strokeWidth = 2,
}) => (
  <svg
    className={["overflow-visible pointer-events-none", className].filter(Boolean).join(" ")}
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Expressive Scribble Knot with natural overlapping loops */}
    <path
      d="M30 28 C14 12, 6 36, 20 48 C34 60, 52 44, 46 26 C40 8, 16 10, 10 26 C4 42, 22 56, 40 52 C58 48, 56 16, 36 8 C16 0, 6 24, 16 42 C26 60, 48 54, 52 34 C56 14, 34 4, 18 16 C2 28, 14 52, 32 54 C50 56, 52 30, 40 20 C28 10, 12 24, 20 38 C28 52, 44 46, 48 34 C52 22, 38 14, 26 22 C14 30, 18 46, 30 48 C42 50, 46 36, 40 28 C34 20, 22 26, 26 36 C30 46, 42 42, 42 34 C42 26, 34 24, 30 30 Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Secondary sketch loop strands */}
    <path
      d="M24 34 C10 18, 18 4, 36 10 C54 16, 54 42, 36 48 C18 54, 4 38, 12 22 C20 6, 46 8, 52 26 C58 44, 34 56, 20 44 C6 32, 18 16, 32 20 C46 24, 46 40, 34 42 C22 44, 16 34, 22 26 C28 18, 40 22, 38 32 C36 42, 26 40, 28 32 C30 24, 38 28, 34 34 C30 40, 36 42, 30 48"
      stroke={color}
      strokeWidth={strokeWidth * 0.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeOpacity="0.6"
    />
  </svg>
);
