'use client';

import { motion } from 'framer-motion';

/**
 * VignetteOverlay - Layer 4: The Vignette (Focus Lens)
 * 
 * Creates a radial gradient vignette that:
 * - Forces user's eye to the center (where content lives)
 * - Hides canvas edges where particles bounce
 * - Creates the illusion of an infinite universe
 * 
 * The center is transparent, edges fade to solid midnight blue.
 */

export function VignetteOverlay() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
                background: 'radial-gradient(circle at center, transparent 40%, #0B1120 100%)',
            }}
        />
    );
}
