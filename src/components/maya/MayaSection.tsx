"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

export const MayaSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Mouse Tracking Logic
    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const { left, top } = containerRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
    };

    // The "Truth" Content (Gold & Clear)
    const TruthLayer = () => (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h2 className="font-clash text-4xl md:text-7xl font-bold text-chitra-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.5)]">
                CLARITY IS POWER.
            </h2>
            <p className="mt-6 max-w-2xl font-inter text-base md:text-lg text-wisdom-white">
                Chitranetra removes the noise. <br className="hidden md:block" />
                See the matrix. Seize the algorithm.
            </p>
        </div>
    );

    // The "Maya" Content (Glitch & Noise)
    const GlitchLayer = () => (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-void-black pointer-events-none px-6">
            {/* Glitch Noise Overlay */}
            <div className="absolute inset-0 opacity-20 bg-[url('/noise.svg')] mix-blend-overlay animate-drift" />

            {/* Distorted Text */}
            <h2 className="font-clash text-4xl md:text-7xl font-bold text-slate-800 blur-[2px] animate-pulse">
                ALGORITHM HELL.
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-4 opacity-30 font-mono text-xs md:text-sm text-red-500/50">
                <span>ERR_NO_VIEWS</span>
                <span>// WRITERS_BLOCK</span>
                <span>404_GROWTH_NOT_FOUND</span>
                <span>COPY_CAT_DETECTED</span>
            </div>
        </div>
    );

    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="relative h-[60vh] w-full overflow-hidden bg-void-black cursor-crosshair"
        >
            {/* Layer 1: The Glitch (Visible by default) */}
            <GlitchLayer />

            {/* Layer 2: The Truth (Revealed by Mask) */}
            <motion.div
                className="absolute inset-0 z-30"
                style={{
                    maskImage: useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, black 100%, transparent 0%)`,
                    WebkitMaskImage: useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, black 100%, transparent 0%)`,
                }}
            >
                <TruthLayer />
            </motion.div>

            {/* The Lens Border (Visual indicator) */}
            <motion.div
                className="pointer-events-none absolute z-40 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-chitra-gold/30 opacity-50 backdrop-blur-[1px]"
                style={{ left: mouseX, top: mouseY }}
            />
        </section>
    );
};
