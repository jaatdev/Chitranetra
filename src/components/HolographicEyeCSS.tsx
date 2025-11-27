"use client";

/**
 * The Holographic Eye - CSS Fallback Version
 * A pure CSS implementation using 3D transforms and animations
 * Used when WebGL dependencies are not available
 */
export const HolographicEye = () => {
    return (
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-60 pointer-events-none">
            <div className="relative w-96 h-96">
                {/* The Netra Core - Outer Ring */}
                <div className="absolute inset-0 animate-spin-slow">
                    <div className="absolute inset-8 rounded-full border-2 border-chitra-gold/40 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                        style={{
                            transform: 'rotateX(60deg) rotateY(30deg)',
                            transformStyle: 'preserve-3d'
                        }}
                    />
                </div>

                {/* The Core Sphere - Wireframe Effect */}
                <div className="absolute inset-0 animate-pulse-slow">
                    <div className="absolute inset-12 rounded-full border-2 border-cyan-400/60 
                          shadow-[0_0_50px_rgba(56,189,248,0.5),inset_0_0_50px_rgba(56,189,248,0.3)]
                          backdrop-blur-sm"
                        style={{
                            background: 'radial-gradient(circle at 30% 30%, rgba(212,175,55,0.2), rgba(56,189,248,0.1))',
                            transform: 'rotateX(45deg)',
                            transformStyle: 'preserve-3d'
                        }}
                    >
                        {/* Inner Glow */}
                        <div className="absolute inset-4 rounded-full border border-chitra-gold/30 
                            shadow-[inset_0_0_30px_rgba(212,175,55,0.4)]" />
                    </div>
                </div>

                {/* The Iris - Central Point */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                        w-16 h-16 rounded-full bg-cyan-400/30 
                        shadow-[0_0_40px_rgba(56,189,248,0.8)]
                        animate-pulse-slow"
                />

                {/* Orbital Ring - Counter Rotation */}
                <div className="absolute inset-0 animate-spin-reverse" style={{ animationDuration: '20s' }}>
                    <div className="absolute left-1/2 top-1/2 w-80 h-1 -translate-x-1/2 -translate-y-1/2 
                          bg-gradient-to-r from-transparent via-white to-transparent
                          shadow-[0_0_20px_rgba(255,255,255,0.8)]"
                        style={{
                            transform: 'rotateZ(23.5deg) translateY(-50%)',
                            transformStyle: 'preserve-3d'
                        }}
                    />
                </div>

                {/* Particle Glow Effects */}
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-chitra-gold/60
                       shadow-[0_0_10px_rgba(212,175,55,0.8)]"
                        style={{
                            transform: `rotate(${i * 45}deg) translateX(120px)`,
                            animation: `pulse 2s ease-in-out ${i * 0.25}s infinite`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};
