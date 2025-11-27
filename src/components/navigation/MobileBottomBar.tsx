'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Eye, TrendingUp, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Eye, label: 'Analyze', href: '/analyze' },
  { icon: null, label: 'Create', href: '/create' }, // FAB placeholder
  { icon: TrendingUp, label: 'Trends', href: '/trends' },
  { icon: Menu, label: 'More', href: null }, // Opens drawer
];

const DRAWER_ITEMS = [
  { label: 'Profile', href: '/profile' },
  { label: 'Settings', href: '/settings' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Logout', href: '/logout' },
];

export function MobileBottomBar() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* Bottom Bar */}
      <motion.nav
        className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-black/80 backdrop-blur-xl border-t border-white/10 z-40"
        animate={{ y: isVisible ? 0 : 100 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <div className="flex justify-around items-center h-full px-4 pb-2">
          {NAV_ITEMS.map((item, index) => {
            // Center slot is FAB
            if (index === 2) {
              return (
                <Link key="fab" href="/create" className="relative -top-6">
                  <motion.button
                    className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 flex items-center justify-center shadow-lg"
                    whileTap={{ scale: 0.9 }}
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                    }}
                  >
                    <svg className="w-6 h-6 text-amber-950" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                    </svg>
                  </motion.button>
                </Link>
              );
            }

            const Icon = item.icon!;
            const isActive = item.href === pathname;
            const isMoreButton = item.label === 'More';

            return (
              <button
                key={item.label}
                onClick={() => {
                  if (isMoreButton) {
                    setIsDrawerOpen(true);
                  }
                }}
                className="flex flex-col items-center gap-1 relative"
              >
                {/* Active Glow */}
                {isActive && (
                  <motion.div
                    layoutId="activeGlow"
                    className="absolute -inset-2 bg-amber-500/20 rounded-full blur-md"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}

                {/* Icon */}
                <Icon
                  className={`w-6 h-6 relative z-10 transition-colors ${
                    isActive ? 'text-amber-400' : 'text-white/70'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />

                {/* Label */}
                <span
                  className={`text-[10px] relative z-10 transition-colors ${
                    isActive ? 'text-amber-400 font-semibold' : 'text-white/50'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.nav>

      {/* Drawer (Bottom Sheet) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="md:hidden fixed inset-0 bg-black/60 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
            />

            {/* Sheet */}
            <motion.div
              className="md:hidden fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-white/10 rounded-t-3xl z-50"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.y > 100) {
                  setIsDrawerOpen(false);
                }
              }}
            >
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-4">
                <div className="w-12 h-1 bg-white/20 rounded-full" />
              </div>

              {/* Close Button */}
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="absolute top-4 right-4 p-2 text-white/50 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Menu Items */}
              <div className="px-6 pb-8 space-y-1">
                {DRAWER_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsDrawerOpen(false)}
                    className="block px-4 py-3 text-white/80 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
