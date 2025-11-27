"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useHeroContext } from "./HeroInteractionLayer";

/**
 * The Prism Input - Step 4: The Immediate Hook
 * A capsule-shaped input that acts as a portal to the universe
 * Type a channel name and the cosmos bends to analyze it
 */
export const VisionInput = () => {
    const [isFocused, setIsFocused] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const { setIsTyping } = useHeroContext();

    // 1. The Ghost Writer Logic - Animated Placeholder
    const placeholders = [
        "Analyze Technical Guruji...",
        "Analyze Dhruv Rathee...",
        "Analyze CarryMinati...",
        "Analyze Your Channel..."
    ];
    const [currentPlaceholder, setCurrentPlaceholder] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentPlaceholder((prev) => (prev + 1) % placeholders.length);
        }, 3000); // Change every 3 seconds
        return () => clearInterval(interval);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            console.log("Analyzing:", inputValue);
            // TODO: Trigger analysis
        }
    };

    const handleFocus = () => {
        setIsFocused(true);
        setIsTyping(true);
    };

    const handleBlur = () => {
        setIsFocused(false);
        setIsTyping(false);
    };

    return (
        <form onSubmit={handleSubmit} className="relative mx-auto mt-10 max-w-2xl w-full px-6">
            {/* 2. The Container (The Prism) */}
            <div
                className={cn(
                    "relative flex h-16 md:h-16 w-full items-center overflow-hidden rounded-full border transition-all duration-300",
                    "bg-white/5 backdrop-blur-md", // Glass Material
                    isFocused
                        ? "border-chitra-gold/50 bg-white/10 shadow-[0_0_30px_-5px_rgba(212,175,55,0.3)]" // Force Field Active
                        : "border-white/10 shadow-2xl shadow-black/40 hover:border-white/20" // Default State
                )}
            >
                {/* 3. The Icon (Left Side Decor) */}
                <div className="pl-5 md:pl-6 text-chitra-gold flex-shrink-0">
                    <Sparkles className="h-5 w-5 animate-pulse" />
                </div>

                {/* 4. The Actual Input (Invisible Style) */}
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="h-full flex-1 bg-transparent px-3 md:px-4 text-base md:text-lg text-wisdom-white placeholder-transparent focus:outline-none"
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    autoComplete="off"
                    data-lpignore="true"
                    aria-label="Channel name input"
                />

                {/* 5. The Animated Placeholder (Absolute Positioned) */}
                <AnimatePresence mode="wait">
                    {!isFocused && inputValue === "" && ( // Hide when typing starts
                        <motion.span
                            key={currentPlaceholder}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="pointer-events-none absolute left-12 md:left-14 text-base md:text-lg text-slate-400/80"
                        >
                            {placeholders[currentPlaceholder]}
                        </motion.span>
                    )}
                </AnimatePresence>

                {/* 6. The Photon Button (Right Side) */}
                <button
                    type="submit"
                    aria-label="Start Analysis"
                    className="absolute right-2 top-2 bottom-2 aspect-square rounded-full bg-gradient-to-br from-wisdom-white to-chitra-gold flex items-center justify-center transition-transform hover:scale-105 active:scale-95 group flex-shrink-0"
                >
                    <ArrowRight className="h-5 w-5 md:h-6 md:w-6 text-chitra-void transition-transform group-hover:-rotate-45 duration-300" />
                </button>
            </div>

            {/* Optional: Status message area */}
            {inputValue && (
                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-sm text-slate-400 mt-3"
                >
                    Press Enter or click the button to analyze
                </motion.p>
            )}
        </form>
    );
};
