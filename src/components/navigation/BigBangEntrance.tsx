'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * BigBangEntrance - The First Load Animation
 * 
 * A dramatic entrance sequence that plays only on first visit:
 * 0.0s - 0.5s: Logo pulses in center of screen
 * 0.5s: Logo shoots up to top-left corner
 * 0.6s: Capsule expands outward
 * 0.8s: Links fade in sequentially (staggered)
 * 1.0s: CTA Button liquid-pours into existence
 * 
 * After the sequence completes, the normal navbar takes over.
 */

interface BigBangEntranceProps {
  children: React.ReactNode;
  onComplete?: () => void;
}

const STORAGE_KEY = 'chitranetra_has_seen_entrance';

export function BigBangEntrance({ children, onComplete }: BigBangEntranceProps) {
  const [showEntrance, setShowEntrance] = useState(false);
  const [entrancePhase, setEntrancePhase] = useState<'pulse' | 'shoot' | 'complete'>('pulse');

  useEffect(() => {
    // Check if user has seen the entrance before
    const hasSeenEntrance = localStorage.getItem(STORAGE_KEY);
    
    if (!hasSeenEntrance) {
      setShowEntrance(true);
      
      // Phase 1: Pulse (0.0s - 0.5s)
      setTimeout(() => {
        setEntrancePhase('shoot');
      }, 500);
      
      // Phase 2: Shoot up (0.5s)
      setTimeout(() => {
        setEntrancePhase('complete');
        setShowEntrance(false);
        localStorage.setItem(STORAGE_KEY, 'true');
        onComplete?.();
      }, 1500); // Total animation time
    }
  }, [onComplete]);

  if (!showEntrance) {
    return <>{children}</>;
  }

  return (
    <>
      {/* The Big Bang Entrance Overlay */}
      <AnimatePresence>
        {entrancePhase !== 'complete' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-black flex items-center justify-center"
          >
            {/* The Third Eye Logo - Pulsing in Center */}
            {entrancePhase === 'pulse' && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{
                  scale: [0.5, 1.2, 1],
                  opacity: [0, 1, 1],
                }}
                transition={{
                  duration: 0.5,
                  times: [0, 0.6, 1],
                  ease: 'easeOut',
                }}
                className="relative w-32 h-32"
              >
                {/* Pulsing Glow */}
                <motion.div
                  className="absolute inset-0 -m-8 rounded-full bg-purple-500/40 blur-3xl"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.4, 0.8, 0.4],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                
                {/* The Eye SVG */}
                <svg
                  viewBox="0 0 100 100"
                  className="relative z-10 w-full h-full"
                >
                  {/* Outer Eye Shape */}
                  <ellipse
                    cx="50"
                    cy="50"
                    rx="45"
                    ry="30"
                    fill="rgba(255, 255, 255, 0.1)"
                    stroke="rgba(168, 85, 247, 0.8)"
                    strokeWidth="3"
                  />
                  
                  {/* Iris */}
                  <circle
                    cx="50"
                    cy="50"
                    r="18"
                    fill="url(#entranceIrisGradient)"
                  />
                  
                  {/* Pupil */}
                  <circle
                    cx="50"
                    cy="50"
                    r="8"
                    fill="#a855f7"
                  />
                  
                  {/* Light Reflection */}
                  <circle
                    cx="45"
                    cy="45"
                    r="3"
                    fill="rgba(255, 255, 255, 0.8)"
                  />
                  
                  <defs>
                    <radialGradient id="entranceIrisGradient" cx="50%" cy="50%">
                      <stop offset="0%" stopColor="rgba(192, 132, 252, 0.6)" />
                      <stop offset="50%" stopColor="rgba(168, 85, 247, 0.8)" />
                      <stop offset="100%" stopColor="rgba(147, 51, 234, 1)" />
                    </radialGradient>
                  </defs>
                </svg>
              </motion.div>
            )}

            {/* The Shoot-Up Animation */}
            {entrancePhase === 'shoot' && (
              <motion.div
                initial={{
                  position: 'fixed',
                  top: '50%',
                  left: '50%',
                  x: '-50%',
                  y: '-50%',
                }}
                animate={{
                  top: '2rem',
                  left: '2rem',
                  x: 0,
                  y: 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 20,
                  duration: 0.6,
                }}
                className="w-16 h-16"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <ellipse
                    cx="50"
                    cy="50"
                    rx="45"
                    ry="30"
                    fill="rgba(255, 255, 255, 0.1)"
                    stroke="rgba(168, 85, 247, 0.8)"
                    strokeWidth="2"
                  />
                  <circle cx="50" cy="50" r="18" fill="url(#shootIrisGradient)" />
                  <circle cx="50" cy="50" r="8" fill="#a855f7" />
                  <circle cx="45" cy="45" r="3" fill="rgba(255, 255, 255, 0.8)" />
                  
                  <defs>
                    <radialGradient id="shootIrisGradient" cx="50%" cy="50%">
                      <stop offset="0%" stopColor="rgba(192, 132, 252, 0.6)" />
                      <stop offset="50%" stopColor="rgba(168, 85, 247, 0.8)" />
                      <stop offset="100%" stopColor="rgba(147, 51, 234, 1)" />
                    </radialGradient>
                  </defs>
                </svg>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* The Normal Navbar (Hidden during entrance) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: entrancePhase === 'complete' ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </>
  );
}
