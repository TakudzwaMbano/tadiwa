import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { Preloader } from '@/components/preloader'
import { SiteCompliance } from '@/components/site-compliance'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm' })
const serif = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://neststructures.co.za'),
  title: { default: 'Nest Structures | Built to last. Built to grow.', template: '%s | Nest Structures' },
  description: 'Thoughtful Nutec homes, Wendy houses, outdoor structures and construction solutions built around you.',
  applicationName: 'Nest Structures',
  keywords: ['Nutec houses', 'Wendy houses', 'Vibracrete', 'construction', 'plumbing', 'electrical', 'flooring', 'painting', 'paving'],
  authors: [{ name: 'Nest Structures' }],
  creator: 'Nest Structures',
  publisher: 'Nest Structures',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: '/',
    siteName: 'Nest Structures',
    title: 'Nest Structures | Built to last. Built to grow.',
    description: 'Thoughtful Nutec homes, Wendy houses, outdoor structures and construction solutions built around you.',
    images: [{ url: '/logo-preloader.png', width: 600, height: 600, alt: 'Nest Structures logo' }],
  },
  twitter: {
    card: 'summary',
    title: 'Nest Structures | Built to last. Built to grow.',
    description: 'Thoughtful Nutec homes, Wendy houses, outdoor structures and construction solutions built around you.',
    images: ['/logo-preloader.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon-light-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-dark-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}
export const viewport: Viewport = { themeColor: '#174F35' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} bg-background`}>
      <body className="font-sans antialiased">
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Nest Structures',
            url: process.env.NEXT_PUBLIC_SITE_URL || 'https://neststructures.co.za',
            logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://neststructures.co.za'}/logo-preloader.png`,
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: '+27-71-901-2337',
              contactType: 'customer service',
              availableLanguage: ['English'],
            },
          }) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Nest Structures',
            url: process.env.NEXT_PUBLIC_SITE_URL || 'https://neststructures.co.za',
          }) }}
        />
        <Preloader />
        {children}
        <SiteCompliance />
      </body>
    </html>
  )
}
