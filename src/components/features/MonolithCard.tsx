"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MonolithCardProps {
    title: string;
    desc: string;
    icon: ReactNode;
    colorHex: string;
    delay?: number;
    DemoComponent: ReactNode;
}

export const MonolithCard = ({ title, desc, icon, colorHex, delay = 0, DemoComponent }: MonolithCardProps) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Spring physics for smooth spotlight movement
    const springX = useSpring(mouseX, { stiffness: 500, damping: 100 });
    const springY = useSpring(mouseY, { stiffness: 500, damping: 100 });

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            className="group relative h-[600px] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition-transform duration-500 hover:-translate-y-2"
            onMouseMove={handleMouseMove}
        >
            {/* 1. The Inner Spotlight (God Mode Interaction) */}
            <motion.div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              650px circle at ${springX}px ${springY}px,
              ${colorHex}15,
              transparent 80%
            )
          `,
                }}
            />

            {/* 2. The Tech Texture (Circuitry Overlay) */}
            <div
                className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
                style={{ backgroundImage: "url('/grid-pattern.svg')" }}
            />

            {/* 3. The Content Layer */}
            <div className="relative flex h-full flex-col justify-between p-8">
                <div className="space-y-6">
                    {/* Animated Icon Container */}
                    <div
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 backdrop-blur-md transition-all duration-300 group-hover:scale-110"
                        style={{ boxShadow: `0 0 20px -5px ${colorHex}20` }}
                    >
                        <div className="text-white/80 group-hover:text-white transition-colors">
                            {icon}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h3
                            className="font-clash text-3xl font-semibold text-white transition-all duration-300"
                            style={{ textShadow: `0 0 0px ${colorHex}` }} // Base state
                        >
                            <span className="group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/80"
                                style={{ textShadow: `0 0 20px ${colorHex}80` }} // Bloom on hover
                            >
                                {title}
                            </span>
                        </h3>
                        <p className="text-slate-400 leading-relaxed">{desc}</p>
                    </div>
                </div>

                {/* 4. The Visual Demo Area (Micro-Animations) */}
                <div className="relative h-48 w-full overflow-hidden rounded-xl border border-white/5 bg-black/20 p-4 backdrop-blur-md">
                    {/* Scanline Effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scan" />

                    {/* The Actual Demo */}
                    <div className="relative z-10 h-full w-full flex items-center justify-center">
                        {DemoComponent}
                    </div>
                </div>
            </div>

            {/* 5. The Data Cable Connection Point (Top) */}
            <div className="absolute left-1/2 top-0 h-1 w-px -translate-x-1/2 bg-gradient-to-b from-white/50 to-transparent">
                {/* The Pulse Arrival Flash */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-white blur-[2px] opacity-0 animate-pulse-arrival" />
            </div>
        </motion.div>
    );
};
