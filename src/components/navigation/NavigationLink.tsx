'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { NavigationLink as NavigationLinkType } from './types';

interface NavigationLinkProps {
  link: NavigationLinkType;
  index: number;
  onClose?: () => void;
}

export function NavigationLink({ link, index, onClose }: NavigationLinkProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
      className="relative group"
    >
      <Link
        href={link.href}
        onClick={onClose}
        className="relative px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-gray-900 rounded-lg"
      >
        {/* Spotlight Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100"
          initial={false}
          animate={{
            x: [-100, 100],
          }}
          transition={{
            duration: 0.6,
            ease: "easeInOut",
          }}
          style={{ willChange: 'transform' }}
        />
        
        {/* Text */}
        <span className="relative z-10">{link.label}</span>
        
        {/* Hover Underline */}
        <motion.div
          className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.2 }}
        />
      </Link>
    </motion.div>
  );
}