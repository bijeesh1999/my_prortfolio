"use client";
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

export default function Hero() {
    const textRef = useRef<HTMLHeadingElement>(null);
    const subTextRef = useRef<HTMLParagraphElement>(null);
    const heroRef = useRef<HTMLElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

            tl.from(imageRef.current, {
                scale: 0,
                opacity: 0,
                duration: 1.5,
                ease: "elastic.out(1, 0.5)"
            })
                .from(textRef.current, {
                    y: 100,
                    opacity: 0,
                    duration: 1.5
                }, "-=1")
                .from(subTextRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 1
                }, "-=1");

            // Continuous floating animation for image
            gsap.to(imageRef.current, {
                y: 20,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} className="h-screen flex items-center justify-center overflow-hidden relative">
            <div className="z-10 flex flex-col items-center justify-center px-4 relative">

                {/* Profile Picture Block */}
                <div ref={imageRef} className="mb-8 relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full blur opacity-50 group-hover:opacity-100 transition duration-500 animate-pulse"></div>
                    <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-zinc-900 shadow-2xl">
                        <Image
                            src="/my_profile.jpg"
                            alt="Profile"
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>

                <h1 ref={textRef} className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-5 relative text-center">
                    BIJEESH B <br />
                    <span className="text-transparent text-3xl md:text-5xl bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
                        FULL STACK DEVELOPER
                    </span>
                </h1>
                <p ref={subTextRef} className="text-gray-400 text-xl md:text-2xl tracking-wide max-w-2xl mx-auto text-center">
                    Designing the future with neural networks and code.
                </p>
            </div>
        </section>
    );
}
