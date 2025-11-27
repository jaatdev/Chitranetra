"use client";

import { cn } from "@/lib/utils";

/**
 * The Gyroscopic Sentinel - CSS Enhanced Version
 * A pure CSS implementation of the "Liquid Sacred Geometry" concept.
 * Replaces the WebGL version for maximum stability while maintaining the "Universe's Best" aesthetic.
 * 
 * Features:
 * - Gyroscopic Rotation: Multiple nested rings rotating on different axes
 * - Liquid Core: Pulsing gradient sphere with blur effects
 * - Focus Mode: Reacts to 'isTyping' prop by slowing rotation and intensifying the core
 */

export const HolographicEye = ({ isTyping = false }: { isTyping?: boolean }) => {
    return (
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
            {/* 
                Focus Mode Logic:
                - Rotation slows down (duration increases)
                - Pulse speeds up (duration decreases)
                - Opacity/Glow increases
            */}
            <div
                className={cn(
                    "relative w-96 h-96 transition-all duration-1000 ease-out",
                    isTyping ? "scale-110 opacity-100" : "scale-100 opacity-60"
                )}
            >
                {/* LAYER 1: The Gyroscopic Shell (Sacred Geometry) */}
                {/* Outer Ring - Y-Axis Spin */}
                <div
                    className="absolute inset-0 animate-spin-slow"
                    style={{ animationDuration: isTyping ? '60s' : '10s' }} // Slows down when thinking
                >
                    <div className="absolute inset-8 rounded-full border-2 border-chitra-gold/40 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                        style={{
                            transform: 'rotateX(60deg) rotateY(30deg)',
                            transformStyle: 'preserve-3d'
                        }}
                    />
                </div>

                {/* Middle Ring - Counter Rotation */}
                <div
                    className="absolute inset-0 animate-spin-reverse"
                    style={{ animationDuration: isTyping ? '40s' : '15s' }}
                >
                    <div className="absolute inset-12 rounded-full border border-cyan-400/30"
                        style={{
                            transform: 'rotateX(-45deg) rotateY(15deg)',
                            transformStyle: 'preserve-3d'
                        }}
                    />
                </div>

                {/* LAYER 2: The Liquid Core (Molten Energy) */}
                <div
                    className={cn(
                        "absolute inset-0 flex items-center justify-center transition-all duration-500",
                        isTyping ? "animate-pulse" : "animate-pulse-slow" // Pulses faster when thinking
                    )}
                >
                    {/* The Magma Sphere */}
                    <div
                        className={cn(
                            "w-48 h-48 rounded-full transition-all duration-1000",
                            "bg-gradient-to-br from-chitra-gold/20 via-orange-500/20 to-cyan-500/20",
                            "backdrop-blur-md border border-white/10",
                            isTyping
                                ? "shadow-[0_0_100px_rgba(212,175,55,0.6),inset_0_0_60px_rgba(212,175,55,0.4)]"
                                : "shadow-[0_0_50px_rgba(56,189,248,0.3),inset_0_0_30px_rgba(56,189,248,0.2)]"
                        )}
                        style={{
                            transform: 'rotateX(45deg)',
                            transformStyle: 'preserve-3d'
                        }}
                    >
                        {/* Inner Plasma */}
                        <div className={cn(
                            "absolute inset-4 rounded-full border border-white/20",
                            isTyping ? "bg-chitra-gold/30" : "bg-transparent"
                        )} />
                    </div>
                </div>

                {/* LAYER 3: The Iris (Focus Point) */}
                <div
                    className={cn(
                        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-700",
                        isTyping
                            ? "w-24 h-24 bg-chitra-gold shadow-[0_0_60px_rgba(212,175,55,1)]" // Bright Gold Pupil
                            : "w-16 h-16 bg-cyan-400/30 shadow-[0_0_40px_rgba(56,189,248,0.8)]" // Calm Cyan Pupil
                    )}
                />

                {/* LAYER 4: Orbital Particles (The Halo) */}
                <div className="absolute inset-0 animate-spin-reverse" style={{ animationDuration: '20s' }}>
                    <div className="absolute left-1/2 top-1/2 w-80 h-1 -translate-x-1/2 -translate-y-1/2 
                          bg-gradient-to-r from-transparent via-white/50 to-transparent"
                        style={{
                            transform: 'rotateZ(23.5deg) translateY(-50%)',
                            transformStyle: 'preserve-3d'
                        }}
                    />
                </div>

                {/* Floating Dust */}
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className={cn(
                            "absolute top-1/2 left-1/2 w-2 h-2 rounded-full",
                            isTyping ? "bg-white shadow-[0_0_15px_white]" : "bg-chitra-gold/60 shadow-[0_0_10px_rgba(212,175,55,0.8)]"
                        )}
                        style={{
                            transform: `rotate(${i * 45}deg) translateX(${isTyping ? 100 : 120}px)`, // Contract when focusing
                            transition: 'transform 1s ease-in-out',
                            animation: `pulse 2s ease-in-out ${i * 0.25}s infinite`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};
