"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
};

const COLORS = [
  "#60a5fa",
  "#3b82f6",
  "#f472b6",
  "#ec4899",
  "#ffffff",
  "#86efac",
  "#34d399",
  "#a7f3d0",
];

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });

    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    let particles: Particle[] = [];
    let bounds = canvas.getBoundingClientRect();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const createParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 2 + 3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.45 + 0.2,
    });

    const resize = () => {
      const previousWidth = width;
      const previousHeight = height;

      bounds = canvas.getBoundingClientRect();

      width = bounds.width;
      height = bounds.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(160, Math.floor((width * height) / 6500));

      if (previousWidth && previousHeight) {
        const scaleX = width / previousWidth;
        const scaleY = height / previousHeight;

        particles.forEach((particle) => {
          particle.x *= scaleX;
          particle.y *= scaleY;
        });
      }

      if (particles.length > count) {
        particles.length = count;
      } else {
        while (particles.length < count) {
          particles.push(createParticle());
        }
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      bounds = canvas.getBoundingClientRect();

      mouseX = event.clientX - bounds.left;
      mouseY = event.clientY - bounds.top;
    };

    const resetPointer = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const handlePointerLeave = () => {
      resetPointer();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.shadowBlur = 5;

      particles.forEach((particle) => {
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distanceSquared = dx * dx + dy * dy;

        if (distanceSquared < 220 * 220 && distanceSquared > 1) {
          const distance = Math.sqrt(distanceSquared);
          const force = (220 - distance) / 220;

          particle.vx += (dx / distance) * force * 0.32;
          particle.vy += (dy / distance) * force * 0.32;
        }

        if (!reducedMotion) {
          particle.vx += (Math.random() - 0.5) * 0.018;
          particle.vy += (Math.random() - 0.5) * 0.018;

          particle.vx *= 0.975;
          particle.vy *= 0.975;

          particle.x += particle.vx;
          particle.y += particle.vy;

          if (particle.x < -10) particle.x = width + 10;
          if (particle.x > width + 10) particle.x = -10;
          if (particle.y < -10) particle.y = height + 10;
          if (particle.y > height + 10) particle.y = -10;
        }

        ctx.globalAlpha = particle.alpha;
        ctx.fillStyle = particle.color;
        ctx.shadowColor = particle.color;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };

    resize();
    render();

    if (!reducedMotion) {
      gsap.ticker.add(render);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("pointerup", resetPointer);
    window.addEventListener("pointercancel", resetPointer);

    return () => {
      gsap.ticker.remove(render);

      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("pointerup", resetPointer);
      window.removeEventListener("pointercancel", resetPointer);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />
  );
}
