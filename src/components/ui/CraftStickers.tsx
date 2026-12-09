import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface CraftStickersProps {
  variant?: "footer" | "about";
}

const stickerCopy = [
  "I ship before the meeting about shipping.",
  "Yes, I enjoy edge cases. Suspicious, I know.",
  "Empathy, but with acceptance criteria.",
  "Pixels with a business case.",
  "Design is a team sport.",
  "Zoomed to 400%. Regretted nothing.",
];

export const CraftStickers: React.FC<CraftStickersProps> = ({ variant = "footer" }) => {
  const [activeCopy, setActiveCopy] = useState<string | null>(null);
  const isAbout = variant === "about";
  const placement = isAbout ? "relative flex flex-wrap items-center justify-center gap-2.5" : "absolute inset-0 z-20";

  const items = [
    <div className="px-3 py-1 bg-[#EA580C] text-white font-black font-mono text-xs sm:text-sm rounded-lg shadow-lg border-2 border-white -rotate-12">💥 BAM!</div>,
    <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#60A5FA] border-2 sm:border-3 border-white shadow-xl flex items-center justify-center text-base sm:text-xl rotate-6">😊</div>,
    <div className="px-2.5 sm:px-3 py-1 bg-[#E11D48] text-white rounded-full border-2 border-white shadow-xl flex items-center gap-1 -rotate-[8deg]"><span>❤️</span><Sparkles size={12} className="text-yellow-300" /></div>,
    <div className="px-2.5 sm:px-3 py-1 bg-[#E62E9B] text-white font-mono font-black text-xs sm:text-sm rounded-md border-2 border-white shadow-xl rotate-[12deg] tracking-wider">💯 CRAFT</div>,
    <div className="px-2 py-1 bg-[#059669] text-white rounded-full border-2 border-white shadow-xl -rotate-6 text-sm">🫶</div>,
    <div className="px-2.5 sm:px-3 py-1 bg-[#0F172A] text-white rounded-xl border-2 border-white shadow-xl flex items-center gap-1.5 rotate-12"><span>📸</span><span className="font-mono text-[10px] font-bold">PIXELS</span></div>,
  ];

  const footerPositions = ["left-1 sm:left-4 top-2 sm:top-4", "left-[24%] sm:left-[26%] -top-2 sm:top-1", "left-[44%] sm:left-[46%] top-2 sm:top-4", "right-[28%] sm:right-[30%] -top-2 sm:top-0", "right-[16%] sm:right-[18%] top-5 sm:top-8", "right-2 sm:right-6 top-1 sm:top-4"];

  return (
    <div className={placement} aria-label="Interactive craft stickers">
      {items.map((sticker, index) => ({ sticker, index })).filter(({ index }) => !isAbout || [0, 2, 5].includes(index)).map(({ sticker, index }) => (
        <motion.button
          key={index}
          type="button"
          whileHover={{ scale: 1.16, rotate: index % 2 === 0 ? -7 : 8 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setActiveCopy(stickerCopy[index])}
          data-cursor-action="PRESS"
          aria-label={`Reveal sticker note: ${stickerCopy[index]}`}
          className={`${isAbout ? "relative" : `absolute ${footerPositions[index]}`} cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2563EB]`}
        >
          {sticker}
        </motion.button>
      ))}

      {isAbout && (
        <div className="basis-full min-h-12 pt-2 text-center">
          <AnimatePresence mode="wait">
            <motion.p key={activeCopy ?? "hint"} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} className="font-handwriting text-base leading-tight text-slate-600">
              {activeCopy ?? "Poke a sticker. They have opinions."}
            </motion.p>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
