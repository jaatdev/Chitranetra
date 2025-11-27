import localFont from 'next/font/local'
import { Inter, DM_Sans } from 'next/font/google'

// The "God" Font - Clash Display Variable
export const clashDisplay = localFont({
  src: '../../public/fonts/ClashDisplay_Complete/Fonts/WEB/fonts/ClashDisplay-Variable.woff2',
  variable: '--font-clash',
  weight: '400 700',
  display: 'swap',
  preload: true,
})

// The "Human" Font - Inter for body/subtitle
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

// Alternative: DM Sans for subtitles
export const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})
