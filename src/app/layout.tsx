import type { Metadata } from 'next'
import './globals.css'
import { NavigationProvider, Navbar, MobileNavigation } from '@/components/navigation'
import { clashDisplay, inter } from '@/lib/fonts'

export const metadata: Metadata = {
  title: 'Chitranetra - The Third Eye of YouTube Analytics',
  description: 'AI-powered YouTube content analysis and script generation platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${clashDisplay.variable} ${inter.variable}`}>
      <body
        className="font-inter text-white min-h-screen antialiased"
        style={{
          background: 'radial-gradient(circle at 50% 50%, #1e293b 0%, #0f172a 50%, #020617 100%)',
        }}
      >
        <NavigationProvider>
          <Navbar />
          <MobileNavigation />
          <main className="pt-24">
            {children}
          </main>
        </NavigationProvider>
      </body>
    </html>
  )
}