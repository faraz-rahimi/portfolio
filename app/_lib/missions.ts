export type MissionId = "about" | "skills" | "projects" | "contact";

export const missions = [
  { id: "about", title: "About Me", route: "/About" },
  { id: "skills", title: "Skills", route: "/Skills" },
  { id: "projects", title: "Projects", route: "/Projects" },
  { id: "contact", title: "Contact", route: "/Contact" },
] as const satisfies readonly {
  id: MissionId;
  title: string;
  route: string;
}[];
