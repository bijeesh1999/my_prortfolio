import { projects } from "@/lib/projects";
import ProjectDetails from "@/components/ProjectDetails";
import Modal from "@/components/Modal";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return projects.map((project) => ({
        id: project.id,
    }));
}

export default async function ProjectModal({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const project = projects.find((p) => p.id === id);

    if (!project) {
        notFound();
    }

    return (
        <Modal>
            <ProjectDetails project={project} />
        </Modal>
    );
}
