'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ThirdEyeLogoProps {
  className?: string;
}

export function ThirdEyeLogo({ className = '' }: ThirdEyeLogoProps) {
  return (
    <Link href="/" aria-label="Chitranetra Home" className={`group ${className}`}>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.2, 1] }}
        transition={{ duration: 0.6, times: [0, 0.7, 1], ease: "easeOut" }}
        className="relative w-10 h-10"
      >
        <svg
          viewBox="0 0 40 40"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Ring */}
          <motion.circle
            cx="20"
            cy="20"
            r="18"
            stroke="url(#gradient)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          />
          
          {/* Inner Eye */}
          <motion.ellipse
            cx="20"
            cy="20"
            rx="12"
            ry="8"
            fill="url(#eyeGradient)"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          />
          
          {/* Pupil */}
          <motion.circle
            cx="20"
            cy="20"
            r="4"
            fill="#000"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="group-hover:animate-pulse"
          />
          
          {/* Light Reflection */}
          <motion.circle
            cx="22"
            cy="18"
            r="1.5"
            fill="#fff"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: 0.8 }}
          />

          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffd700" />
              <stop offset="100%" stopColor="#ff6b35" />
            </linearGradient>
            <radialGradient id="eyeGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </radialGradient>
          </defs>
        </svg>
        
        {/* Glow Effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-md" />
      </motion.div>
    </Link>
  );
}