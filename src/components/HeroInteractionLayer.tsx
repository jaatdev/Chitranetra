"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { HolographicEye } from "./HolographicEye";

/**
 * HeroInteractionLayer
 * Manages the state shared between the Holographic Eye and the Input.
 * When the user focuses on the input, the Eye enters "Focus Mode".
 */

const HeroContext = createContext<{
    isTyping: boolean;
    setIsTyping: (typing: boolean) => void;
}>({
    isTyping: false,
    setIsTyping: () => { },
});

export const useHeroContext = () => useContext(HeroContext);

export const HeroInteractionLayer = ({ children }: { children: ReactNode }) => {
    const [isTyping, setIsTyping] = useState(false);

    return (
        <HeroContext.Provider value={{ isTyping, setIsTyping }}>
            <div className="relative min-h-screen w-full">
                {/* Layer 1: The Gyroscopic Sentinel (Background Artifact) */}
                <HolographicEye isTyping={isTyping} />

                {/* Content Layer (Foreground) */}
                <div className="relative z-10">
                    {children}
                </div>
            </div>
        </HeroContext.Provider>
    );
};
