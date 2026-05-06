"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import skills from "../json/skill.json"

gsap.registerPlugin(ScrollTrigger);

// const skills = [
//     "React", "Next.js", "TypeScript", "Tailwind CSS",
//     "GSAP", "Three.js", "Node.js", "GraphQL",
//     "PostgreSQL", "AWS", "Figma", "Git",
//     "Docker", "Kubernetes", "Redis", "MongoDB",
//     "Python", "Django", "FastAPI", "TensorFlow",
//     "Rust", "WebAssembly", "CI/CD", "Jest"
// ];

export default function Skills() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Initial Reveal Animation
            gsap.from(".skill-item", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.05,
                ease: "power2.out",
                onComplete: () => {
                    // 2. Start Floating Animation after reveal
                    gsap.to(".skill-item", {
                        y: "-=10", // Move up 10px
                        duration: 1.5,
                        repeat: -1, // Infinite repeat
                        yoyo: true, // Go back down
                        ease: "sine.inOut", // Smooth sine wave
                        stagger: {
                            amount: 2, // Spread start times across 2 seconds
                            from: "random" // Randomize start order
                        }
                    });
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="skills" ref={sectionRef} className="py-24 text-white relative z-10">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 flex items-center gap-4">
                    <span className="w-12 h-0.5 bg-green-500"></span>
                    Technical Skills
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="skill-item bg-zinc-900 border border-zinc-800 rounded-lg p-6
                 flex flex-col items-center justify-start
                 hover:border-white hover:bg-zinc-800
                 transition-colors duration-300 group"
                        >
                            {/* Skill Icon */}
                            <img
                                src={skill?.icon}
                                alt="Company Logo"
                                className="w-5 h-5"
                            />

                            {/* Skill Name */}
                            <span className="text-gray-300 font-medium tracking-wide text-center
                       group-hover:text-white
                       group-hover:drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]">
                                {skill.skill}
                            </span>
                            {/* 3. Experience/Index */}
                            <div>{skill?.experiance}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
