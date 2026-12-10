import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Preloader } from '@/components/preloader'
import { SiteCompliance } from '@/components/site-compliance'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm' })
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
export const metadata: Metadata = { title: 'Nest Structures | Built to last. Built to grow.', description: 'Thoughtful Nutec homes, outdoor structures and construction solutions built around you.' }
export const viewport: Viewport = { themeColor: '#174F35' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} bg-background`}>
      <body className="font-sans antialiased">
        <Preloader />
        {children}
        <SiteCompliance />
      </body>
    </html>
  )
}
