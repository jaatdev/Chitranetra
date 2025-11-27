'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

const words = ['Open', 'Your', 'Creative', 'Third', 'Eye']

export function MantraHeadline() {
  const shouldReduceMotion = useReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: 0.2,
      },
    },
  }

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
      filter: shouldReduceMotion ? 'blur(0px)' : 'blur(12px)',
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 100,
      },
    },
  }

  return (
    <motion.h1
      aria-label="Open Your Creative Third Eye"
      className={cn(
        'relative z-10 mx-auto max-w-5xl py-4 text-center',
        'font-clash font-semibold leading-[1.05] tracking-tighter text-mantra-fluid',
        'selection:bg-chitra-gold selection:text-chitra-void'
      )}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          aria-hidden="true"
          className="inline-block px-1"
        >
          <span
            className={cn(
              'bg-clip-text text-transparent',
              i < 2
                ? 'bg-wisdom-white'
                : 'bg-gradient-to-br from-wisdom-white via-[#F3E8FF] to-chitra-gold drop-shadow-sm'
            )}
            style={{ color: '#F8FAFC' }}
          >
            {word}
          </span>
        </motion.span>
      ))}
    </motion.h1>
  )
}
