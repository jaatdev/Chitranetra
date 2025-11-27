'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { NavigationState } from './types';

interface NavigationContextType extends NavigationState {
  toggleMenu: () => void;
  closeMenu: () => void;
  toggleGodMode: () => void;
}

const NavigationContext = createContext<NavigationContextType | null>(null);

interface NavigationProviderProps {
  children: ReactNode;
}

export function NavigationProvider({ children }: NavigationProviderProps) {
  const [state, setState] = useState<NavigationState>({
    isMenuOpen: false,
    isVisible: true,
    scrollDirection: 'up',
    lastScrollY: 0,
    isGodMode: false
  });

  // Throttled scroll handler for performance
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const direction = currentScrollY > state.lastScrollY ? 'down' : 'up';
          const isVisible = direction === 'up' || currentScrollY < 100;

          setState(prev => ({
            ...prev,
            scrollDirection: direction,
            lastScrollY: currentScrollY,
            isVisible,
            isMenuOpen: false // Close menu on scroll
          }));

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [state.lastScrollY]);

  const toggleMenu = () => {
    setState(prev => ({ ...prev, isMenuOpen: !prev.isMenuOpen }));
  };

  const closeMenu = () => {
    setState(prev => ({ ...prev, isMenuOpen: false }));
  };

  const toggleGodMode = () => {
    setState(prev => ({ ...prev, isGodMode: !prev.isGodMode }));
  };

  return (
    <NavigationContext.Provider value={{ ...state, toggleMenu, closeMenu, toggleGodMode }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
}