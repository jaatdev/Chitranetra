'use client';

import { useState, useEffect } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useNavigation } from './NavigationProvider';
import { useScrollContext } from '@/context/ScrollContext';
import { cn } from '@/lib/utils';
import { navigationConfig } from './config';
import { ThirdEyeLogo } from './ThirdEyeLogo';
import { NavigationLink } from './NavigationLink';
import { LiquidCTA } from './LiquidCTA';
import { DebugMenu } from './DebugMenu';
import { BigBangEntrance } from './BigBangEntrance';

export function Navbar() {
  const { isVisible, isGodMode } = useNavigation();
  const { currentSection, scrollY } = useScrollContext();
  const shouldReduceMotion = useReducedMotion();
  const isScrolled = scrollY > 50;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Determine theme based on current section
  const getTheme = () => {
    if (currentSection === "features" || currentSection === "demo") return "tech";
    if (currentSection === "pricing") return "wealth";
    return "void";
  };

  const theme = getTheme();

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  // Theme colors for mobile menu
  const themeColors = {
    void: { text: "text-white", accent: "bg-white" },
    tech: { text: "text-cyan-400", accent: "bg-cyan-400" },
    wealth: { text: "text-chitra-gold", accent: "bg-chitra-gold" },
  };

  const activeTheme = themeColors[theme];

  // The Chameleon Logic - Adaptive styling based on section
  const getThemeStyles = () => {
    if (isMobileMenuOpen) {
      return {
        background: 'rgba(0, 0, 0, 0.98)',
        border: '1px solid transparent',
        shadow: ''
      };
    }

    if (!isScrolled) {
      return {
        background: 'rgba(0, 0, 0, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        shadow: ''
      };
    }

    switch (currentSection) {
      case "features":
      case "demo":
        return {
          background: 'rgba(10, 10, 15, 0.8)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          shadow: '0 0 20px -10px rgba(56, 189, 248, 0.3)'
        };

      case "pricing":
        return {
          background: 'rgba(0, 0, 0, 0.9)',
          border: '1px solid rgba(212, 175, 55, 0.5)',
          shadow: '0 0 30px -10px rgba(212, 175, 55, 0.4)'
        };

      default:
        return {
          background: 'rgba(11, 17, 32, 0.7)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
        };
    }
  };

  const themeStyles = getThemeStyles();

  const containerVariants = {
    hidden: { opacity: 0, y: -100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.1 : 0.6,
      }
    },
  };

  return (
    <>
      <BigBangEntrance>
        <motion.header
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className={cn(
            "fixed left-0 right-0 top-0 z-50 flex justify-center transition-all duration-500",
            isMobileMenuOpen ? "h-screen px-0" : "top-6 px-4"
          )}
          style={{
            transform: 'translateZ(0)',
            willChange: 'transform, opacity'
          }}
        >
          <div
            className={cn(
              "relative w-full transition-all duration-500",
              isMobileMenuOpen
                ? "flex flex-col h-full max-w-none rounded-none px-6 pt-6"
                : "mx-auto max-w-5xl rounded-full"
            )}
            style={{
              background: themeStyles.background,
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: themeStyles.border,
              boxShadow: themeStyles.shadow,
            }}
          >
            {/* Top Bar - Always Visible */}
            <div className={cn(
              "flex w-full items-center justify-between",
              isMobileMenuOpen ? "" : "px-6 py-3"
            )}>
              {/* Logo */}
              <div className="z-50">
                <ThirdEyeLogo />
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-1">
                {navigationConfig.links.map((link, index) => (
                  <NavigationLink key={link.id} link={link} index={index} />
                ))}
              </nav>

              {/* Actions */}
              <div className="flex items-center gap-4 z-50">
                {/* Desktop CTA */}
                <LiquidCTA
                  label={navigationConfig.cta.label}
                  shortLabel={navigationConfig.cta.shortLabel}
                  href={navigationConfig.cta.href}
                  className="hidden md:block"
                />

                {/* Mobile Toggle (The Rune) */}
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="md:hidden p-2 text-white transition-transform active:scale-90 z-50"
                  aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                >
                  <AnimatePresence mode="wait">
                    {isMobileMenuOpen ? (
                      <motion.div
                        key="close"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X className={cn("h-6 w-6", activeTheme.text)} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ rotate: 90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: -90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Menu className={cn("h-6 w-6", activeTheme.text)} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>

            {/* The Veil - Mobile Menu Overlay */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center w-full h-full pb-20 space-y-8 md:hidden"
                >
                  {/* Navigation Links with Stagger */}
                  <div className="flex flex-col items-center gap-6">
                    {navigationConfig.links.map((link, i) => (
                      <motion.button
                        key={link.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + (i * 0.1) }}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={cn(
                          "font-clash text-4xl font-semibold transition-colors",
                          activeTheme.text
                        )}
                      >
                        {link.label}
                      </motion.button>
                    ))}
                  </div>

                  {/* Divider */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.4 }}
                    className="h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />

                  {/* Mobile CTA */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col gap-4"
                  >
                    <button className={cn(
                      "px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition-all",
                      theme === "wealth"
                        ? "bg-chitra-gold text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]"
                        : "bg-white/10 text-white hover:bg-white/20"
                    )}>
                      {navigationConfig.cta.label} <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>

                  {/* Watermark */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.3 }}
                    transition={{ delay: 0.6 }}
                    className="absolute bottom-10 font-mono text-xs text-slate-500 uppercase tracking-widest"
                  >
                    Chitranetra /// Mobile_Link_V1
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Ambient Glow */}
            {!isMobileMenuOpen && (
              <div
                className={cn(
                  "absolute inset-0 rounded-full blur-xl -z-10 transition-all duration-500",
                  currentSection === "pricing"
                    ? "bg-gradient-to-r from-chitra-gold/20 via-yellow-500/20 to-chitra-gold/20"
                    : currentSection === "features" || currentSection === "demo"
                      ? "bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20"
                      : "bg-gradient-to-r from-yellow-400/20 via-orange-500/20 to-red-500/20"
                )}
                style={{ transform: 'translateZ(0)' }}
              />
            )}
          </div>
        </motion.header>
      </BigBangEntrance>

      {/* God Mode Debug Menu */}
      <DebugMenu isVisible={isGodMode} />
    </>
  );
}