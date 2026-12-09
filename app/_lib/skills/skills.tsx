"use client";

import { useState } from "react";
import {
  Code2,
  Layers3,
  Palette,
  Workflow,
  Sparkles,
  Languages,
} from "lucide-react";

const skills = [
  {
    name: "HTML",
    category: "Frontend",
    level: "Excellent",
    description:
      "Building semantic, accessible, and well-structured web pages.",
    icon: Code2,
  },
  {
    name: "CSS",
    category: "Styling",
    level: "Excellent",
    description: "Creating responsive layouts, modern designs, and animations.",
    icon: Palette,
  },
  {
    name: "JavaScript",
    category: "Frontend",
    level: "Advanced",
    description:
      "Working with modern JavaScript, asynchronous programming, APIs, and advanced language concepts.",
    icon: Code2,
  },
  {
    name: "TypeScript",
    category: "Frontend",
    level: "Basic–Intermediate",
    description:
      "Using types, interfaces, unions, generics, and type narrowing in frontend projects.",
    icon: Code2,
  },
  {
    name: "React",
    category: "Frontend",
    level: "Intermediate",
    description:
      "Building reusable components and interactive interfaces with React hooks and state management.",
    icon: Workflow,
  },
  {
    name: "React Router",
    category: "Tools",
    level: "Intermediate",
    description:
      "Managing navigation, nested routes, and dynamic pages in React applications.",
    icon: Workflow,
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    level: "Advanced",
    description: "Building responsive interfaces using utility-first CSS.",
    icon: Palette,
  },
  {
    name: "Next.js",
    category: "Frameworks",
    level: "Beginner",
    description:
      "Learning the App Router, layouts, routing, and Server Components.",
    icon: Layers3,
  },
  {
    name: "Zustand",
    category: "Tools",
    level: "Intermediate",
    description:
      "Managing shared application state with a lightweight state management library.",
    icon: Workflow,
  },
  {
    name: "Git",
    category: "Tools",
    level: "Intermediate",
    description:
      "Using Git to track changes, manage branches, and work with code.",
    icon: Workflow,
  },
  {
    name: "English",
    category: "Other",
    level: "B1 (Intermediate)",
    description:
      "I can read technical documentation, understand tutorials, and communicate about development.",
    icon: Languages,
  },
];

const categories = [
  "All",
  "Frontend",
  "Styling",
  "Frameworks",
  "Tools",
  "Other",
];

export default function SkillsContent() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSkill, setActiveSkill] = useState("React");

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const selectedSkill =
    filteredSkills.find((skill) => skill.name === activeSkill) ??
    filteredSkills[0];

  const ActiveIcon = selectedSkill.icon;

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);

    const firstSkill =
      category === "All"
        ? skills[0]
        : skills.find((skill) => skill.category === category);

    if (firstSkill) {
      setActiveSkill(firstSkill.name);
    }
  };

  return (
    <div className="w-full">
      {/* Page Heading */}
      <header className="mb-8 flex flex-col gap-3 sm:mb-10">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          My Skills
        </span>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Technologies I Use.
        </h1>

        <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Here are the technologies and tools I use to build modern, responsive,
          and interactive web experiences.
        </p>
      </header>

      {/* Skills Content */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8">
        {/* Skills List */}
        <section className="min-w-0 rounded-2xl border border-border bg-background/70 p-4 shadow-lg sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                My Tech Stack
              </h2>

              <p className="mt-1 text-xs text-muted">Explore my technologies</p>
            </div>

            <Sparkles className="shrink-0 text-primary" size={20} />
          </div>

          {/* Categories */}
          <div className="mb-5 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={activeCategory === category}
                className={`min-h-10 rounded-lg border px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  activeCategory === category
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {filteredSkills.map((skill) => {
              const SkillIcon = skill.icon;
              const isActive = activeSkill === skill.name;

              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setActiveSkill(skill.name)}
                  aria-pressed={isActive}
                  className={`flex min-h-20 min-w-0 flex-col items-center justify-center gap-2 rounded-xl border p-3 text-center transition-all ${
                    isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-muted/5 text-muted hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  <SkillIcon size={20} />

                  <span className="text-xs font-medium">{skill.name}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-xs text-muted">
            {filteredSkills.length} technologies
          </p>
        </section>

        {/* Skill Details */}
        <section className="flex min-w-0 flex-col rounded-2xl border border-border bg-background/70 p-4 shadow-lg sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                Skill Explorer
              </h2>

              <p className="mt-1 text-xs text-muted">
                Interactive skill details
              </p>
            </div>

            <span className="flex shrink-0 items-center gap-2 text-xs text-green-500">
              <span className="size-2 animate-pulse rounded-full bg-green-500" />
              Live
            </span>
          </div>

          <div
            key={selectedSkill.name}
            className="flex flex-1 flex-col justify-center rounded-xl border border-border bg-muted/5 p-5 sm:p-7"
            aria-live="polite"
          >
            <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <ActiveIcon size={28} />
            </div>

            <span className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
              {selectedSkill.category}
            </span>

            <h3 className="break-words text-2xl font-bold text-foreground">
              {selectedSkill.name}
            </h3>

            <span className="mt-3 w-fit rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {selectedSkill.level}
            </span>

            <p className="mt-4 text-sm leading-7 text-muted">
              {selectedSkill.description}
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs text-muted">
              <span className="size-2 rounded-full bg-green-500" />
              Part of my development toolkit
            </div>
          </div>

          <p className="mt-4 text-xs text-muted">
            Select any skill to explore it.
          </p>
        </section>
      </div>
    </div>
  );
}
