import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin, Sparkles } from "lucide-react";
import { CraftStickers } from "../components/ui/CraftStickers";
import { WashiTape } from "../components/ui/WashiTape";

export const About: React.FC = () => {
  return (
    <section id="about" className="relative overflow-hidden border-y border-[#E7E2D8] bg-[#F7F3EA]/70 px-4 py-16 sm:px-6 lg:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(15,23,42,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.055)_1px,transparent_1px)] [background-size:24px_24px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-6xl"
      >
        <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
          <span className="flex items-center gap-2 text-[#2563EB]"><Sparkles size={12} /> About the designer</span>
          <span className="text-slate-400">04 / About</span>
        </div>

        <div className="about-title-wrap relative z-20 mt-7 text-center">
          <span className="about-title-kicker">product designer · systems untangler</span>
        <h2 className="about-poster-title text-black">
          Yash Ramdas
        </h2>
          <span className="about-title-scribble" aria-hidden="true">I make the complicated feel obvious.</span>
        </div>

        <div className="about-poster-stage relative mx-auto mt-8 flex max-w-5xl flex-col items-center gap-8">
          <div className="about-portrait-positioner relative z-20">
            <motion.div whileHover={{ rotate: -1.5, y: -3 }} className="about-portrait-card relative bg-white p-3 pb-10 shadow-[0_24px_55px_rgba(15,23,42,0.18)]">
              <WashiTape color="yellow" size="md" rotation={-18} className="absolute -left-3 -top-2.5" />
              <WashiTape color="pink" size="md" rotation={16} className="absolute -right-3 -top-2.5" />
              <img src="/yash-portrait.jpg" alt="Yash Ramdas at his workspace" className="about-portrait-image block w-full object-cover" />
              <p className="mt-3 text-center font-handwriting text-xl text-slate-500">hi, this is me!</p>
            </motion.div>
          </div>

          <motion.article whileHover={{ rotate: -0.5, y: -3 }} className="about-letter-note relative isolate z-10 w-full max-w-[320px] -rotate-1 overflow-visible border border-[#DED8CC] bg-[#fffefa] px-7 py-7 text-left shadow-[0_24px_55px_rgba(88,71,48,0.14)]">
            <WashiTape color="yellow" size="lg" rotation={-4} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
            <div className="about-real-hand relative z-10 flex items-center justify-between text-[11px] text-[#c2410c]"><span>December, 2026</span><span>Hyderabad</span></div>
            <div className="relative z-10 mt-3 h-px w-full bg-[#EA580C]" />
            <h3 className="about-real-hand relative z-10 mt-6 -rotate-1 text-[24px] leading-none text-slate-800">Hey, visitor.</h3>
            <div className="about-real-hand relative z-10 mt-6 space-y-5 text-[12px] leading-[2.05] text-slate-700">
              <p className="-rotate-[0.35deg]">Thanks for stopping by. This is my little corner of the internet—where complicated systems get untangled.</p>
              <p className="rotate-[0.25deg]">I care about the moment a dense workflow finally makes sense: fewer handoffs, clearer decisions, and products people can use without a manual.</p>
              <p className="-rotate-[0.2deg]">If you&apos;re building something ambitious in AI or enterprise software, I&apos;d love to hear about it.</p>
            </div>
            <p className="about-real-hand relative z-10 mt-7 rotate-[-2deg] text-[15px] text-slate-800">— Yash</p>
            <div className="relative z-10 mt-5 flex items-center gap-2 text-[#2563EB]"><ArrowDown size={15} /><span className="font-mono text-[8px] font-bold uppercase tracking-[0.14em]">The person behind the pixels</span></div>
          </motion.article>

          <motion.div id="about-team" whileHover={{ rotate: 0, scale: 1.02 }} className="about-team-card relative z-10 w-48 -rotate-3 bg-white p-2 pb-7 shadow-xl">
            <WashiTape color="pink" size="md" rotation={6} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
            <img src="/team-mobius.jpg" alt="Yash with the Mobius product team" className="aspect-[4/3] w-full object-cover" />
            <p className="mt-2 text-center font-handwriting text-base text-slate-500">good products are a team sport 🚀</p>
          </motion.div>

          <div className="about-identity-chips relative z-10 flex flex-wrap items-center justify-center gap-2.5">
            <CraftStickers variant="about" />
          </div>

          <motion.div whileHover={{ rotate: -1, y: -2 }} className="about-facts-note relative z-30 w-full max-w-[180px] rotate-2 border border-amber-300 bg-[#FEF08A] px-4 py-5 text-right shadow-[5px_6px_0_rgba(120,53,15,0.14)]">
            <WashiTape color="pink" size="sm" rotation={14} className="absolute -top-2 right-5" />
            <span className="absolute -left-2 top-4 text-3xl text-[#EA580C]">⌇</span>
            <p className="font-mono text-[7px] font-bold uppercase tracking-widest text-[#854D0E]">Based in</p>
            <p className="mt-1 flex items-center justify-end gap-1 font-sans text-sm font-black text-[#422006]"><MapPin size={12} /> Hyderabad</p>
            <p className="mt-3 font-mono text-[7px] font-bold uppercase tracking-widest text-[#854D0E]">Designing since</p>
            <p className="mt-1 font-sans text-sm font-black text-[#422006]">2021 — now</p>
            <p className="mt-3 font-mono text-[7px] font-bold uppercase tracking-widest text-[#854D0E]">Focused on</p>
            <p className="mt-1 font-sans text-[11px] font-black leading-tight text-[#422006]">Enterprise SaaS · AI · 0→1</p>
          </motion.div>

          <div className="about-actions relative z-10 flex items-center gap-3">
            <a href="#work" data-cursor-action="OPEN" className="cta-primary">View work</a>
            <a href="#contact" data-cursor-action="OPEN" aria-label="Go to contact section" className="cta-secondary !min-h-11 !px-3.5"><Mail size={16} /></a>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#D8D1C4] pt-5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 md:mt-0">
          <span>Enterprise SaaS</span><span>AI products</span><span>Design systems</span><span>Product execution</span>
        </div>
      </motion.div>
    </section>
  );
};
