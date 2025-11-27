"use client";

import { motion, useSpring } from "framer-motion";
import { useScrollContext } from "@/context/ScrollContext";
import { cn } from "@/lib/utils";

export const SushumnaSpine = () => {
    const { scrollProgress, currentSection } = useScrollContext();

    // Smooth out the raw scroll progress
    const smoothProgress = useSpring(scrollProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Determine Beam Color based on Section
    const getBeamColor = () => {
        switch (currentSection) {
            case "features": return "from-cyan-500 via-blue-500 to-transparent";
            case "pricing": return "from-chitra-gold via-yellow-500 to-transparent";
            default: return "from-white/50 via-slate-500 to-transparent";
        }
    };

    return (
        <div className="pointer-events-none fixed inset-0 z-0 flex justify-center">
            {/* 1. The Faint Guide Line (Always visible, ultra subtle) */}
            <div className="h-full w-px bg-white/5" />

            {/* 2. The Active Energy Beam */}
            <motion.div
                className={cn(
                    "absolute top-0 w-[2px] bg-gradient-to-b",
                    getBeamColor()
                )}
                style={{
                    height: "100%",
                    scaleY: smoothProgress,
                    transformOrigin: "top"
                }}
            />

            {/* 3. The "Head" of the laser (Glowing tip) */}
            {scrollProgress > 0.05 && (
                <motion.div
                    className="absolute h-32 w-[4px] blur-sm"
                    style={{
                        top: `${scrollProgress * 100}%`,
                        backgroundColor: currentSection === 'pricing' ? '#D4AF37' : '#38BDF8'
                    }}
                />
            )}
        </div>
    );
};
