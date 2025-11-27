'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { LivingLogo } from './LivingLogo';
import { SpotlightLinks } from './SpotlightLinks';
import { LiquidCTA } from './LiquidCTA';
import { NAVBAR_CONFIG } from './config';

/**
 * NavbarContainer - The Levitating Capsule
 * 
 * This is the pilot's HUD - a floating island in 3D space
 * 
 * Responsibilities:
 * - Floating island positioning (not touching edges)
 * - Glassmorphism with backdrop blur
 * - Framer Motion spring physics
 * - Smart state transitions (Hero → Compact → Hidden)
 * - 3-column layout with absolute-centered links
 * 
 * States:
 * - Hero (at top): Wide, transparent, no border
 * - Compact (scrolled): Narrower, glass background, glowing border
 * - Hidden (scroll down): Slides up and vanishes
 */

interface NavbarContainerProps {
    isScrolled: boolean;
    isVisible: boolean;
    mousePosition: { x: number; y: number };
}

export function NavbarContainer({ isScrolled, isVisible, mousePosition }: NavbarContainerProps) {
    // Animation variants for Framer Motion
    const containerVariants = {
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: NAVBAR_CONFIG.springConfig.stiffness,
                damping: NAVBAR_CONFIG.springConfig.damping,
            },
        },
        hidden: {
            y: -150,
            opacity: 0,
            transition: {
                type: 'spring',
                stiffness: NAVBAR_CONFIG.springConfig.stiffness,
                damping: NAVBAR_CONFIG.springConfig.damping,
            },
        },
    };

    return (
        <AnimatePresence mode="wait">
            {/* The Fixed Positioning Layer - Doesn't touch top edge */}
            <motion.nav
                initial="visible"
                animate={isVisible ? 'visible' : 'hidden'}
                variants={containerVariants}
                className="fixed top-6 left-0 right-0 pointer-events-none"
                style={{ zIndex: NAVBAR_CONFIG.zIndex.navbar }}
            >
                {/* The Centered Container - Max width constraint */}
                <div className="container mx-auto px-4">
                    {/* The Floating Capsule - The actual island */}
                    <motion.div
                        className="pointer-events-auto relative mx-auto"
                        animate={{
                            maxWidth: isScrolled ? '1024px' : '1152px', // Compact when scrolled
                        }}
                        transition={{
                            type: 'spring',
                            stiffness: 200,
                            damping: 25,
                        }}
                    >
                        {/* The Glass Surface with Gradient Border */}
                        <div
                            className={`
                relative
                rounded-full
                px-6 py-3
                transition-all duration-300
                
                ${isScrolled
                                    ? // Compact State: Glass ON
                                    'bg-black/60 backdrop-blur-xl border border-purple-500/20 shadow-lg shadow-purple-500/10'
                                    : // Hero State: Transparent
                                    'bg-transparent border border-transparent'
                                }
              `}
                        >
                            {/* Noise Texture Overlay (Frosted Crystal Effect) */}
                            {isScrolled && (
                                <div
                                    className="absolute inset-0 rounded-full opacity-[0.02] pointer-events-none"
                                    style={{
                                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
                                        backgroundSize: '128px 128px',
                                    }}
                                />
                            )}

                            {/* Gradient Border Glow (Top Edge Light) */}
                            {isScrolled && (
                                <div
                                    className="absolute inset-0 rounded-full pointer-events-none"
                                    style={{
                                        background:
                                            'linear-gradient(to bottom, rgba(255,255,255,0.1) 0%, transparent 50%)',
                                    }}
                                />
                            )}

                            {/* The 3-Column Layout */}
                            <div className="relative flex items-center justify-between gap-8">
                                {/* Section 1: Logo (Left - Intrinsic Width) */}
                                <div className="flex-shrink-0">
                                    <LivingLogo mousePosition={mousePosition} isScrolled={isScrolled} />
                                </div>

                                {/* Section 2: Navigation Links (Center - Absolutely Centered) */}
                                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <SpotlightLinks mousePosition={mousePosition} />
                                </div>

                                {/* Section 3: CTA Button (Right - Intrinsic Width) */}
                                <div className="flex-shrink-0 ml-auto">
                                    <LiquidCTA />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.nav>
        </AnimatePresence>
    );
}
