import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Analytics from '@/components/Analytics'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Frame & Flow - Where creativity meets clarity',
    template: '%s | Frame & Flow'
  },
  description: 'Professional graphic design services that bring your vision to life. Brand identity, web design, and creative solutions.',
  keywords: ['graphic design', 'brand identity', 'web design', 'creative services', 'portfolio'],
  authors: [{ name: 'Frame & Flow' }],
  creator: 'Frame & Flow',
  publisher: 'Frame & Flow',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: 'Frame & Flow - Where creativity meets clarity',
    description: 'Professional graphic design services that bring your vision to life. Brand identity, web design, and creative solutions.',
    siteName: 'Frame & Flow',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Frame & Flow - Professional Graphic Design',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frame & Flow - Where creativity meets clarity',
    description: 'Professional graphic design services that bring your vision to life.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-body antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}