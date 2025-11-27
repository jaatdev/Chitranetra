'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, LayoutGroup } from 'framer-motion';
import { NavigationLink } from './types';

/**
 * SpotlightLinks - The Light-Based Navigation
 * 
 * Concept: A flashlight shining behind frosted glass
 * 
 * Features:
 * - Traveling spotlight (layoutId animation)
 * - Text illumination on hover
 * - Active page indicator (pulsing dot)
 * - Mega-menu trigger with safe delay
 * - Physics-based light movement
 * - Keyboard navigation support
 */

interface SpotlightLinksProps {
    items: NavigationLink[];
    onHover?: (id: string | null) => void;
    hoveredLink?: string | null;
}

export function SpotlightLinks({ items, onHover, hoveredLink }: SpotlightLinksProps) {
    const [hoveredTab, setHoveredTab] = useState<string | null>(null);
    const pathname = usePathname();

    const handleHover = (id: string | null) => {
        setHoveredTab(id);
        onHover?.(id);
    };

    return (
        <LayoutGroup>
            <nav className="flex items-center gap-1">
                {items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    const isHovered = hoveredTab === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="relative px-4 py-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                            onMouseEnter={() => handleHover(item.id)}
                            onMouseLeave={() => handleHover(null)}
                            onFocus={() => handleHover(item.id)}
                            onBlur={() => handleHover(null)}
                        >
                            {/* The Traveling Spotlight (Ghost Light) */}
                            {isHovered && (
                                <motion.span
                                    layoutId="spotlight"
                                    className="absolute inset-0 bg-white/10 rounded-full"
                                    style={{
                                        // Soft edges - no hard lines
                                        boxShadow: '0 0 20px rgba(168, 85, 247, 0.3)',
                                    }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 350,
                                        damping: 30,
                                    }}
                                />
                            )}

                            {/* The Active Page Indicator (Pulsing Dot) */}
                            {isActive && (
                                <motion.span
                                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-purple-400"
                                    animate={{
                                        opacity: [0.5, 1, 0.5],
                                        scale: [1, 1.2, 1],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                    }}
                                />
                            )}

                            {/* The Link Content (Text + Icon) */}
                            <span
                                className={`
                  relative z-10 flex items-center gap-2 text-sm font-medium
                  transition-all duration-200
                  ${isHovered || isActive
                                        ? 'text-white opacity-100'
                                        : 'text-white/70 opacity-70'
                                    }
                `}
                                style={{
                                    // Text glow when illuminated
                                    textShadow: isHovered
                                        ? '0 0 8px rgba(168, 85, 247, 0.5)'
                                        : 'none',
                                }}
                            >
                                <Icon className="w-4 h-4" />
                                {item.label}

                                {/* Badge (AI, New, etc.) */}
                                {item.badge && (
                                    <motion.span
                                        className="px-1.5 py-0.5 text-[10px] font-bold bg-purple-500 text-white rounded-full"
                                        animate={{
                                            scale: isHovered ? 1.1 : 1,
                                        }}
                                    >
                                        {item.badge}
                                    </motion.span>
                                )}
                            </span>

                            {/* Hover Glow Ring (Additional depth) */}
                            {isHovered && (
                                <motion.span
                                    className="absolute inset-0 rounded-full bg-purple-500/0 blur-md"
                                    animate={{
                                        backgroundColor: 'rgba(168, 85, 247, 0.2)',
                                    }}
                                    transition={{
                                        duration: 0.3,
                                    }}
                                />
                            )}
                        </Link>
                    );
                })}
            </nav>
        </LayoutGroup>
    );
}
