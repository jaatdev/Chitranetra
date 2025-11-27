"use client";

import { cn } from "@/lib/utils";

interface LiquidCTAProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

/**
 * The Liquid Metal CTA - Step 5: The Gateway
 * A button forged from molten gold with flowing sheen and radioactive glow
 * For users who want to explore without committing to immediate analysis
 */
export const LiquidCTA = ({ children, className, onClick }: LiquidCTAProps) => {
    return (
        <button
            onClick={onClick}
            className={cn(
                // 1. Structure & Layout
                "group relative mt-6 overflow-hidden rounded-full px-8 py-4 md:px-10 md:py-4",
                "transition-all duration-300 hover:scale-105 active:scale-95",
                "w-full max-w-xs md:max-w-sm mx-auto", // Mobile full width, desktop constrained

                // 2. The Radioactive Glow (Base State)
                "shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)]",
                "hover:shadow-[0_0_40px_-10px_rgba(212,175,55,0.6)]",

                className
            )}
        >
            {/* 3. The Molten Background (The Alloy)
          Complex gradient: Pale Gold → Chitra Gold → Bronze
          Creates 3D volume effect with sky reflection and ground shadow
      */}
            <span
                className="absolute inset-0 bg-gradient-to-b from-yellow-200 via-chitra-gold to-yellow-700"
                style={{
                    background: 'linear-gradient(to bottom, #FDE68A 0%, #D4AF37 50%, #B45309 100%)'
                }}
            />

            {/* 4. The Sheen Animation (The Flow)
          A beam of light that travels across the gold surface
          Triggers on hover and auto-shimmers every 5s
      */}
            <span
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent 
                   transition-transform duration-1000 group-hover:translate-x-full
                   animate-shimmer"
            />

            {/* 5. The Content (The Anchor)
          Void black text for maximum contrast against gold
      */}
            <span className="relative flex items-center justify-center gap-2 font-bold uppercase tracking-wider text-chitra-void text-sm md:text-base">
                {children}
            </span>

            {/* 6. The Top Edge Highlight (3D detail)
          Subtle inner ring for that liquid metal sheen
      */}
            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20 pointer-events-none" />
        </button>
    );
};
