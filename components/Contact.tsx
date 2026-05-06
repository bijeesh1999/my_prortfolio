"use client";

export default function Contact() {
    return (
        <section id="contact" className="py-24 text-center">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Let's Work Together</h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
                    Have a project in mind? I'd love to hear about it. Send me a message and let's create something amazing.
                </p>

                <a href="mailto:hello@example.com" className="inline-block bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-cyan-400 hover:scale-105 transition-all duration-300">
                    Get in Touch
                </a>

                <footer className="mt-24 text-gray-500 text-sm">
                    © {new Date().getFullYear()} Portfolio. All rights reserved.
                </footer>
            </div>
        </section>
    );
}
