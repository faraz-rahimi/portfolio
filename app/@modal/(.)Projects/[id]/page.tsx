import { notFound } from "next/navigation";
import ProjectModal from "@/app/_components/(modal)/ProjectModal";
import ProjectDetails from "@/app/_components/(modal)/ProjectDetails";
import { getProjectById } from "@/app/_lib/projects";

export default async function ProjectModalPage({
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
    <ProjectModal>
      <ProjectDetails project={project} />
    </ProjectModal>
  );
}
