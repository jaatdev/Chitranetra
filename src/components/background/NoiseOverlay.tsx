'use client';

import { useEffect, useRef } from 'react';

/**
 * NoiseOverlay - Layer 1: The Deepest Dark (Substrate)
 * 
 * Creates a cinematic background with:
 * - Radial gradient from Slate 900 to Slate 950
 * - Procedural noise texture overlay (3% opacity)
 * - Eliminates gradient banding for film-like quality
 * 
 * This is the foundation of "The Void" - the substrate upon which
 * the constellation neural mesh will be rendered.
 */

export function NoiseOverlay() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size to full viewport
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Generate procedural noise texture
        const imageData = ctx.createImageData(canvas.width, canvas.height);
        const data = imageData.data;

        // Fill with random grayscale noise
        for (let i = 0; i < data.length; i += 4) {
            const noise = Math.random() * 255;
            data[i] = noise;     // R
            data[i + 1] = noise; // G
            data[i + 2] = noise; // B
            data[i + 3] = 255;   // A (full opacity)
        }

        ctx.putImageData(imageData, 0, 0);

        // Handle window resize
        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            // Regenerate noise on resize
            const newImageData = ctx.createImageData(canvas.width, canvas.height);
            const newData = newImageData.data;

            for (let i = 0; i < newData.length; i += 4) {
                const noise = Math.random() * 255;
                newData[i] = noise;
                newData[i + 1] = noise;
                newData[i + 2] = noise;
                newData[i + 3] = 255;
            }

            ctx.putImageData(newImageData, 0, 0);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <>
            {/* The Gradient Base */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    background: 'radial-gradient(circle at 50% 50%, #0F172A 0%, #020617 100%)',
                }}
            />

            {/* The Noise Texture Overlay */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    opacity: 0.03,
                    mixBlendMode: 'overlay',
                }}
            />
        </>
    );
}
