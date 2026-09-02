import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GridBackground } from "./GridBackground";

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [isDismissing, setIsDismissing] = useState<boolean>(false);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  // Motion values for 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [12, -12]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-12, 12]), { stiffness: 200, damping: 20 });

  // Auto-connect into hero after 2.8s
  useEffect(() => {
    const t1 = setTimeout(() => setIsDismissing(true), 2800);
    const t2 = setTimeout(() => onComplete(), 3300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleClick = (e: React.MouseEvent) => {
    setRipples((prev) => [...prev, { id: Date.now(), x: e.clientX, y: e.clientY }]);
    setIsDismissing(true);
    setTimeout(onComplete, 300);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " ") {
        setIsDismissing(true);
        setTimeout(onComplete, 200);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDismissing && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          onMouseMove={handleMouseMove}
          onClick={handleClick}
          className="fixed inset-0 z-[10000] bg-[#FFFFFF] select-none overflow-hidden flex flex-col items-center justify-center cursor-pointer font-sans"
        >
          {/* Consistent 14px Figma Dot Grid Background */}
          <GridBackground gridSize={14} />

          {/* Interactive Click Ripple Rings */}
          {ripples.map((r) => (
            <motion.div
              key={r.id}
              initial={{ scale: 0.1, opacity: 0.8 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              style={{ left: r.x - 60, top: r.y - 60 }}
              className="absolute w-28 h-28 border-2 border-[#2563EB]/40 rounded-full pointer-events-none"
            />
          ))}

          {/* Logo Mark Morphing Seamlessly into Header/Hero Canvas */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            {/* Morphing Container */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              initial={{ scale: 0.85, opacity: 0, filter: "blur(8px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              exit={{
                scale: 0.6,
                y: -window.innerHeight * 0.42,
                x: -window.innerWidth * 0.38,
                opacity: 0.8,
                transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
              }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center p-6 cursor-pointer"
            >
              {/* Subtle Backlight Pulse */}
              <motion.div
                animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.2, 0.5, 0.2] }}
                transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
                className="absolute inset-0 bg-[#2563EB]/10 rounded-full filter blur-xl pointer-events-none"
              />

              {/* Yash Logo Mark */}
              <img
                src="/yash-logo.png"
                alt="Yash R."
                className="h-5 sm:h-6 w-auto object-contain select-none drop-shadow-2xs relative z-10"
              />
            </motion.div>

            {/* Handwritten Welcome Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="mt-3.5"
            >
              <span className="font-handwriting font-bold text-2xl sm:text-3xl text-[#2563EB] tracking-wide block">
                Welcome to my canvas ✨
              </span>
            </motion.div>

            {/* Connecting Prompt */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.5, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="mt-5 font-mono text-[11px] text-slate-400 tracking-wider uppercase flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-ping" />
              <span>[ Click to enter canvas · Scroll to build hero ]</span>
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
