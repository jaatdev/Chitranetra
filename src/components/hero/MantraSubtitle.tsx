'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export function MantraSubtitle() {
  return (
    <motion.p
      className={cn(
        'font-inter relative z-10 mx-auto mt-6 max-w-2xl px-4 text-center text-lg md:text-xl',
        'text-slate-400 leading-relaxed',
        'text-balance'
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        delay: 1.0,
        duration: 0.8,
        ease: 'easeOut'
      }}
    >
      Chitranetra sees through the noise of copied content to help you find your{' '}
      <span className="font-medium text-cyan-400 drop-shadow-[0_0_15px_rgba(56,189,248,0.3)]">
        TRUE creative voice.
      </span>
    </motion.p>
  )
}
