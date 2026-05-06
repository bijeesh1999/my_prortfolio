"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import createGlobe from 'cobe';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let phi = 0;

        if (!canvasRef.current) return;

        const globe = createGlobe(canvasRef.current, {
            devicePixelRatio: 2,
            width: 600 * 2,
            height: 600 * 2,
            phi: 0,
            theta: 0,
            dark: 1,
            diffuse: 1.2,
            mapSamples: 16000,
            mapBrightness: 6,
            baseColor: [0.3, 0.3, 0.3],
            markerColor: [0.1, 0.8, 1],
            glowColor: [0.1, 0.1, 0.1],
            markers: [
                // Example: San Francisco
                { location: [37.7595, -122.4367], size: 0.03 },
                // Example: New York
                { location: [40.7128, -74.0060], size: 0.03 }
            ],
            onRender: (state) => {
                // Called on every animation frame.
                // `state` will be an empty object, return updated params.
                state.phi = phi;
                phi += 0.01;
            },
        });

        return () => {
            globe.destroy();
        };
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(contentRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
                x: -50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(canvasRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                scale: 0.5,
                opacity: 0,
                duration: 1.5,
                ease: "back.out(1.7)"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={sectionRef} className="py-24 text-white overflow-hidden ">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                <div ref={contentRef} className="order-2 md:order-1">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 flex items-center gap-4">
                        <span className="w-12 h-0.5 bg-cyan-400"></span>
                        About Me
                    </h2>
                    <p className="text-xl text-gray-400 leading-relaxed mb-6">

                        I am a results-driven
                        <span className="primaryText">Full Stack Developer </span>
                        specializing in the
                        <span className="primaryText">
                            MERN stack (MongoDB, Express.js, React, Node.js){" "}
                        </span>
                        with proficiency in
                        <span className="primaryText"> PostgreSQL</span>. <br />I am a
                        dedicated Full Stack MERN Developer with
                        <span className="primaryText">1.3 years of experience </span>
                        at <span className="company">Stackmod</span>, specializing in
                        building dynamic and scalable web applications and worked on{" "}
                        <span className="primaryText">
                            two high-impact industry-level solutions.{" "}
                        </span>
                        <br /> My comprehensive foundation was established at{" "}
                        <span className="primaryText">
                            <span className="internship"> Stackup</span>
                            Learning Hub
                        </span>
                        , where I successfully delivered numerous projects.
                        <br />I focus on performance and clean code, transforming complex
                        requirements into seamless, end-to-end digital products. I thrive on
                        solving difficult technical problems and am ready to contribute my
                        skills to innovative development teams.
                        I specialize in building intelligent applications that solve real-world problems.
                        From computer vision to natural language processing, I love exploring the frontiers of AI.
                    </p>
                </div>

                <div className="order-1 md:order-2 flex justify-center items-center h-[600px] w-full relative">
                    <canvas
                        ref={canvasRef}
                        style={{ width: 600, height: 600, maxWidth: "100%", aspectRatio: "1" }}
                    />
                </div>

            </div>
        </section>
    );
}
