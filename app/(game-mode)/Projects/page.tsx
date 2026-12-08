"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ResetMissions from "@/app/_components/ResetMissons";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  ForkKnifeCrossed,
  GitForkIcon,
  Layers3,
} from "lucide-react";

import ProgressBar from "../../_components/ProgressBar";
import { useMissionStore } from "../../_store/Misson";

const projects = [
  {
    id: "foodino",
    title: "Foodino",
    subtitle: "Restaurant Ordering Website",
    description:
      "A responsive restaurant website with an interactive menu and shopping cart.",
    category: "Shop",
    status: "Live",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    icon: ForkKnifeCrossed,
    liveLink: "https://foodino.onrender.com/",
    githubLink: "https://github.com/faraz-rahimi/restaurant",
    accent: "from-orange-500/20 via-amber-500/10 to-transparent",
  },
];

const filters = ["All", "Shop"];

export default function Projects() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");

  const completed = useMissionStore((state) =>
    state.missions.some(
      (mission) => mission.id === "projects" && mission.completed,
    ),
  );

  const completeMission = useMissionStore((state) => state.completeMission);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const handleNextMission = () => {
    if (!completed) {
      completeMission("projects");
    }

    router.push("/Contact");
  };

  return (
    <main className="flex min-h-svh items-center justify-center px-4 pb-8 pt-28 sm:px-6 sm:pb-12 sm:pt-32 lg:px-8">
      <div className="w-full max-w-6xl">
        {/* Reset Progress */}
        <div className="mb-6 flex w-full justify-start">
          <ResetMissions />
        </div>

        {/* Page Heading */}
        <section className="mb-8 sm:mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary sm:text-sm">
            My Work
          </span>

          <div className="mt-3 flex flex-col justify-between gap-4 sm:mt-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Featured Projects<span className="text-primary">.</span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted sm:text-base">
                A collection of projects where I turn ideas into real web
                experiences.
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-xl border border-border bg-background/70 px-3 py-2 text-xs text-muted">
              <Layers3 size={15} className="text-primary" />
              <span>{projects.length} Projects</span>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-6 flex flex-wrap items-center gap-2 sm:mb-8">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`min-h-9 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                activeFilter === filter
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-background/50 text-muted hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </section>

        {/* Projects Grid */}
        <section
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          aria-live="polite"
        >
          {filteredProjects.map((project) => {
            const ProjectIcon = project.icon;

            return (
              <article
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-border bg-background/70 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
              >
                {/* Compact Project Preview */}
                <div
                  className={`relative flex aspect-16/7 items-center justify-center overflow-hidden border-b border-border bg-linear-to-br ${project.accent}`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

                  <div className="flex size-14 items-center justify-center rounded-xl border border-border bg-background/80 text-primary shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <ProjectIcon size={27} strokeWidth={1.5} />
                  </div>

                  <span className="absolute left-3 top-3 rounded-lg border border-border bg-background/80 px-2.5 py-1 text-[10px] font-semibold text-muted backdrop-blur-sm">
                    {project.category}
                  </span>

                  <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-[10px] font-semibold text-green-500">
                    <span className="size-1.5 rounded-full bg-green-500" />
                    {project.status}
                  </span>
                </div>

                {/* Project Information */}
                <div className="p-4">
                  <div>
                    <h2 className="text-lg font-bold text-foreground">
                      {project.title}
                    </h2>

                    <p className="mt-1 text-xs font-medium text-primary">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-xs leading-6 text-muted">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-border bg-muted/5 px-2 py-1 text-[10px] font-medium text-muted"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Project Links */}
                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4">
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      <GitForkIcon size={15} />
                      GitHub
                      <ExternalLink size={12} />
                    </a>

                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      Live Demo
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border px-4 py-12 text-center">
            <Layers3 size={28} className="mx-auto text-muted" />
            <p className="mt-3 text-sm font-semibold text-foreground">
              No projects found
            </p>
            <p className="mt-1 text-xs text-muted">
              Try selecting another category.
            </p>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="mt-8 flex flex-col-reverse gap-3 sm:mt-10 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => router.push("/Skills")}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-2 text-xs font-semibold text-muted transition-colors hover:bg-muted/10 hover:text-foreground sm:w-36"
          >
            <ArrowLeft size={15} />
            Previous
          </button>

          <button
            type="button"
            onClick={handleNextMission}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 sm:w-44"
          >
            {completed ? "Next Mission" : "Complete Mission"}
            {completed ? <ArrowRight size={15} /> : <Check size={15} />}
          </button>
        </div>
      </div>

      <ProgressBar />
    </main>
  );
}
