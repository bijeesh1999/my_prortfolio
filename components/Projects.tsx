"use client";
import { useRef, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/lib/projects';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.project-card').forEach((card: any, i) => {
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    delay: i * 0.2
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="projects" ref={sectionRef} className="py-24 text-white">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 flex items-center gap-4">
                    <span className="w-12 h-0.5 bg-purple-500"></span>
                    Projects Worked
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project) => (
                        <Link href={`/projects/${project.id}`} key={project.id} className="block">
                            <div className="project-card group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 p-6 md:p-8 hover:border-zinc-600 transition-colors h-full">
                                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity`} />

                                <div className="relative z-10">
                                    <h3 className="text-xl text-gray-400 mb-2 font-medium tracking-wide">{project.category}</h3>
                                    <h4 className="text-3xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
                                        {project.title}
                                    </h4>
                                    <p className="text-gray-400 leading-relaxed mb-8">
                                        {project.description}
                                    </p>

                                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider group-hover:translate-x-2 transition-transform duration-300">
                                        View Details <span>→</span>
                                    </div>

                                    <div className="mt-8 pt-8 border-t border-zinc-800">
                                        <p className="text-sm text-gray-500 mb-2">Includes:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.subProjects.map(sub => (
                                                <span key={sub.id} className="text-xs px-2 py-1 rounded bg-zinc-800 text-zinc-300">
                                                    {sub.title}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
