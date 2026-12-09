import { notFound } from "next/navigation";
import ProjectModal from "@/app/_components/(modal)/ProjectModal";
import ProjectDetails from "@/app/_components/(modal)/ProjectDetails";
import { getProjectById } from "@/app/_lib/projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-svh px-4 pb-8 pt-28 sm:px-6 sm:pt-32">
      <ProjectModal>
        <ProjectDetails project={project} />
      </ProjectModal>
    </main>
  );
}
