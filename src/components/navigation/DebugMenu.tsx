'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * DebugMenu - Developer Debug Panel
 * 
 * Appears when God Mode is activated (10 rapid clicks on Third Eye logo)
 * 
 * Features:
 * - FPS counter (real-time)
 * - React render count tracking
 * - Component mount stats
 * - "You have awakened the developer" message
 * - Glassmorphic panel with purple accent
 */

interface DebugMenuProps {
    isVisible: boolean;
}

export function DebugMenu({ isVisible }: DebugMenuProps) {
    const [fps, setFps] = useState(60);
    const [renderCount, setRenderCount] = useState(0);
    const frameCountRef = useRef(0);
    const lastTimeRef = useRef(performance.now());
    const animationFrameRef = useRef<number | undefined>(undefined);

    // FPS Counter
    useEffect(() => {
        if (!isVisible) return;

        const measureFPS = () => {
            frameCountRef.current++;
            const currentTime = performance.now();
            const elapsed = currentTime - lastTimeRef.current;

            // Update FPS every second
            if (elapsed >= 1000) {
                const currentFPS = Math.round((frameCountRef.current * 1000) / elapsed);
                setFps(currentFPS);
                frameCountRef.current = 0;
                lastTimeRef.current = currentTime;
            }

            animationFrameRef.current = requestAnimationFrame(measureFPS);
        };

        animationFrameRef.current = requestAnimationFrame(measureFPS);

        return () => {
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [isVisible]);

    // Render count tracker
    useEffect(() => {
        if (isVisible) {
            setRenderCount(prev => prev + 1);
        }
    }, [isVisible]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 25,
                    }}
                    className="fixed bottom-6 right-6 z-[100] w-80"
                >
                    {/* Glassmorphic Container */}
                    <div className="relative bg-black/40 backdrop-blur-xl border border-purple-500/30 rounded-2xl shadow-2xl overflow-hidden">
                        {/* Gradient Border Glow */}
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-transparent to-pink-500/20 rounded-2xl" />

                        {/* Content */}
                        <div className="relative p-6 space-y-4">
                            {/* Header */}
                            <div className="flex items-center gap-3 pb-3 border-b border-purple-500/20">
                                <motion.div
                                    animate={{
                                        rotate: [0, 360],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: 'linear',
                                    }}
                                    className="text-2xl"
                                >
                                    🔮
                                </motion.div>
                                <div>
                                    <h3 className="text-lg font-bold text-purple-300">God Mode</h3>
                                    <p className="text-xs text-purple-400/70">Developer Panel</p>
                                </div>
                            </div>

                            {/* Awakening Message */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3"
                            >
                                <p className="text-sm text-purple-200 font-medium text-center">
                                    ✨ You have awakened the developer ✨
                                </p>
                            </motion.div>

                            {/* Stats Grid */}
                            <div className="space-y-3">
                                {/* FPS Counter */}
                                <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                                    <span className="text-sm text-white/70">FPS</span>
                                    <motion.span
                                        key={fps}
                                        initial={{ scale: 1.2, color: '#a855f7' }}
                                        animate={{ scale: 1, color: '#ffffff' }}
                                        className="text-lg font-bold tabular-nums"
                                    >
                                        {fps}
                                    </motion.span>
                                </div>

                                {/* Render Count */}
                                <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                                    <span className="text-sm text-white/70">Render Count</span>
                                    <span className="text-lg font-bold text-white tabular-nums">
                                        {renderCount}
                                    </span>
                                </div>

                                {/* Component Status */}
                                <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                                    <span className="text-sm text-white/70">Status</span>
                                    <div className="flex items-center gap-2">
                                        <motion.div
                                            animate={{
                                                scale: [1, 1.2, 1],
                                                opacity: [0.5, 1, 0.5],
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                ease: 'easeInOut',
                                            }}
                                            className="w-2 h-2 rounded-full bg-green-400"
                                        />
                                        <span className="text-sm font-medium text-green-400">Active</span>
                                    </div>
                                </div>
                            </div>

                            {/* Footer Note */}
                            <p className="text-xs text-center text-purple-400/50 pt-2">
                                Click the Third Eye again to deactivate
                            </p>
                        </div>

                        {/* Ambient Glow */}
                        <div className="absolute -inset-4 bg-purple-500/20 blur-2xl -z-10 opacity-50" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
