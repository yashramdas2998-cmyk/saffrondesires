import React from "react";

interface OpenToWorkAvatarProps {
  src?: string;
  alt?: string;
  showPhoto?: boolean;
  showRing?: boolean;
  showText?: boolean;
  photoScale?: number;
  className?: string;
  clipId?: string;
}

export const OpenToWorkAvatar: React.FC<OpenToWorkAvatarProps> = ({
  src = "/yash-avatar.jpg",
  alt = "Yash Ramdas — Open to Work",
  showPhoto = true,
  showRing = true,
  showText = true,
  photoScale = 1.32,
  className = "",
  clipId = "hero-otw",
}) => {
  const circleClip = `${clipId}-circle`;
  const arcPathId = `${clipId}-arc`;
  const gradId = `${clipId}-grad`;

  return (
    <div
      className={`relative aspect-square w-full rounded-full bg-white p-[5px] shadow-[0_16px_42px_rgba(15,23,42,0.14)] ring-1 ring-slate-200/85 ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-full bg-[#e8effc]">
        {showPhoto ? (
          <img
            src={src}
            alt={alt}
            style={{ transform: `translateY(5%) scale(${photoScale})` }}
            className="h-full w-full rounded-full object-cover object-[50%_30%] transition-transform duration-150"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono text-[9px] uppercase tracking-wider text-slate-400">
            Avatar Slot
          </div>
        )}

        {/* Authentic LinkedIn-style Smooth Emerald #OPENTOWORK Crescent */}
        {showRing && (
          <svg
            viewBox="0 0 200 200"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={circleClip}>
                <circle cx="100" cy="100" r="100" />
              </clipPath>
              <linearGradient id={gradId} x1="6%" y1="0%" x2="94%" y2="0%">
                <stop offset="0%" stopColor="#057642" stopOpacity="0" />
                <stop offset="22%" stopColor="#057642" stopOpacity="0.96" />
                <stop offset="78%" stopColor="#057642" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#057642" stopOpacity="0" />
              </linearGradient>
              {/* Symmetric bottom crescent path from ~160deg to ~20deg */}
              <path id={arcPathId} d="M 18 128 A 87 87 0 0 0 182 128" />
            </defs>

            <g clipPath={`url(#${circleClip})`}>
              <path
                d="M 10 120 A 92 92 0 0 0 190 120"
                fill="none"
                stroke={`url(#${gradId})`}
                strokeWidth="24"
                strokeLinecap="butt"
              />
              {showText && (
                <text
                  fill="#FFFFFF"
                  fontSize="14.5"
                  fontWeight="800"
                  letterSpacing="1.8"
                  fontFamily="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif"
                >
                  <textPath href={`#${arcPathId}`} startOffset="50%" textAnchor="middle" dy="4">
                    #OPENTOWORK
                  </textPath>
                </text>
              )}
            </g>
          </svg>
        )}
      </div>
    </div>
  );
};
