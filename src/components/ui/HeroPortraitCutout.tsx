import React from "react";

interface HeroPortraitCutoutProps {
  src?: string;
  alt?: string;
  className?: string;
  showPortrait?: boolean;
  showCallout?: boolean;
  scale?: number;
}

/**
 * Background-free monochrome portrait cutout with a hand-drawn "Hi, this is me!" doodle callout.
 */
export const HeroPortraitCutout: React.FC<HeroPortraitCutoutProps> = ({
  src = "/yash-cutout.webp?v=2",
  alt = "Yash Ramdas",
  className = "",
  showPortrait = true,
  showCallout = true,
  scale = 1,
}) => {
  return (
    <div className={`relative select-none ${className}`}>
      {/* Hand-drawn doodle text + burst lines + curved arrow */}
      {showCallout && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-3 z-20 w-[124px] xl:-right-14 xl:-top-2 xl:w-[136px]"
        >
          {/* Little celebratory burst strokes */}
          <svg
            viewBox="0 0 140 120"
            className="h-auto w-full overflow-visible text-slate-900"
            fill="none"
          >
            {/* Three playful ink ticks above "me!" */}
            <path
              d="M78 14 L74 3 M90 16 L98 4 M97 25 L110 21"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />

            {/* Tilted handwritten-style label */}
            <g transform="translate(26, 30) rotate(6)">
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

            {/* Graceful curved ink arrow pointing to Yash */}
            <path
              d="M93 52 C110 74, 96 105, 42 104"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M52 96 L40 104 L51 113"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}

      {/* Background-removed B&W cutout portrait */}
      {showPortrait ? (
        <img
          src={src}
          alt={alt}
          draggable={false}
          style={{
            transform: scale !== 1 ? `scale(${scale})` : undefined,
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 89%, rgba(0,0,0,0) 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 89%, rgba(0,0,0,0) 100%)",
          }}
          className="relative z-10 block h-auto w-full object-contain drop-shadow-[0_10px_18px_rgba(15,23,42,0.12)]"
        />
      ) : (
        <div className="aspect-[1.12/1] w-full rounded-lg border-2 border-dashed border-slate-300 bg-white/30" />
      )}
    </div>
  );
};
