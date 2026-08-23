import { useState, useEffect } from 'react';

export interface ScrollData {
  scrollY: number;
  progress: number;
  direction: 'up' | 'down';
  velocity: number;
}

export const useScrollProgress = (): ScrollData => {
  const [scrollData, setScrollData] = useState<ScrollData>({
    scrollY: 0,
    progress: 0,
    direction: 'down',
    velocity: 0,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const now = performance.now();
      const dt = Math.max(now - lastTime, 1);
      const dy = currentScrollY - lastScrollY;
      const velocity = Math.abs(dy / dt);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? Math.min(Math.max(currentScrollY / totalHeight, 0), 1) : 0;

      setScrollData({
        scrollY: currentScrollY,
        progress,
        direction: currentScrollY > lastScrollY ? 'down' : 'up',
        velocity,
      });

      lastScrollY = currentScrollY;
      lastTime = now;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollData;
};
