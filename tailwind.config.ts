import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        'xs': '380px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 10s linear infinite',
        'spin-reverse': 'spin 15s linear infinite reverse',
        'shimmer': 'shimmer 5s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
        'pulse-arrival': 'pulse-arrival 0.5s ease-out forwards',
        'drift': 'drift 20s linear infinite',
        'data-pulse': 'data-pulse 2s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { transform: 'translateX(-100%)' },
          '50%': { transform: 'translateX(200%)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        'pulse-arrival': {
          '0%': { opacity: '0', transform: 'translateX(-50%) scaleX(0.5)' },
          '50%': { opacity: '1', transform: 'translateX(-50%) scaleX(1)' },
          '100%': { opacity: '0', transform: 'translateX(-50%) scaleX(0.5)' },
        },
        drift: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'data-pulse': {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      fontFamily: {
        clash: ['var(--font-clash)', 'system-ui', 'sans-serif'],
        inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        'dm-sans': ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'mantra-fluid': 'clamp(3.5rem, 5vw + 1rem, 7.5rem)',
      },
      letterSpacing: {
        'tighter': '-0.02em',
      },
      colors: {
        chitra: {
          gold: '#D4AF37',
          void: '#0B1120',
        },
        'void-black': '#111111',
        'midnight-950': '#0a0a0f',
        wisdom: {
          white: '#FAFAFA',
          dim: '#94A3B8',
        },
        yellow: {
          400: '#facc15',
        },
        orange: {
          500: '#f97316',
        },
        red: {
          500: '#ef4444',
        },
      },
      backgroundImage: {
        'mantra-gradient': 'linear-gradient(135deg, #FAFAFA 30%, #D4AF37 100%)',
      },
      textWrap: {
        balance: 'balance',
      },
    },
  },
  plugins: [],
}

export default config