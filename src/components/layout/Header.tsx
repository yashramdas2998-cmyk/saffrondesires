import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, Layers, User, Briefcase, MessageSquare, Download, Volume2, VolumeX } from "lucide-react";
import { trackResumeDownload, trackContactClick } from "../../lib/analytics";
import { soundManager } from "../../utils/sound";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(soundManager.getMuted());
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { id: "work", label: "Work", href: "#work", icon: Layers, desc: "Selected 0➔1 Case Studies" },
    { id: "about", label: "About", href: "#about", icon: User, desc: "Dossier & Craft Philosophy" },
    { id: "experience", label: "Experience", href: "#experience", icon: Briefcase, desc: "4+ Years Enterprise SaaS" },
    { id: "testimonials", label: "Reviews", href: "#testimonials", icon: MessageSquare, desc: "Teammate Testimonials" },
  ];

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 pointer-events-none transition-all duration-300">
      <motion.div
        animate={{
          maxWidth: isScrolled ? "680px" : "1024px",
          marginTop: isScrolled ? "12px" : "20px",
          paddingTop: "8px",
          paddingBottom: "8px",
          paddingLeft: "16px",
          paddingRight: "16px",
          borderRadius: "9999px",
          backgroundColor: isScrolled ? "rgba(255, 255, 255, 0.88)" : "rgba(255, 255, 255, 0.65)",
          borderColor: isScrolled ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0.5)",
          boxShadow: isScrolled
            ? "0 20px 40px -8px rgba(15, 23, 42, 0.12), 0 2px 6px -1px rgba(15, 23, 42, 0.04), inset 0 1px 1.5px 0 rgba(255, 255, 255, 0.98)"
            : "0 4px 20px -2px rgba(15, 23, 42, 0.04)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        style={{
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
        }}
        className="relative mx-auto flex items-center justify-between border pointer-events-auto select-none transition-all duration-300"
      >
        {/* Left Anchor: Balanced Yash R. Wordmark Logo */}
        <div className="flex items-center justify-start shrink-0">
          <a
            href="#hero"
            onClick={handleNavClick}
            className="flex items-center group transition-transform hover:scale-105 active:scale-95 py-0.5"
            data-cursor="link"
            aria-label="Yash Ramdas Home"
          >
            <img
              src="/yash-logo.png"
              alt="Yash R."
              className="h-[14px] sm:h-[16px] w-auto object-contain my-auto select-none"
            />
          </a>
        </div>

        {/* Desktop Center Navigation Links */}
        <nav className="hidden md:flex items-center justify-center gap-1 sm:gap-2 font-sans text-xs md:text-sm font-semibold text-slate-600">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => soundManager.playClick()}
                onMouseEnter={() => soundManager.playHover()}
                className={`px-3 py-1.5 rounded-full transition-all duration-150 flex items-center gap-1.5 ${
                  isActive
                    ? "bg-slate-100/90 text-[#0F172A] font-bold shadow-2xs"
                    : "hover:bg-slate-100/80 hover:text-[#0F172A]"
                }`}
                data-cursor="link"
              >
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />}
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Anchor: Sound SFX Toggle, Contact & Mobile Hamburger */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => {
              const muted = soundManager.toggleMute();
              setIsMuted(muted);
              if (!muted) soundManager.playSnap();
            }}
            onMouseEnter={() => soundManager.playHover()}
            title={isMuted ? "Unmute UI Sound SFX" : "Mute UI Sound SFX"}
            className={`p-1.5 rounded-full transition-all flex items-center justify-center cursor-pointer active:scale-95 shadow-2xs border ${
              isMuted
                ? "bg-slate-100/80 text-slate-400 border-slate-200/60 hover:text-slate-700"
                : "bg-blue-50/90 text-[#2563EB] border-blue-200/80 hover:bg-blue-100/80 shadow-xs"
            }`}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>

          <a
            href="#contact"
            onClick={() => {
              soundManager.playClick();
              trackContactClick("header");
              handleNavClick();
            }}
            onMouseEnter={() => soundManager.playHover()}
            className="px-3 sm:px-3.5 py-1.5 rounded-full bg-[#0F172A] text-white hover:bg-[#2563EB] transition-all font-semibold text-[11px] sm:text-xs flex items-center gap-1 shadow-xs hover:scale-[1.02] active:scale-[0.98]"
            data-cursor="link"
          >
            <span>Contact</span>
            <ArrowUpRight size={12} />
          </a>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors flex items-center justify-center cursor-pointer active:scale-95 shadow-2xs border border-slate-200/80"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </motion.div>

      {/* ─────────────────────────────────────────────────────────────
          MOBILE DROPDOWN SHEET (FROSTED FIGMA CARD)
          ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mt-2 max-w-sm mx-auto bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-3xl shadow-2xl p-4 pointer-events-auto select-none space-y-3 ring-1 ring-slate-900/5"
          >
            <div className="space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 transition-colors text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200/70 flex items-center justify-center text-slate-700 group-hover:bg-blue-50 group-hover:text-[#2563EB] group-hover:border-blue-200 transition-colors">
                        <Icon size={14} />
                      </div>
                      <div>
                        <div className="font-sans font-bold text-sm text-slate-900 group-hover:text-[#2563EB] transition-colors">
                          {link.label}
                        </div>
                        <div className="text-[10px] text-slate-500 font-sans">
                          {link.desc}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={14} className="text-slate-400 group-hover:text-[#2563EB] transition-colors" />
                  </a>
                );
              })}
            </div>

            {/* Mobile Footer with Availability & Resume */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available</span>
              </div>

              <a
                href="/Yash_Ramdas_Resume.pdf"
                download="Yash_Ramdas_Product_Designer_Resume.pdf"
                onClick={() => {
                  trackResumeDownload();
                  handleNavClick();
                }}
                className="flex items-center gap-1.5 text-[11px] font-sans font-bold text-slate-700 hover:text-[#2563EB] px-2.5 py-1 rounded-full hover:bg-slate-50 transition-colors"
              >
                <Download size={12} />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
