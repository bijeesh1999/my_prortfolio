import { projects } from "@/lib/projects";
import ProjectDetails from "@/components/ProjectDetails";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return projects.map((project) => ({
        id: project.id,
    }));
}

export default async function ProjectPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    // Await params specifically if utilizing dynamic routing where params is a Promise
    const { id } = await params;
    const project = projects.find((p) => p.id === id);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen pt-24">
            <ProjectDetails project={project} />
            <div className="container mx-auto px-6 py-8">
                <a href="/#projects" className="text-gray-400 hover:text-white transition-colors">
                    ← Back to Projects
                </a>
            </div>
        </main>
    );
}
