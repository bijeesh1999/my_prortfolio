"use client";
import { useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";

export default function Modal({ children }: { children: React.ReactNode }) {
    const overlay = useRef<HTMLDivElement>(null);
    const wrapper = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const onDismiss = useCallback(() => {
        // Animate out
        const tl = gsap.timeline({
            onComplete: () => router.back()
        });

        tl.to(wrapper.current, {
            y: 100,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in"
        })
            .to(overlay.current, {
                opacity: 0,
                duration: 0.3
            }, "<");

    }, [router]);

    useEffect(() => {
        // Animate in
        const tl = gsap.timeline();

        tl.set(overlay.current, { opacity: 0 })
            .set(wrapper.current, { y: 100, opacity: 0 })
            .to(overlay.current, {
                opacity: 1,
                duration: 0.3,
                ease: "power2.out"
            })
            .to(wrapper.current, {
                y: 0,
                opacity: 1,
                duration: 0.4,
                ease: "back.out(1.2)"
            }, "-=0.1");

        // Lock body scroll
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const onClick = useCallback(
        (e: React.MouseEvent) => {
            if (e.target === overlay.current || e.target === wrapper.current) {
                if (onDismiss) onDismiss();
            }
        },
        [onDismiss, overlay, wrapper]
    );

    return (
        <div
            ref={overlay}
            className="fixed inset-0 z-50 mx-auto bg-black/80 backdrop-blur-sm p-0 sm:p-4 md:p-8 overflow-y-auto grid place-items-center"
            onClick={onClick}
        >
            <div
                ref={wrapper}
                className="w-full min-h-screen sm:min-h-0 max-w-5xl bg-zinc-900 border-x-0 sm:border border-zinc-800 rounded-none sm:rounded-2xl overflow-hidden shadow-2xl relative py-12 sm:py-0"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
                <button
                    onClick={onDismiss}
                    className="absolute top-4 right-4 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition-colors"
                >
                    ✕
                </button>
                {children}
            </div>
        </div>
    );
}
