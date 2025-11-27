'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * ConstellationCanvas - Layers 2 & 3: The Neural Mesh + Interactive Force Field
 * 
 * The "brain" of the AI visually represented as an organic constellation:
 * - 80-100 particles with Brownian motion physics
 * - Distance-based connections (< 150px)
 * - Mouse gravity well (200px radius)
 * - Spotlight illumination following cursor
 * 
 * God Mode Refinements:
 * - Mobile optimization: 40 particles on screens < 768px
 * - Accessibility: Respects prefers-reduced-motion
 */

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
}

export function ConstellationCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const mouseRef = useRef({ x: 0, y: 0 });
    const animationFrameRef = useRef<number | undefined>(undefined);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        // Check for prefers-reduced-motion (God Mode Accessibility)
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(mediaQuery.matches);

        const handleChange = (e: MediaQueryListEvent) => {
            setReducedMotion(e.matches);
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d', { alpha: true });
        if (!ctx) return;

        // High DPI support
        const dpr = window.devicePixelRatio || 1;
        const resize = () => {
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.scale(dpr, dpr);
        };
        resize();

        // God Mode Mobile Optimization: Dynamic particle count
        const isMobile = window.innerWidth < 768;
        const particleCount = isMobile ? 40 : 100;

        // Initialize particles
        const initParticles = () => {
            particlesRef.current = [];
            for (let i = 0; i < particleCount; i++) {
                particlesRef.current.push({
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight,
                    vx: (Math.random() - 0.5) * 0.2, // Brownian speed: 0.2
                    vy: (Math.random() - 0.5) * 0.2,
                    size: Math.random() < 0.7 ? 1 : Math.random() < 0.9 ? 2 : 3, // Varied sizes
                });
            }
        };
        initParticles();

        // Mouse tracking
        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };

        // Only track mouse if not on mobile and motion is allowed
        if (!isMobile && !reducedMotion) {
            window.addEventListener('mousemove', handleMouseMove);
        }

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            const particles = particlesRef.current;
            const mouse = mouseRef.current;

            // Update particles
            particles.forEach((particle) => {
                // Brownian motion (God Mode: stop if reduced motion)
                if (!reducedMotion) {
                    particle.x += particle.vx;
                    particle.y += particle.vy;

                    // Edge bounce (soft damping)
                    if (particle.x < 0 || particle.x > window.innerWidth) {
                        particle.vx *= -0.8;
                        particle.x = Math.max(0, Math.min(window.innerWidth, particle.x));
                    }
                    if (particle.y < 0 || particle.y > window.innerHeight) {
                        particle.vy *= -0.8;
                        particle.y = Math.max(0, Math.min(window.innerHeight, particle.y));
                    }

                    // Mouse gravity well (God Mode: disabled if reduced motion or mobile)
                    if (!isMobile && mouse.x && mouse.y) {
                        const dx = mouse.x - particle.x;
                        const dy = mouse.y - particle.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < 200) {
                            const force = (1 - distance / 200) * 0.1; // Easing: 0.1 lerp
                            particle.vx += dx * force * 0.01;
                            particle.vy += dy * force * 0.01;
                        }
                    }
                }
            });

            // Draw connections (distance-based)
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 150) {
                        const opacity = (1 - distance / 150) * 0.05;
                        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw particles (Chitra Gold at 40% opacity)
            particles.forEach((particle) => {
                ctx.fillStyle = 'rgba(212, 175, 55, 0.4)'; // #D4AF37 at 40%
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fill();
            });

            // Mouse spotlight (God Mode: disabled if reduced motion or mobile)
            if (!isMobile && !reducedMotion && mouse.x && mouse.y) {
                const gradient = ctx.createRadialGradient(
                    mouse.x, mouse.y, 0,
                    mouse.x, mouse.y, 400
                );
                gradient.addColorStop(0, 'rgba(99, 102, 241, 0.15)'); // Indigo glow
                gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

                ctx.globalCompositeOperation = 'screen';
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
                ctx.globalCompositeOperation = 'source-over';
            }

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        // Handle resize
        const handleResize = () => {
            resize();
            initParticles();
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (!isMobile && !reducedMotion) {
                window.removeEventListener('mousemove', handleMouseMove);
            }
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [reducedMotion]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 z-[1] pointer-events-none"
        />
    );
}
