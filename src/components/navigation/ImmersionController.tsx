"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Minimize2 } from "lucide-react";
import { useFullscreen } from "@/hooks/useFullscreen";
import { cn } from "@/lib/utils";

export const ImmersionController = () => {
    const { isFullscreen, toggleFullscreen } = useFullscreen();

    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        console.log("[ImmersionController] Button clicked! Current fullscreen state:", isFullscreen);
        toggleFullscreen();
    };

    console.log("[ImmersionController] Rendering. Fullscreen state:", isFullscreen);

    return (
        <div className="fixed bottom-8 left-8 z-50 hidden md:block">
            <motion.button
                onClick={handleClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                    "group relative flex items-center gap-3 overflow-hidden rounded-full border px-4 py-3 backdrop-blur-xl transition-all duration-500",
                    isFullscreen
                        ? "border-chitra-gold/50 bg-black/80 shadow-[0_0_30px_-5px_rgba(212,175,55,0.3)]"
                        : "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10"
                )}
                style={{ cursor: 'pointer' }}
            >
                {/* 1. The Icon Swap */}
                <div className="relative z-10 text-white transition-colors group-hover:text-chitra-gold">
                    <AnimatePresence mode="wait">
                        {isFullscreen ? (
                            <motion.div
                                key="exit"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Minimize2 className="h-5 w-5" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="enter"
                                initial={{ rotate: 90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: -90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Maximize2 className="h-5 w-5" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* 2. The Text (Expands on hover) */}
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    whileHover={{ width: "auto", opacity: 1 }}
                    className="overflow-hidden"
                >
                    <span className="whitespace-nowrap text-xs font-bold uppercase tracking-widest text-slate-300 transition-colors group-hover:text-white pl-2 pr-1">
                        {isFullscreen ? "Eject Reality" : "Enter Void"}
                    </span>
                </motion.div>

                {/* 3. The Scanning Line (Visual Flair) */}
                {!isFullscreen && (
                    <motion.div
                        className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                )}

                {/* 4. The Gold Pulse (God Mode) */}
                <div className="absolute inset-0 rounded-full border border-chitra-gold opacity-0 transition-opacity duration-500 group-hover:opacity-20 pointer-events-none" />
            </motion.button>

            {/* 5. The Label (Tooltip Style) */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-mono text-slate-600 opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none">
                F11_OVERRIDE
            </div>
        </div>
    );
};
