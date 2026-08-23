import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Mail, Phone, Globe, Linkedin, FileText, Sparkles, X } from "lucide-react";

interface ContactProps {
  onCopyEmail: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onCopyEmail }) => {
  const [showResumeModal, setShowResumeModal] = useState(false);

  return (
    <section id="contact" className="pt-4 pb-[16px] px-[16px] w-full mx-auto select-none overflow-hidden relative z-20">
      {/* ─────────────────────────────────────────────────────────────
          BOLD COBALT BLUE CANVAS FOOTER (EXACT 16PX LEFT, RIGHT & BOTTOM MARGINS)
          ───────────────────────────────────────────────────────────── */}
      <div className="relative bg-[#2563EB] text-white rounded-3xl p-7 sm:p-10 md:p-12 lg:p-14 shadow-2xl overflow-hidden border border-blue-400/40 w-full">
        {/* Subtle Canvas Dot Grid Background */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        {/* ─────────────────────────────────────────────────────────────
            TOP 3-COLUMN INFORMATION GRID WITH FROSTED PILL LABELS
            ───────────────────────────────────────────────────────────── */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 pb-8 sm:pb-12 border-b border-white/20">
          {/* Column 1: Role / Looking for a designer? */}
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 bg-white/15 border border-white/25 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
              looking for a designer?
            </span>
            <h4 className="font-sans font-extrabold text-2xl text-white tracking-tight leading-tight">
              Senior / Lead Product Designer
            </h4>
            <p className="font-mono text-xs text-white/80 leading-relaxed">
              Enterprise SaaS · AI Platforms · Low-Code
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-400/20 text-emerald-200 border border-emerald-300/30 rounded-full font-mono text-[11px] font-bold shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>AVAILABLE IMMEDIATELY 🟢</span>
              </span>
            </div>
          </div>

          {/* Column 2: Location */}
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 bg-white/15 border border-white/25 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
              location &amp; zone
            </span>
            <h4 className="font-sans font-extrabold text-2xl text-white tracking-tight leading-tight">
              Hyderabad, India
            </h4>
            <p className="font-mono text-xs text-white/80 leading-relaxed">
              UTC +5:30 · Open to Remote Worldwide
            </p>
            <div className="pt-1">
              <a
                href="https://maps.google.com/?q=Hyderabad"
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                className="inline-block font-mono text-xs text-white/90 underline decoration-white/40 hover:decoration-white transition-colors"
              >
                Google Maps ↗
              </a>
            </div>
          </div>

          {/* Column 3: Contact & Links */}
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 bg-white/15 border border-white/25 rounded-full font-mono text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
              direct contact
            </span>
            <a
              href="mailto:Yash.ramdas2998@gmail.com"
              data-cursor="copy"
              className="font-sans font-bold text-xl text-white tracking-tight leading-tight hover:underline block break-all"
            >
              Yash.ramdas2998@gmail.com
            </a>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                onClick={onCopyEmail}
                data-cursor="copy"
                className="font-mono text-xs font-bold text-white hover:bg-white/25 flex items-center gap-1.5 px-3.5 py-1.5 bg-white/15 border border-white/25 rounded-full transition-all active:scale-95 cursor-pointer shadow-xs"
              >
                <Copy size={12} />
                <span>Copy Email</span>
              </button>
              <button
                onClick={() => setShowResumeModal(true)}
                data-cursor="link"
                className="font-mono text-xs font-bold text-white hover:bg-white/25 flex items-center gap-1.5 px-3.5 py-1.5 bg-white/15 border border-white/25 rounded-full transition-all active:scale-95 cursor-pointer shadow-xs"
              >
                <FileText size={12} />
                <span>Resume (PDF)</span>
              </button>
            </div>
            <p className="font-mono text-[11px] text-white/70 italic pt-0.5">
              *we&apos;re product builders; email or LinkedIn is fastest.
            </p>

            {/* Social Icon Links */}
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://linkedin.com/in/yashramdas"
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                title="LinkedIn Profile"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 border border-white/25 flex items-center justify-center text-white transition-transform hover:scale-110 shadow-xs"
              >
                <Linkedin size={14} />
              </a>
              <a
                href="http://yashramdas.site"
                target="_blank"
                rel="noreferrer"
                data-cursor="link"
                title="Official Portfolio Site"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 border border-white/25 flex items-center justify-center text-white transition-transform hover:scale-110 shadow-xs"
              >
                <Globe size={14} />
              </a>
              <a
                href="tel:+917225082998"
                data-cursor="link"
                title="Call Directly"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/30 border border-white/25 flex items-center justify-center text-white transition-transform hover:scale-110 shadow-xs"
              >
                <Phone size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            SIGNATURE WORDMARK + TACTILE CRAFT STICKERS OVERLAY
            ───────────────────────────────────────────────────────────── */}
        <div className="relative mt-6 sm:mt-10 select-none overflow-hidden pb-2">
          {/* Signature Script Wordmark Perfectly Proportioned */}
          <div className="text-center font-handwriting font-extrabold text-6xl sm:text-[120px] md:text-[160px] lg:text-[200px] xl:text-[230px] leading-none text-[#FDFCF7] tracking-normal select-none pointer-events-none drop-shadow-sm opacity-95 whitespace-nowrap overflow-hidden">
            yash ramdas
          </div>

          {/* 1. Starburst "BAM!" Sticker */}
          <motion.div
            whileHover={{ scale: 1.15, rotate: -8 }}
            className="absolute left-1 sm:left-4 top-2 sm:top-4 z-20 cursor-pointer select-none"
          >
            <div className="px-3 py-1 bg-[#EA580C] text-white font-black font-mono text-xs sm:text-sm rounded-lg shadow-lg border-2 border-white -rotate-12 flex items-center gap-1">
              <span>💥 BAM!</span>
            </div>
          </motion.div>

          {/* 2. Blue Smiley Face Sticker */}
          <motion.div
            whileHover={{ scale: 1.2, rotate: 12 }}
            className="absolute left-[24%] sm:left-[26%] -top-2 sm:top-1 z-20 cursor-pointer select-none"
          >
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#60A5FA] border-2 sm:border-3 border-white shadow-xl flex items-center justify-center text-white text-base sm:text-xl font-black rotate-6">
              <span>😊</span>
            </div>
          </motion.div>

          {/* 3. Crimson Heart with Sparkle Sticker */}
          <motion.div
            whileHover={{ scale: 1.2, rotate: -12 }}
            className="absolute left-[44%] sm:left-[46%] top-2 sm:top-4 z-20 cursor-pointer select-none"
          >
            <div className="px-2.5 sm:px-3 py-1 bg-[#E11D48] text-white rounded-full border-2 border-white shadow-xl flex items-center gap-1 rotate-[-8deg]">
              <span className="text-xs sm:text-sm">❤️</span>
              <Sparkles size={12} className="text-yellow-300" />
            </div>
          </motion.div>

          {/* 4. 100% Craft Pink Badge Sticker */}
          <motion.div
            whileHover={{ scale: 1.2, rotate: 15 }}
            className="absolute right-[28%] sm:right-[30%] -top-2 sm:top-0 z-20 cursor-pointer select-none"
          >
            <div className="px-2.5 sm:px-3 py-1 bg-[#E62E9B] text-white font-mono font-black text-xs sm:text-sm rounded-md border-2 border-white shadow-xl rotate-[12deg] tracking-wider">
              <span>💯 CRAFT</span>
            </div>
          </motion.div>

          {/* 5. Green Hand-Heart Sticker */}
          <motion.div
            whileHover={{ scale: 1.2, rotate: -15 }}
            className="absolute right-[16%] sm:right-[18%] top-5 sm:top-8 z-20 cursor-pointer select-none"
          >
            <div className="px-2 py-1 bg-[#059669] text-white rounded-full border-2 border-white shadow-xl flex items-center gap-1 -rotate-6 text-sm">
              <span>🫶</span>
            </div>
          </motion.div>

          {/* 6. Retro Camera Doodle Sticker */}
          <motion.div
            whileHover={{ scale: 1.2, rotate: 10 }}
            className="absolute right-2 sm:right-6 top-1 sm:top-4 z-20 cursor-pointer select-none"
          >
            <div className="px-2.5 sm:px-3 py-1 bg-[#0F172A] text-white rounded-xl border-2 border-white shadow-xl flex items-center gap-1.5 rotate-12">
              <span className="text-xs sm:text-sm">📸</span>
              <span className="font-mono text-[10px] font-bold">PIXELS</span>
            </div>
          </motion.div>

          {/* 7. Bottom Right Credits Pill */}
          <div className="absolute right-0 bottom-0 z-20">
            <span className="px-3 py-1 bg-black/40 backdrop-blur-xs text-white/90 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border border-white/20">
              vibe coded 100% ⚡
            </span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          FULL RESUME (PDF) PREVIEW & DOWNLOAD MODAL
          ───────────────────────────────────────────────────────────── */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <div className="font-mono text-xs font-bold text-[#2563EB] uppercase tracking-wider">
                  YASH RAMDAS · RESUME DOSSIER
                </div>
                <h3 className="font-sans font-extrabold text-2xl text-[#0F172A] tracking-tight">
                  Senior Product Designer
                </h3>
              </div>
              <button
                onClick={() => setShowResumeModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Quick Summary Highlights */}
            <div className="space-y-3 font-sans text-sm text-slate-700 leading-relaxed">
              <p>
                <strong>Senior Product Designer</strong> with 3+ years of experience leading UX across Enterprise SaaS, AI-native platforms, and visual workflow builders.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 font-mono text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-slate-400">EMAIL</div>
                  <div className="font-bold text-slate-900">Yash.ramdas2998@gmail.com</div>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-slate-400">PHONE</div>
                  <div className="font-bold text-slate-900">+91 72250 82998</div>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-slate-400">LOCATION</div>
                  <div className="font-bold text-slate-900">Hyderabad, India</div>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-slate-400">AVAILABILITY</div>
                  <div className="font-bold text-emerald-600">Immediate / Remote</div>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => setShowResumeModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-full font-mono text-xs font-bold uppercase transition-colors"
              >
                Close
              </button>
              <a
                href="mailto:Yash.ramdas2998@gmail.com?subject=Product%20Design%20Opportunity%20-%20Yash%20Ramdas&body=Hi%20Yash,%0A%0AWe%20loved%20your%20portfolio%20and%20would%20like%20to%20chat%20about%20a%20Product%20Design%20role.%0A%0ABest,"
                className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-full font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md"
              >
                <Mail size={13} />
                <span>Contact Yash Directly</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
