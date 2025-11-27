'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Zap } from 'lucide-react';

interface LiquidCTAProps {
  label: string;
  shortLabel: string;
  href: string;
  className?: string;
}

export function LiquidCTA({ label, shortLabel, href, className = '' }: LiquidCTAProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.8 }}
      className={className}
    >
      <Link
        href={href}
        className="group relative inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-black font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/25 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-gray-900"
      >
        {/* Liquid Animation Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400"
          animate={{
            x: [-100, 100],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
        
        {/* Shimmer Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          animate={{
            x: [-200, 200],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        {/* Content */}
        <span className="relative z-10 flex items-center gap-2">
          <Zap className="w-4 h-4" />
          {/* Show full text on larger screens, icon only on very small screens */}
          <span className="hidden xs:inline">{label}</span>
          <span className="xs:hidden">{shortLabel}</span>
        </span>
        
        {/* Hover Glow */}
        <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>
    </motion.div>
  );
}