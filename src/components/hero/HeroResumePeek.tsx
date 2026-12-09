import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { soundManager } from "../../utils/sound";
import { trackResumeDownload } from "../../lib/analytics";

const RESUME_HREF = "/Yash_Ramdas_Resume.pdf?v=3";
const RESUME_DOWNLOAD_NAME = "Yash_Ramdas_Product_Designer_Resume.pdf";

export const HeroResumePeek: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  const spring = reducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 240, damping: 24, mass: 0.9 };

  return (
    <aside
      aria-label="Yash Ramdas resume document folder"
      className="pointer-events-none absolute left-0 top-[31%] z-30 hidden min-[900px]:block xl:top-[30%]"
    >
      <motion.div
        initial={false}
        animate={{
          x: isOpen ? "-56%" : "-67%",
          rotate: isOpen ? -0.8 : -2.4,
        }}
        transition={spring}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onFocusCapture={() => setIsOpen(true)}
        onBlurCapture={() => setIsOpen(false)}
        data-cursor-action="RESUME"
        className="pointer-events-auto relative h-[320px] w-[252px] origin-left select-none xl:h-[348px] xl:w-[276px]"
      >
        {/* 1. Back Document Folder Leaf + Die-Cut Folder Tab */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[236px] rounded-r-[6px] border border-slate-300/90 bg-[#E2E8F0] shadow-[8px_14px_32px_rgba(15,23,42,0.08)] xl:w-[258px]"
        >
          {/* Side Folder Tab peeking along upper-right edge */}
          <div className="absolute -right-[17px] top-6 flex h-24 w-[18px] flex-col items-center justify-center rounded-r-[5px] border border-l-0 border-slate-300/90 bg-[#E2E8F0] shadow-xs">
            <span className="-rotate-90 whitespace-nowrap font-mono text-[7.5px] font-bold uppercase tracking-[0.18em] text-slate-600">
              Resume
            </span>
          </div>
        </div>

        {/* 2. Peeking White Resume Sheet (slides smoothly out of the folder on hover) */}
        <motion.div
          initial={false}
          animate={{
            x: isOpen ? 28 : 0,
            rotate: isOpen ? 0.4 : 0,
          }}
          transition={spring}
          className="absolute bottom-3 left-3.5 top-3 z-10 flex w-[230px] flex-col justify-between rounded-r-[3px] border border-slate-200/95 bg-white pb-5 pl-[132px] pr-4 pt-6 shadow-[4px_6px_18px_rgba(15,23,42,0.07)] xl:w-[252px] xl:pl-[142px] xl:pr-5"
        >
          {/* Minimal folded dog-ear corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-5 w-5 bg-gradient-to-bl from-[#F8FAFC] via-[#E2E8F0] to-[#CBD5E1]"
            style={{ clipPath: "polygon(0 0, 100% 100%, 0 100%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-b border-l border-slate-200 bg-slate-50"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
          />

          {/* Ultra-minimal paper typography */}
          <div className="space-y-5">
            <div className="flex flex-col items-end text-right">
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-slate-800">
                Resume
              </span>
              <span className="mt-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.12em] text-blue-600">
                PDF
              </span>
            </div>

            <div aria-hidden="true" className="space-y-3 pt-1">
              <div className="h-[2px] w-full rounded-full bg-slate-200/80" />
              <div className="ml-auto h-[2px] w-4/5 rounded-full bg-slate-100" />
              <div className="h-[2px] w-full rounded-full bg-slate-100" />
              <div className="ml-auto h-[2px] w-2/3 rounded-full bg-slate-100" />
              <div className="h-[2px] w-5/6 rounded-full bg-slate-100" />
            </div>
          </div>

          {/* Clean View & Download links */}
          <div className="flex flex-col items-end gap-2.5 border-t border-slate-100 pt-3.5">
            <a
              href={RESUME_HREF}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                soundManager.playClick();
                trackResumeDownload();
              }}
              aria-label="View Yash Ramdas resume PDF"
              className="inline-flex items-center gap-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] text-slate-900 transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>View</span>
              <ArrowUpRight size={11} />
            </a>

            <a
              href={RESUME_HREF}
              download={RESUME_DOWNLOAD_NAME}
              onClick={() => {
                soundManager.playClick();
                trackResumeDownload();
              }}
              aria-label="Download Yash Ramdas resume PDF"
              className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-slate-500 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>Download</span>
              <Download size={10.5} />
            </a>
          </div>
        </motion.div>

        {/* 3. Front Document Folder Pocket Cover (sleeves the left side of the paper) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[178px] rounded-r-[4px] border border-slate-300 bg-[#F1F5F9] shadow-[6px_0_16px_rgba(15,23,42,0.06)] xl:w-[196px]"
        >
          {/* Die-cut thumb notch along folder sleeve opening */}
          <div className="absolute -right-[1px] top-1/2 h-16 w-3 -translate-y-1/2 rounded-l-full border border-r-0 border-slate-300 bg-white/85" />

          {/* Subtle architectural spine rule */}
          <div className="absolute inset-y-3 right-3.5 w-px bg-blue-200/70" />

          {/* Quiet minimal label along visible bottom pocket margin */}
          <div className="absolute bottom-5 right-5 text-right font-mono text-[7.5px] font-bold uppercase tracking-[0.14em] text-slate-500">
            CV
          </div>
        </div>
      </motion.div>
    </aside>
  );
};
