import React, { useLayoutEffect, useRef } from "react";
import { ToolLogos } from "../components/ui/ToolLogos";

export const TechStack: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    // On a cold load the browser resolves #stack before the animated page has
    // its final height, which leaves visitors stranded in the hero. Re-apply
    // the deep link after layout so the scroll scene reliably starts at frame 0.
    if (window.location.hash !== "#stack") return;
    const align = () => sectionRef.current?.scrollIntoView({ block: "start" });
    const firstFrame = window.requestAnimationFrame(align);
    // Hero fonts, imagery, and entrance choreography settle asynchronously.
    // Re-align through that short window so their layout cannot pull the hash
    // target back toward the top of the page.
    const settleTimers = [120, 480, 1100].map((delay) =>
      window.setTimeout(align, delay)
    );
    return () => {
      window.cancelAnimationFrame(firstFrame);
      settleTimers.forEach(window.clearTimeout);
    };
  }, []);

  return (
    <section ref={sectionRef} id="stack" className="relative -mt-2 mb-6 sm:-mt-6 sm:mb-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto select-none overflow-visible">
      <ToolLogos />
    </section>
  );
};
