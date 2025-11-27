'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { useNavigation } from './NavigationProvider';
import { navigationConfig } from './config';
import { NavigationLink } from './NavigationLink';
import { LiquidCTA } from './LiquidCTA';

export function MobileNavigation() {
  const { isMenuOpen, toggleMenu, closeMenu } = useNavigation();

  return (
    <>
      {/* Floating Action Button */}
      <motion.div
        initial={{ scale: 0, y: 100 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 1 }}
        className="md:hidden fixed bottom-6 right-6 z-50"
      >
        <button
          onClick={toggleMenu}
          className="w-14 h-14 bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-full shadow-lg shadow-orange-500/25 flex items-center justify-center transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-gray-900"
          aria-label="Open Creation Menu"
        >
          <motion.div
            animate={{ rotate: isMenuOpen ? 45 : 0 }}
            transition={{ duration: 0.2 }}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
          </motion.div>
        </button>
      </motion.div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed bottom-24 right-6 left-6 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 z-50 shadow-2xl"
            >
              {/* Vision Panel Grid */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white mb-4">Vision Panel</h3>
                
                {/* Navigation Links */}
                <div className="grid grid-cols-2 gap-3">
                  {navigationConfig.links.map((link, index) => (
                    <motion.div
                      key={link.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <NavigationLink link={link} index={index} onClose={closeMenu} />
                      {link.description && (
                        <p className="text-xs text-white/60 mt-1">{link.description}</p>
                      )}
                    </motion.div>
                  ))}
                </div>
                
                {/* CTA */}
                <div className="pt-4 border-t border-white/10">
                  <LiquidCTA
                    label={navigationConfig.cta.label}
                    shortLabel={navigationConfig.cta.shortLabel}
                    href={navigationConfig.cta.href}
                    className="w-full"
                  />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}