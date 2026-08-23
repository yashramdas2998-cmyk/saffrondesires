import React, { useEffect, useRef } from "react";
import { useMousePosition } from "../../hooks/useMousePosition";
import { useReducedMotion } from "../../hooks/useReducedMotion";

interface GridBackgroundProps {
  gridSize?: number;
  className?: string;
}

export const GridBackground: React.FC<GridBackgroundProps> = ({
  gridSize = 14,
  className = "",
}) => {
  const mouse = useMousePosition();
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    // Smooth interpolated position and opacity
    let curX = mouse.isInsideWindow ? mouse.x : -500;
    let curY = mouse.isInsideWindow ? mouse.y : -500;
    let currentAlpha = 0;

    // Radius of the spotlight circle mask (increased slightly to 145px)
    const SPOTLIGHT_RADIUS = 145;

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const targetAlpha = !reducedMotion && mouse.isInsideWindow ? 1 : 0;
      currentAlpha += (targetAlpha - currentAlpha) * 0.12;

      if (mouse.isInsideWindow) {
        curX += (mouse.x - curX) * 0.22;
        curY += (mouse.y - curY) * 0.22;
      }

      // Render dots only when hover spotlight is visible
      if (currentAlpha > 0.01 && curX > -SPOTLIGHT_RADIUS && curY > -SPOTLIGHT_RADIUS) {
        const startGridX = Math.floor((curX - SPOTLIGHT_RADIUS) / gridSize) * gridSize;
        const endGridX = Math.ceil((curX + SPOTLIGHT_RADIUS) / gridSize) * gridSize;
        const startGridY = Math.floor((curY - SPOTLIGHT_RADIUS) / gridSize) * gridSize;
        const endGridY = Math.ceil((curY + SPOTLIGHT_RADIUS) / gridSize) * gridSize;

        for (let gx = startGridX; gx <= endGridX; gx += gridSize) {
          for (let gy = startGridY; gy <= endGridY; gy += gridSize) {
            const dist = Math.hypot(gx - curX, gy - curY);

            if (dist < SPOTLIGHT_RADIUS) {
              // Smooth cosine radial gradient falloff (1.0 at center -> 0.0 at perimeter)
              const normDist = dist / SPOTLIGHT_RADIUS;
              const gradientFactor = Math.pow(Math.cos((normDist * Math.PI) / 2), 2);
              const intensity = gradientFactor * currentAlpha;

              if (intensity > 0.01) {
                // Crisp 1.0px Figma/Stitch dot
                ctx.fillStyle = `rgba(15, 23, 42, ${intensity * 0.38})`;
                ctx.beginPath();
                ctx.arc(gx, gy, 1.0, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }
        }
      }

      animFrame = requestAnimationFrame(loop);
    };

    animFrame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrame);
    };
  }, [mouse.x, mouse.y, mouse.isInsideWindow, reducedMotion, gridSize]);

  return (
    <canvas
      ref={canvasRef}
      className={["fixed inset-0 pointer-events-none z-0", className].filter(Boolean).join(" ")}
    />
  );
};
