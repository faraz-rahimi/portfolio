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
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    let particles: Particle[] = [];
    let bounds = canvas.getBoundingClientRect();

    const resize = () => {
      bounds = canvas.getBoundingClientRect();

      width = bounds.width;
      height = bounds.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(160, Math.floor((width * height) / 6500));

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 1 + 2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        alpha: Math.random() * 0.45 + 0.2,
      }));
    };

    const handleMouseMove = (event: MouseEvent) => {
      bounds = canvas.getBoundingClientRect();
      mouseX = event.clientX - bounds.left;
      mouseY = event.clientY - bounds.top;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 220 && distance > 1) {
          const force = (220 - distance) / 220;

          particle.vx += (dx / distance) * force * 0.32;
          particle.vy += (dy / distance) * force * 0.32;
        }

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

        ctx.globalAlpha = particle.alpha;
        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 5;
        ctx.shadowColor = particle.color;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 3;
      ctx.shadowBlur = 0;
    };

    resize();

    gsap.ticker.add(render);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      gsap.ticker.remove(render);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />
  );
}
