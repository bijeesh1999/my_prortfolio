import { Project } from "@/lib/projects";

export default function ProjectDetails({ project }: { project: Project }) {
    return (
        <div className="bg-zinc-950 min-h-[60vh]">
            {/* Header */}
            <div className={`relative h-[50vh] min-h-[300px] md:h-80 overflow-hidden`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`} />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs md:text-sm text-white border border-white/20 mb-3 md:mb-4">
                        {project.category}
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-2 leading-tight">
                        {project.title}
                    </h1>
                </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 md:p-12 grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">

                {/* Main Info */}
                <div className="lg:col-span-1 space-y-8">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">About this Project</h3>
                        <p className="text-gray-400 leading-relaxed text-lg">
                            {project.description}
                        </p>
                    </div>
                </div>

                {/* Sub Projects List */}
                <div className="lg:col-span-2">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-6 md:mb-8 flex items-center gap-3">
                        <span className="w-6 md:w-8 h-0.5 bg-zinc-700"></span>
                        Sub-Projects & Components
                    </h3>

                    <div className="grid gap-4 md:gap-6">
                        {project.subProjects.map((sub, index) => (
                            <div
                                key={sub.id}
                                className="group p-4 sm:p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900 transition-all duration-300"
                            >
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 md:gap-4 mb-3 md:mb-4">
                                    <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                                        {sub.title}
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {sub.techStack.map((tech, index) => (
                                            <span key={index} className="text-xs font-mono px-2 py-1 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-gray-400">
                                    {sub.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
