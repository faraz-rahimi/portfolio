import { ForkKnifeCrossed } from "lucide-react";

export const projects = [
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
    features: [
      "Responsive restaurant menu",
      "Shopping cart and order flow",
      "User authentication pages",
      "Persian and English language support",
    ],
  },
];

export type Project = (typeof projects)[number];

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id);
}
