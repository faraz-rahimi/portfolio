import { ExternalLink, GitForkIcon, Check, Layers3 } from "lucide-react";
import type { Project } from "../../_lib/projects";

type ProjectDetailsProps = {
  project: Project;
};

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  const ProjectIcon = project.icon;

  return (
    <div className="p-4 sm:p-5">
      {/* Preview */}
      <div
        className={`relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-border bg-linear-to-br sm:h-32 ${project.accent}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

        <div className="relative flex size-12 items-center justify-center rounded-xl border border-border bg-background/80 text-primary shadow-lg">
          <ProjectIcon size={25} strokeWidth={1.5} />
        </div>

        <span className="absolute left-2.5 top-2.5 rounded-md border border-border bg-background/80 px-2.5 py-1 text-[10px] font-semibold text-muted">
          {project.category}
        </span>

        <span className="absolute right-2.5 top-2.5 flex items-center gap-1.5 rounded-md border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-[10px] font-semibold text-green-500">
          <span className="size-1.5 rounded-full bg-green-500" />
          {project.status}
        </span>
      </div>

      {/* Heading */}
      <div className="mt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
          Project Details
        </p>

        <h2
          id="project-modal-title"
          className="mt-1.5 text-xl font-bold text-foreground sm:text-2xl"
        >
          {project.title}
          <span className="text-primary">.</span>
        </h2>

        <p className="mt-1 text-xs font-medium text-primary">
          {project.subtitle}
        </p>

        <p className="mt-3 text-xs leading-6 text-muted sm:text-sm">
          {project.description}
        </p>
      </div>

      {/* Technologies */}
      <section className="mt-5">
        <div className="mb-2 flex items-center gap-2">
          <Layers3 size={15} className="text-primary" />
          <h3 className="text-xs font-semibold text-foreground">
            Technologies
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-border bg-muted/5 px-2.5 py-1 text-[10px] font-medium text-muted"
            >
              {technology}
            </span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mt-5">
        <h3 className="mb-2 text-xs font-semibold text-foreground">
          Key Features
        </h3>

        <div className="grid gap-2 sm:grid-cols-2">
          {project.features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-2 text-xs text-muted"
            >
              <Check size={14} className="mt-0.5 shrink-0 text-primary" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
