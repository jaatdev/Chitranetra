'use client';

import { useState, useEffect, useRef } from 'react';

/**
 * useKonamiCode - Easter Egg Detection Hook
 * 
 * Detects rapid clicks on an element (10 clicks within 2 seconds)
 * to trigger "God Mode"
 * 
 * Usage:
 * const { clickCount, handleClick, isGodMode } = useKonamiCode();
 * 
 * Returns:
 * - clickCount: Current number of rapid clicks
 * - handleClick: Function to call on element click
 * - isGodMode: Boolean indicating if God Mode is active
 * - toggleGodMode: Function to manually toggle God Mode
 */

interface UseKonamiCodeReturn {
    clickCount: number;
    handleClick: () => void;
    isGodMode: boolean;
    toggleGodMode: () => void;
}

const CLICK_THRESHOLD = 10; // Number of clicks required
const TIME_WINDOW = 2000; // Time window in milliseconds

export function useKonamiCode(): UseKonamiCodeReturn {
    const [clickCount, setClickCount] = useState(0);
    const [isGodMode, setIsGodMode] = useState(false);
    const clickTimestamps = useRef<number[]>([]);
    const resetTimerRef = useRef<NodeJS.Timeout | undefined>(undefined);

    const handleClick = () => {
        const now = Date.now();

        // Add current timestamp
        clickTimestamps.current.push(now);

        // Remove timestamps older than TIME_WINDOW
        clickTimestamps.current = clickTimestamps.current.filter(
            timestamp => now - timestamp < TIME_WINDOW
        );

        // Update click count
        const currentCount = clickTimestamps.current.length;
        setClickCount(currentCount);

        // Check if threshold reached
        if (currentCount >= CLICK_THRESHOLD) {
            setIsGodMode(prev => !prev); // Toggle God Mode
            clickTimestamps.current = []; // Reset
            setClickCount(0);

            // Show console message for developers
            if (!isGodMode) {
                console.log(
                    '%c🔮 You have awakened the developer 🔮',
                    'font-size: 20px; font-weight: bold; color: #a855f7; text-shadow: 0 0 10px #a855f7;'
                );
            }
        }

        // Clear existing reset timer
        if (resetTimerRef.current) {
            clearTimeout(resetTimerRef.current);
        }

        // Set new reset timer
        resetTimerRef.current = setTimeout(() => {
            clickTimestamps.current = [];
            setClickCount(0);
        }, TIME_WINDOW);
    };

    const toggleGodMode = () => {
        setIsGodMode(prev => !prev);
    };

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (resetTimerRef.current) {
                clearTimeout(resetTimerRef.current);
            }
        };
    }, []);

    return {
        clickCount,
        handleClick,
        isGodMode,
        toggleGodMode,
    };
}
