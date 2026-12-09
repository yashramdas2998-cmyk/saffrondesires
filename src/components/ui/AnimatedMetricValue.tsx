import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export const AnimatedMetricValue: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.8 });
  const reducedMotion = useReducedMotion();
  const match = value.match(/-?\d+(?:\.\d+)?/);
  const matchedText = match?.[0] ?? null;
  const target = match ? Number(match[0]) : null;
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || target === null || reducedMotion || target === 0) {
      if (isInView) setDisplay(value);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 720;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target % 1 === 0 ? Math.round(target * eased) : Number((target * eased).toFixed(1));
      setDisplay(value.replace(matchedText!, String(current)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, matchedText, reducedMotion, target, value]);

  return <span ref={ref}>{display}</span>;
};
