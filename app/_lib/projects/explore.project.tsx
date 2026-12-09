"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GitForkIcon,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";

import { projects } from "../projects";

export default function ProjectsContent() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateCards = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(
      track.querySelectorAll<HTMLElement>("[data-project-card]"),
    );

    const center = track.scrollLeft + track.clientWidth / 2;

    let nearestIndex = 0;
    let nearestDistance = Infinity;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = cardCenter - center;

      const progress =
        1 - Math.min(Math.abs(distance) / (track.clientWidth * 0.8), 1);

      if (Math.abs(distance) < nearestDistance) {
        nearestDistance = Math.abs(distance);
        nearestIndex = index;
      }

      gsap.to(card, {
        y: 12 - progress * 12,
        scale: 0.96 + progress * 0.04,
        opacity: 0.7 + progress * 0.3,
        duration: 0.3,
        ease: "power2.out",
        overwrite: "auto",
      });
    });

    setActiveIndex(nearestIndex);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateCards();

    track.addEventListener("scroll", updateCards, { passive: true });
    window.addEventListener("resize", updateCards);

    return () => {
      track.removeEventListener("scroll", updateCards);
      window.removeEventListener("resize", updateCards);
      gsap.killTweensOf(track.querySelectorAll("[data-project-card]"));
    };
  }, [updateCards]);

  const navigate = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = track.querySelectorAll<HTMLElement>("[data-project-card]");

    const nextIndex = Math.max(
      0,
      Math.min(projects.length - 1, activeIndex + direction),
    );

    const target = cards[nextIndex];
    if (!target) return;

    track.scrollTo({
      left: target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="projects"
      className="w-full overflow-hidden bg-background py-8 text-foreground sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <header className="mb-7 text-center sm:mb-9">
          <span className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles size={14} />
            My Work
          </span>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Featured Projects
          </h2>

          <p className="mx-auto mt-2 max-w-lg text-xs leading-6 text-muted sm:text-sm">
            A collection of projects where I turn ideas into interactive and
            meaningful digital experiences.
          </p>
        </header>

        {/* Projects Slider */}
        <section className="relative">
          <div
            ref={trackRef}
            className="flex items-stretch gap-4 overflow-x-auto overflow-y-hidden px-2 pb-5 pt-3 sm:gap-6 sm:px-8"
            style={{
              scrollbarWidth: "none",
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {projects.map((project, index) => {
              const Icon = project.icon;

              return (
                <article
                  key={project.id}
                  data-project-card
                  className="relative w-[88vw] max-w-[760px] min-w-[88vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-border bg-card shadow-lg shadow-black/5 sm:w-[min(760px,85vw)] sm:min-w-[min(760px,85vw)] sm:rounded-3xl"
                >
                  {/* Accent */}
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent}`}
                  />

                  <div className="relative grid h-full grid-cols-1 gap-5 p-4 sm:grid-cols-[1fr_1fr] sm:gap-7 sm:p-6 md:p-7">
                    {/* Left Side */}
                    <div className="flex min-w-0 flex-col">
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                          <Icon size={23} />
                        </div>

                        <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-[11px] font-medium text-green-500">
                          {project.status}
                        </span>
                      </div>

                      <span className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                        {project.category}
                      </span>

                      <h3 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-xs font-medium text-muted sm:text-sm">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-xs leading-6 text-muted sm:text-sm">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="mt-5">
                        <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-foreground">
                          Technologies
                        </h4>

                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((technology) => (
                            <span
                              key={technology}
                              className="rounded-lg border border-border bg-background/70 px-2.5 py-1 text-[11px] font-medium text-muted"
                            >
                              {technology}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Side */}
                    <div className="flex min-w-0 flex-col border-t border-border/70 pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                      <div>
                        <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider">
                          Key Features
                        </h4>

                        <ul className="space-y-3">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-xs leading-5 text-muted"
                            >
                              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Links */}
                      <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-primary px-2 py-2 text-[11px] font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:opacity-90 sm:text-xs"
                          >
                            <ExternalLink size={14} />
                            Live Demo
                          </a>
                        )}

                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-border bg-background/70 px-2 py-2 text-[11px] font-semibold transition hover:border-primary/50 hover:text-primary sm:text-xs"
                          >
                            <GitForkIcon size={15} />
                            GitHub
                          </a>
                        )}
                      </div>

                      <p className="mt-4 text-right text-[10px] tracking-widest text-muted">
                        PROJECT {String(index + 1).padStart(2, "0")}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="mt-3 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => navigate(-1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    const track = trackRef.current;
                    const card = track?.querySelectorAll<HTMLElement>(
                      "[data-project-card]",
                    )[index];

                    if (!track || !card) return;

                    track.scrollTo({
                      left:
                        card.offsetLeft -
                        (track.clientWidth - card.offsetWidth) / 2,
                      behavior: "smooth",
                    });
                  }}
                  aria-label={`Go to project ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-7 bg-primary"
                      : "w-2 bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate(1)}
              disabled={activeIndex === projects.length - 1}
              aria-label="Next project"
              className="flex size-10 items-center justify-center rounded-full border border-border bg-card transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <p className="mt-4 text-center text-[11px] text-muted">
            Scroll horizontally or use the arrows to explore projects.
          </p>
        </section>
      </div>
    </section>
  );
}
