import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, GripVertical, MousePointer2 } from "lucide-react";
import { CanvasElement } from "../canvas/InteractiveCanvasProvider";

const AnimatedValue: React.FC<{ to: number; suffix?: string }> = ({ to, suffix = "" }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setStarted(true), { threshold: 0.55 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 900);
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, to]);

  return <span ref={ref}>{value}{suffix}</span>;
};

export const MobiusMetrics: React.FC = () => (
  <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3">
    {[
      { value: 89, suffix: "%", label: "Faster diagnosis", note: "18 minutes → 2 minutes", color: "text-blue-600" },
      { value: 0, suffix: "", label: "External log switches", note: "The canvas stays in view", color: "text-emerald-600" },
      { value: 6, suffix: "/7", label: "Found the failed node", note: "Without assistance", color: "text-slate-900" },
    ].map((metric) => (
      <motion.div key={metric.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} className="bg-white p-6">
        <div className={`font-mono text-4xl font-black tracking-tight ${metric.color}`}><AnimatedValue to={metric.value} suffix={metric.suffix} /></div>
        <div className="mt-2 font-sans text-sm font-black text-slate-900">{metric.label}</div>
        <div className="mt-1 font-mono text-[10px] uppercase tracking-wide text-slate-500">{metric.note}</div>
      </motion.div>
    ))}
  </div>
);

export const MobiusWorkflow: React.FC = () => {
  const steps = ["Define", "Configure", "Build", "Run", "Diagnose"];
  return (
    <div className="overflow-hidden rounded-2xl bg-slate-950 p-6 text-white sm:p-8">
      <div className="mb-7 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
        <span>One continuous lifecycle</span><span className="text-blue-400">No context reset</span>
      </div>
      <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-5">
        <motion.div className="absolute left-[7%] right-[7%] top-6 hidden h-0.5 origin-left bg-blue-500 sm:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.7 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />
        {steps.map((step, index) => (
          <motion.div key={step} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className="relative z-10 flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900 p-3 sm:block sm:text-center">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-600 font-mono text-[10px] font-black sm:mx-auto">{index + 1}</span>
            <span className="font-sans text-xs font-bold sm:mt-3 sm:block">{step}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400"><Check size={13} /> Canvas remains the source of truth</div>
    </div>
  );
};

export const MobiusBeforeAfter: React.FC = () => {
  const [position, setPosition] = useState(50);
  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg">
        <img src="/images/case-study/unified-canvas/10_cockpit_live_runtime.png" alt="Unified Canvas with live cockpit telemetry" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <img src="/images/case-study/unified-canvas/legacy_kubeflow_logs.png" alt="Legacy Kubeflow logs" className="h-full w-full object-cover" />
          <span className="absolute left-4 top-4 rounded-full bg-slate-950/85 px-3 py-1 font-mono text-[10px] font-bold text-white">BEFORE · CONTEXT LOST</span>
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-blue-600 px-3 py-1 font-mono text-[10px] font-bold text-white">AFTER · CONTEXT ATTACHED</span>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-lg" style={{ left: `${position}%` }}><span className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-slate-900 shadow-xl"><GripVertical size={16} /></span></div>
        <input aria-label="Compare legacy and Unified Canvas" type="range" min="8" max="92" value={position} onChange={(event) => setPosition(Number(event.target.value))} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      <p className="text-center font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">Drag to compare · Kubeflow logs vs pinned Cockpit</p>
    </div>
  );
};

export const MobiusAnnotations: React.FC = () => {
  const [active, setActive] = useState(0);
  const notes = [
    { x: "22%", y: "31%", title: "Status lives on the node", copy: "Runtime state is attached to the object users already understand." },
    { x: "70%", y: "35%", title: "Inspect without leaving", copy: "The selected node and its dependencies remain visible during diagnosis." },
    { x: "52%", y: "78%", title: "One pinned Cockpit", copy: "Logs, metrics, artifacts, issues, and history share the same runtime surface." },
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_0.8fr]">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900">
        <img src="/images/case-study/unified-canvas/10_cockpit_live_runtime.png" alt="Annotated Unified Canvas cockpit" className="w-full" />
        {notes.map((note, index) => <button key={note.title} onClick={() => setActive(index)} aria-label={note.title} data-cursor-action="INSPECT" className={`absolute grid h-7 w-7 place-items-center rounded-full border-2 border-white font-mono text-[10px] font-black shadow-lg transition-transform hover:scale-110 ${active === index ? "bg-blue-600 text-white" : "bg-white text-slate-900"}`} style={{ left: note.x, top: note.y }}>{index + 1}</button>)}
      </div>
      <AnimatePresence mode="wait"><motion.div key={active} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} className="border-l-2 border-blue-500 py-2 pl-5"><span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600">Decision {active + 1} / 03</span><h4 className="mt-2 font-sans text-lg font-black text-slate-900">{notes[active].title}</h4><p className="mt-2 text-sm leading-relaxed text-slate-600">{notes[active].copy}</p><p className="mt-5 flex items-center gap-1 font-mono text-[10px] font-bold uppercase text-slate-400"><MousePointer2 size={12} /> Click the numbered pins</p></motion.div></AnimatePresence>
    </div>
  );
};

export const MobiusCanvasGuide: React.FC = () => {
  const [moved, setMoved] = useState(() => typeof window !== "undefined" && window.localStorage.getItem("mobius-canvas-discovered") === "true");
  useEffect(() => {
    const handleDragged = (event: Event) => {
      const dragged = event as CustomEvent<{ id?: string }>;
      if (dragged.detail?.id !== "mobius-guide-note") return;
      setMoved(true);
      window.localStorage.setItem("mobius-canvas-discovered", "true");
    };
    window.addEventListener("canvas_element_dragged", handleDragged);
    return () => window.removeEventListener("canvas_element_dragged", handleDragged);
  }, []);
  return (
    <div className="relative min-h-20">
      <CanvasElement id="mobius-guide-note" className="inline-block" allowDrag>
        <motion.div whileTap={{ scale: 0.98 }} data-cursor-action="DRAG" className="rotate-[-2deg] bg-[#FEF08A] px-4 py-3 text-left shadow-md">
          <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-amber-800">Canvas tip</span>
          <span className="mt-1 block font-handwriting text-lg text-slate-900">{moved ? "Nice. This case study is a canvas." : "Try dragging this note."}</span>
        </motion.div>
      </CanvasElement>
    </div>
  );
};
