import React from "react";
import { motion } from "framer-motion";
import { Camera, FolderOpen } from "lucide-react";

const objectMotion = { y: -4, scale: 1.04 };

export const AboutDeskObjects: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 z-30 hidden md:block">
    <motion.a
      href="#about-team"
      aria-label="See the team behind the work"
      data-cursor-action="OPEN"
      whileHover={{ ...objectMotion, rotate: -7 }}
      whileTap={{ scale: 0.96 }}
      className="about-desktop-shortcut pointer-events-auto absolute left-[2%] top-[7%] -rotate-3"
    >
      <span className="about-shortcut-icon bg-[#111827] text-white"><Camera size={26} strokeWidth={1.8} /></span>
      <span className="about-object-label">TEAM ALBUM ↗</span>
    </motion.a>

    <motion.a
      href="#work"
      aria-label="View selected projects"
      data-cursor-action="OPEN"
      whileHover={{ ...objectMotion, rotate: 5 }}
      whileTap={{ scale: 0.96 }}
      className="about-desktop-shortcut pointer-events-auto absolute bottom-[5%] left-[5%] rotate-2"
    >
      <span className="about-shortcut-icon bg-[#7C3AED] text-white"><FolderOpen size={28} strokeWidth={1.8} /></span>
      <span className="about-object-label">SELECTED WORK ↗</span>
    </motion.a>
  </div>
);
