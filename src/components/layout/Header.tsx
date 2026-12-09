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
    { id: "work", number: "01", label: "Work", href: "#work", icon: Layers, desc: "Selected 0➔1 Case Studies" },
    { id: "about", number: "02", label: "About", href: "#about", icon: User, desc: "Dossier & Craft Philosophy" },
    { id: "experience", number: "03", label: "Experience", href: "#experience", icon: Briefcase, desc: "4+ Years Enterprise SaaS" },
    { id: "testimonials", number: "04", label: "Reviews", href: "#testimonials", icon: MessageSquare, desc: "Teammate Testimonials" },
  ];

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-6 pointer-events-none transition-all duration-300">
      <motion.div
        animate={{
          maxWidth: isScrolled ? "900px" : "1080px",
          marginTop: isScrolled ? "12px" : "20px",
          paddingTop: "8px",
          paddingBottom: "8px",
          paddingLeft: "16px",
          paddingRight: "16px",
          borderRadius: "18px",
          backgroundColor: isScrolled ? "rgba(253, 252, 247, 0.94)" : "rgba(253, 252, 247, 0.78)",
          borderColor: isScrolled ? "rgba(15, 23, 42, 0.14)" : "rgba(15, 23, 42, 0.09)",
          boxShadow: isScrolled
            ? "0 16px 40px -16px rgba(15, 23, 42, 0.22), 0 2px 8px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.9)"
            : "0 8px 28px -16px rgba(15, 23, 42, 0.16)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        style={{
          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",
        }}
        className="relative mx-auto flex items-center justify-between border pointer-events-auto select-none transition-all duration-300 overflow-hidden"
      >
        <span className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
        {/* Left Anchor: Balanced Yash R. Wordmark Logo */}
        <div className="flex items-center justify-start gap-2.5 shrink-0">
          <a
            href="#hero"
            onClick={handleNavClick}
            className="flex items-center group transition-transform hover:scale-[1.025] active:scale-[0.98] py-0.5"
            data-cursor="link"
            aria-label="Yash Ramdas Home"
          >
            <img
              src="/yash-logo.png"
              alt="Yash R."
              className="h-[15px] sm:h-[17px] w-auto object-contain my-auto select-none"
            />
          </a>
          <span className="hidden xl:inline-flex items-center gap-1.5 border-l border-slate-200 pl-2.5 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Available
          </span>
        </div>

        {/* Desktop Center Navigation Links */}
        <nav className="hidden md:flex items-center justify-center gap-1 font-sans text-xs font-semibold text-slate-600" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => soundManager.playClick()}
                onMouseEnter={() => soundManager.playHover()}
                className={`relative flex items-center gap-1.5 px-2.5 py-2 transition-colors duration-200 ${
                  isActive ? "text-slate-950 font-bold" : "text-slate-500 hover:text-slate-950"
                }`}
                data-cursor="link"
                data-cursor-action="VIEW"
              >
                <span className="font-mono text-[8px] font-bold tracking-wider text-slate-300">{link.number}</span>
                <span className="relative">
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-navigation-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute -bottom-2 left-0 right-0 h-0.5 rounded-full bg-slate-950"
                    />
                  )}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Anchor: Sound SFX Toggle, Booking CTA & Mobile Hamburger */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => {
              const muted = soundManager.toggleMute();
              setIsMuted(muted);
              if (!muted) soundManager.playSnap();
            }}
            onMouseEnter={() => soundManager.playHover()}
            title={isMuted ? "Unmute UI Sound SFX" : "Mute UI Sound SFX"}
            className="grid h-8 w-8 place-items-center rounded-[10px] border border-slate-200/70 bg-transparent text-slate-400 transition-colors hover:bg-white/70 hover:text-slate-700 active:scale-95 cursor-pointer"
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>

          <a
            href="https://cal.com/productdesignwithyash"
            target="_blank"
            rel="noreferrer"
            aria-label="Schedule a product conversation with Yash"
            onClick={() => {
              soundManager.playClick();
              trackContactClick("header");
              handleNavClick();
            }}
            onMouseEnter={() => soundManager.playHover()}
            className="cta-primary cta-compact group"
            data-cursor="link"
            data-cursor-action="OPEN"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-0.5">Book a design chat</span>
            <ArrowUpRight size={12} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden grid h-8 w-8 place-items-center rounded-[10px] bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer active:scale-95 shadow-2xs border border-slate-200/80"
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
                href="/Yash_Ramdas_Resume.pdf?v=3"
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
