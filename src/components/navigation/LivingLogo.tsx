'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { LOGO_CONFIG } from './config';
import { useKonamiCode } from './hooks/useKonamiCode';
import { useNavigation } from './NavigationProvider';

/**
 * LivingLogo - The Living Third Eye
 * 
 * A biomimetic SVG animation system that creates the illusion of awareness
 * 
 * Features:
 * - Pupil tracks mouse cursor (constrained movement)
 * - Random blinking (4-8 second intervals)
 * - Focus state on hover (eye widens)
 * - Text hides in compact mode (optional)
 * - Subtle breathing glow
 * - Konami code easter egg (10 rapid clicks triggers God Mode)
 */

interface LivingLogoProps {
    mousePosition?: { x: number; y: number };
    isScrolled?: boolean;
}

export function LivingLogo({ mousePosition = { x: 0, y: 0 }, isScrolled = false }: LivingLogoProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [isBlinking, setIsBlinking] = useState(false);
    const blinkTimerRef = useRef<NodeJS.Timeout | undefined>(undefined);

    // Konami code easter egg
    const { handleClick, isGodMode, clickCount } = useKonamiCode();
    const { toggleGodMode } = useNavigation();

    // Sync local God Mode state with global navigation state
    useEffect(() => {
        if (isGodMode) {
            toggleGodMode();
        }
    }, [isGodMode, toggleGodMode]);

    // Calculate pupil position based on mouse
    // Maps screen coordinates to tiny movement range (-3 to +3 for X, -2 to +2 for Y)
    const calculatePupilPosition = () => {
        if (typeof window === 'undefined') return { x: 0, y: 0 };

        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;

        // Constrained movement - the eye follows subtly, not 1:1
        const pupilX = ((mousePosition.x / windowWidth) * 6) - 3;
        const pupilY = ((mousePosition.y / windowHeight) * 4) - 2;

        return { x: pupilX, y: pupilY };
    };

    const pupilPos = calculatePupilPosition();

    // Random blinking mechanism (The Soul)
    useEffect(() => {
        const scheduleBlink = () => {
            // Random interval between 4-8 seconds
            const nextBlinkDelay = 4000 + Math.random() * 4000;

            blinkTimerRef.current = setTimeout(() => {
                setIsBlinking(true);

                // Blink duration: 150ms
                setTimeout(() => {
                    setIsBlinking(false);
                    scheduleBlink(); // Schedule next blink
                }, 150);
            }, nextBlinkDelay);
        };

        scheduleBlink();

        return () => {
            if (blinkTimerRef.current) {
                clearTimeout(blinkTimerRef.current);
            }
        };
    }, []);

    return (
        <Link
            href="/"
            className="flex items-center gap-3 group cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleClick}
            aria-label="Go to Homepage"
        >
            {/* The Living Eye SVG */}
            <div className="relative w-10 h-10">
                {/* Breathing Glow (Subtle pulse) */}
                <motion.div
                    className="absolute inset-0 -m-2 rounded-full bg-purple-500/20 blur-lg"
                    animate={{
                        opacity: isHovered ? 0.6 : 0.2,
                        scale: isHovered ? 1.2 : 1,
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'easeInOut',
                    }}
                />

                {/* The Eye SVG (Rigged for Animation) */}
                <svg
                    viewBox="0 0 100 100"
                    className="relative z-10 w-full h-full"
                    style={{ overflow: 'visible' }}
                >
                    {/* The Sclera (Outer Eye Shape) - Almond shape */}
                    <motion.ellipse
                        cx="50"
                        cy="50"
                        rx="45"
                        ry="30"
                        fill="rgba(255, 255, 255, 0.1)"
                        stroke="rgba(168, 85, 247, 0.6)"
                        strokeWidth="2"
                        // Blink animation (scaleY compression)
                        animate={{
                            scaleY: isBlinking ? 0.1 : 1,
                        }}
                        transition={{
                            duration: 0.15,
                            ease: 'easeInOut',
                        }}
                    />

                    {/* The Iris (Colored Ring) */}
                    <motion.circle
                        cx="50"
                        cy="50"
                        r="18"
                        fill="url(#irisGradient)"
                        // Focus state: Iris expands on hover
                        animate={{
                            scale: isHovered ? 1.2 : 1,
                        }}
                        transition={{
                            type: 'spring',
                            stiffness: 300,
                            damping: 20,
                        }}
                    />

                    {/* The Pupil (The Core) - Follows mouse */}
                    <motion.circle
                        cx="50"
                        cy="50"
                        r="8"
                        fill={isHovered ? '#c084fc' : '#a855f7'}
                        // Mouse tracking (constrained movement)
                        animate={{
                            x: pupilPos.x,
                            y: pupilPos.y,
                        }}
                        transition={{
                            type: 'spring',
                            stiffness: 150,
                            damping: 15,
                        }}
                    />

                    {/* Iris Gradient Definition */}
                    <defs>
                        <radialGradient id="irisGradient" cx="50%" cy="50%">
                            <stop offset="0%" stopColor="rgba(192, 132, 252, 0.4)" />
                            <stop offset="50%" stopColor="rgba(168, 85, 247, 0.6)" />
                            <stop offset="100%" stopColor="rgba(147, 51, 234, 0.8)" />
                        </radialGradient>
                    </defs>

                    {/* Light Reflection (Adds realism) */}
                    <motion.circle
                        cx="45"
                        cy="45"
                        r="3"
                        fill="rgba(255, 255, 255, 0.6)"
                        animate={{
                            x: pupilPos.x * 0.3,
                            y: pupilPos.y * 0.3,
                            opacity: isBlinking ? 0 : 0.6,
                        }}
                    />
                </svg>
            </div>

            {/* Logo Text (Hides in compact mode) */}
            <AnimatePresence mode="wait">
                {!isScrolled && (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col leading-none"
                    >
                        <motion.span
                            className="text-xl font-bold text-white group-hover:text-purple-100 transition-colors"
                            animate={{
                                scale: isHovered ? 1.05 : 1,
                            }}
                        >
                            {LOGO_CONFIG.text}
                        </motion.span>
                        <span className="text-xs text-purple-300/70 group-hover:text-purple-200 transition-colors">
                            {LOGO_CONFIG.subtext}
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </Link>
    );
}
