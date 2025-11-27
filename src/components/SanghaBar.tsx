"use client";

import { motion } from "framer-motion";
import { Youtube, Instagram, Twitter } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The Sangha Bar - Step 6: The Trust Stack
 * A holographic footer showing social proof through creator avatars and platform ecosystem
 * Anchors the ethereal hero section to the ground of reality
 */

// Placeholder avatar gradients (replace with real images later)
const creators = [
    { id: 1, gradient: "from-purple-500 to-pink-500" },
    { id: 2, gradient: "from-blue-500 to-cyan-500" },
    { id: 3, gradient: "from-green-500 to-emerald-500" },
    { id: 4, gradient: "from-orange-500 to-red-500" },
    { id: 5, gradient: "from-yellow-500 to-amber-500" },
];

export const SanghaBar = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }} // Arrives LAST
            className="absolute bottom-0 left-0 right-0 z-30 w-full border-t border-white/5 bg-chitra-void/50 backdrop-blur-sm"
        >
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-4 md:flex-row md:py-6">

                {/* 1. The Avatar Pile (Left) - The Heroes */}
                <div className="group flex items-center">
                    <div className="flex -space-x-3">
                        {creators.map((creator, i) => (
                            <div
                                key={creator.id}
                                className={cn(
                                    "relative h-10 w-10 overflow-hidden rounded-full border-2 border-chitra-void",
                                    "transition-all duration-300 group-hover:scale-110",
                                    "grayscale group-hover:grayscale-0" // The Color Burst
                                )}
                                style={{ zIndex: 5 - i }} // Stack order
                            >
                                {/* Placeholder gradient - replace with actual images */}
                                <div className={cn("h-full w-full bg-gradient-to-br", creator.gradient)} />
                            </div>
                        ))}
                    </div>
                    <div className="ml-4 flex flex-col">
                        <span className="font-bold text-white text-sm md:text-base">10,000+</span>
                        <span className="text-xs text-slate-400">Creators Joined</span>
                    </div>
                </div>

                {/* 2. The Verdict (Center) - Hidden on mobile */}
                <div className="hidden text-sm text-slate-500 md:block italic">
                    "The most advanced creator AI in India."
                </div>

                {/* 3. The Ecosystem (Right) - Platform Sigils */}
                <div className="flex items-center gap-4 md:gap-6">
                    <span className="text-xs font-medium uppercase tracking-widest text-white/20">
                        Works With
                    </span>
                    <div className="flex gap-4 text-white/30">
                        <Youtube
                            className="h-5 w-5 transition-all cursor-pointer hover:text-[#FF0000] hover:drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]"
                            aria-label="YouTube"
                        />
                        <Instagram
                            className="h-5 w-5 transition-all cursor-pointer hover:text-[#E1306C] hover:drop-shadow-[0_0_10px_rgba(225,48,108,0.5)]"
                            aria-label="Instagram"
                        />
                        <Twitter
                            className="h-5 w-5 transition-all cursor-pointer hover:text-[#1DA1F2] hover:drop-shadow-[0_0_10px_rgba(29,161,242,0.5)]"
                            aria-label="Twitter"
                        />
                    </div>
                </div>

            </div>

            {/* The Separator - The Laser Horizon */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </motion.div>
    );
};
