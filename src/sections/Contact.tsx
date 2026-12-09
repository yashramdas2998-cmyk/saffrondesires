import React, { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Mail, Phone, Globe, Linkedin, FileText, X, CalendarDays, ArrowUpRight, Download } from "lucide-react";
import { CraftStickers } from "../components/ui/CraftStickers";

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
      <motion.div
        initial={{ opacity: 0, scale: 0.975, y: 24 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-[#2563EB] text-white rounded-3xl p-7 sm:p-10 md:p-12 lg:p-14 shadow-2xl overflow-hidden border border-blue-400/40 w-full"
      >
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
                className="flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-black bg-black px-3.5 py-1.5 font-mono text-xs font-bold text-white shadow-xs transition-all hover:bg-slate-950 active:scale-95"
              >
                <Copy size={12} />
                <span>Copy Email</span>
              </button>
              <button
                onClick={() => setShowResumeModal(true)}
                data-cursor="link"
                className="flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-black bg-black px-3.5 py-1.5 font-mono text-xs font-bold text-white shadow-xs transition-all hover:bg-slate-950 active:scale-95"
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
                href="https://yashramdas.website"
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

        <motion.a
          href="https://cal.com/productdesignwithyash"
          target="_blank"
          rel="noreferrer"
          data-cursor-action="OPEN"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.985 }}
          className="group relative z-10 mt-7 sm:mt-9 flex items-center justify-between gap-5 border-y border-white/30 py-4 text-white"
          aria-label="Book a design conversation with Yash"
        >
          <div className="flex items-center gap-3 min-w-0">
            <motion.span
              animate={{ rotate: [0, -3, 3, 0] }}
              transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
              className="w-10 h-10 shrink-0 bg-white text-[#2563EB] rounded-full grid place-items-center shadow-md"
            >
              <CalendarDays size={18} />
            </motion.span>
            <span className="min-w-0">
              <span className="block font-sans font-black text-lg sm:text-xl tracking-tight transition-transform duration-200 group-hover:translate-x-0.5">Have a gnarly product problem?</span>
              <span className="block font-mono text-[11px] text-white/75 mt-0.5">Pick a time. Bring the messy workflow.</span>
            </span>
          </div>
          <span className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-wider whitespace-nowrap">
            <span className="hidden sm:inline">Find a time</span>
            <ArrowUpRight size={18} className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </motion.a>

        {/* ─────────────────────────────────────────────────────────────
            SIGNATURE WORDMARK + TACTILE CRAFT STICKERS OVERLAY
            ───────────────────────────────────────────────────────────── */}
        <div className="relative mt-6 sm:mt-10 select-none overflow-hidden pb-2">
          {/* Signature Script Wordmark Perfectly Proportioned */}
          <div className="text-center font-handwriting font-extrabold text-6xl sm:text-[120px] md:text-[160px] lg:text-[200px] xl:text-[230px] leading-none text-[#FDFCF7] tracking-normal select-none pointer-events-none drop-shadow-sm opacity-95 whitespace-nowrap overflow-hidden">
            yash ramdas
          </div>

          <CraftStickers />

          {/* 7. Bottom Right Credits Pill */}
          <div className="absolute right-0 bottom-0 z-20">
            <span className="px-3 py-1 bg-black/40 backdrop-blur-xs text-white/90 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider border border-white/20">
              vibe coded 100% ⚡
            </span>
          </div>
        </div>
      </motion.div>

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
                  Product Designer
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
                <strong>Product Designer</strong> specialising in enterprise B2B SaaS, AI products and low-code tools — Mobius (Unified Canvas, Vinci, MAC), SocialX, and Acuity Knowledge Partners.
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
                  <div className="font-bold text-slate-900">Raipur, India</div>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="text-slate-400">AVAILABILITY</div>
                  <div className="font-bold text-emerald-600">Immediate · Open to remote</div>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
              <button
                onClick={() => setShowResumeModal(false)}
                className="rounded-[2px] border border-slate-300 bg-white px-4 py-2 font-mono text-xs font-bold uppercase text-slate-700 transition-colors hover:border-slate-950 hover:text-slate-950"
              >
                Close
              </button>
              <a
                href="/Yash_Ramdas_Resume.pdf?v=3"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-[2px] border border-slate-300 bg-slate-50 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-900 transition-colors hover:border-slate-950 hover:bg-white"
              >
                <span>View PDF</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href="/Yash_Ramdas_Resume.pdf?v=3"
                download="Yash_Ramdas_Product_Designer_Resume.pdf"
                className="flex items-center gap-1.5 rounded-[2px] border border-black bg-black px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-slate-950"
              >
                <Download size={13} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
