'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface NavState {
  isScrolled: boolean;
  isVisible: boolean;
  scrollDirection: 'up' | 'down' | null;
  activePath: string;
  isMobile: boolean;
}

/**
 * useNavState - Centralized navigation state management
 * 
 * Handles:
 * - Scroll detection (with debounce)
 * - Scroll direction (for hide/show)
 * - Active path detection
 * - Mobile detection
 */
export function useNavState(): NavState {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Scroll detection with debounce
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Debounce scroll updates
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        // Update isScrolled (for navbar background)
        setIsScrolled(currentScrollY > 20);

        // Update scroll direction
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setScrollDirection('down');
          setIsVisible(false);
        } else if (currentScrollY < lastScrollY) {
          setScrollDirection('up');
          setIsVisible(true);
        }

        setLastScrollY(currentScrollY);
      }, 10); // 10ms debounce
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [lastScrollY]);

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return {
    isScrolled,
    isVisible,
    scrollDirection,
    activePath: pathname,
    isMobile,
  };
}

/**
 * Helper: Check if a path is active
 * Supports parent/child path matching
 */
export function isPathActive(currentPath: string, linkPath: string): boolean {
  if (linkPath === '/') {
    return currentPath === '/';
  }
  return currentPath.startsWith(linkPath);
}
