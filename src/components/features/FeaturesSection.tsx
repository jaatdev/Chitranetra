"use client";

import { motion } from "framer-motion";
import { Eye, PenTool, Radio } from "lucide-react";
import { MonolithCard } from "./MonolithCard";
import { useEffect, useState } from "react";

// --- Visual Demos (Micro-Animations) ---

const DrishtiDemo = () => (
    <div className="flex items-end justify-center gap-1 h-20">
        {[...Array(12)].map((_, i) => (
            <motion.div
                key={i}
                className="w-2 bg-cyan-400/50 rounded-t-sm"
                animate={{
                    height: ["20%", "80%", "40%", "90%", "30%"],
                }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.1,
                    repeatType: "mirror",
                }}
            />
        ))}
    </div>
);

const SrijanDemo = () => {
    const text = "Generating viral script...";
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setDisplayedText(text.slice(0, index + 1));
            index = (index + 1) % (text.length + 10); // +10 for pause
        }, 150);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="font-mono text-chitra-gold text-sm">
            {displayedText}
            <span className="animate-pulse">|</span>
        </div>
    );
};

const SiddhiDemo = () => (
    <div className="relative w-32 h-32 rounded-full border border-purple-500/30 flex items-center justify-center">
        {/* Radar Sweep */}
        <div className="absolute inset-0 rounded-full animate-spin-slow bg-gradient-to-tr from-transparent via-purple-500/20 to-transparent"
            style={{ clipPath: "polygon(50% 50%, 100% 0, 100% 50%)" }}
        />
        {/* Blips */}
        <motion.div
            className="absolute w-2 h-2 bg-purple-400 rounded-full top-8 right-8"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
        <motion.div
            className="absolute w-2 h-2 bg-purple-400 rounded-full bottom-10 left-10"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        />
        {/* Center Crosshair */}
        <div className="w-full h-px bg-purple-500/20 absolute" />
        <div className="h-full w-px bg-purple-500/20 absolute" />
    </div>
);

// --- Main Section ---

export const FeaturesSection = () => {
    return (
        <section className="relative w-full bg-slate-950 pt-32 pb-32">
            {/* Phase 1: The Transition (The Fog Bank) */}
            <div className="absolute top-0 left-0 right-0 h-64 -mt-32 z-10 pointer-events-none">
                {/* Gradient Mask */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/80 to-transparent" />
                {/* Drifting Fog Noise */}
                <div className="absolute inset-0 opacity-10 bg-[url('/noise.svg')] animate-drift mix-blend-overlay" />
            </div>

            {/* Phase 4: The Data Cables (Background Layer) */}
            <div className="absolute inset-0 max-w-7xl mx-auto px-6 pointer-events-none hidden md:block">
                <div className="grid grid-cols-3 gap-8 h-full">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className="relative h-full border-l border-white/5 border-dashed">
                            {/* Data Pulse Animation */}
                            <div
                                className="absolute top-0 left-[-1px] w-px h-32 bg-gradient-to-b from-transparent via-white/50 to-transparent animate-scan"
                                style={{ animationDelay: `${i * 1.2}s`, animationDuration: '4s' }}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1: DRISHTI */}
                    <MonolithCard
                        title="Drishti"
                        desc="Decode Creator DNA. Analyze hooks, pacing, and retention patterns with AI vision."
                        icon={<Eye className="w-8 h-8" />}
                        colorHex="#38BDF8"
                        delay={0}
                        DemoComponent={<DrishtiDemo />}
                    />

                    {/* Card 2: SRIJAN */}
                    <MonolithCard
                        title="Srijan"
                        desc="Manifest Originality. Generate scripts that blend viral success with your unique voice."
                        icon={<PenTool className="w-8 h-8" />}
                        colorHex="#D4AF37"
                        delay={0.2}
                        DemoComponent={<SrijanDemo />}
                    />

                    {/* Card 3: SIDDHI */}
                    <MonolithCard
                        title="Siddhi"
                        desc="Predict The Future. See trends before they happen and ride the wave to mastery."
                        icon={<Radio className="w-8 h-8" />}
                        colorHex="#A855F7"
                        delay={0.4}
                        DemoComponent={<SiddhiDemo />}
                    />
                </div>
            </div>
        </section>
    );
};
