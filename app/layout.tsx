import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingButtons from '@/components/FloatingButtons'

const inter = Inter({ subsets: ['latin'] })
const siteUrl = 'https://fastvisadocuments.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Fast Visa Consultant - Professional Visa Services in Dubai, UAE',
    template: '%s | Fast Visa Consultant'
  },
  description: 'Fast Visa Consultant offers professional visa and immigration consultancy services in Dubai, UAE. Expert guidance, fast processing, and trusted support for all your visa needs.',
  keywords: [
    'visa consultant Dubai',
    'fast visa services UAE',
    'Dubai visa consultancy',
    'immigration consultant Dubai',
    'visa services Dubai',
    'UAE visa processing',
    'Dubai immigration services',
    'professional visa consultant',
    'visa assistance Dubai',
    'Fast Visa Consultant'
  ],
  authors: [{ name: 'Fast Visa Consultant' }],
  creator: 'Fast Visa Consultant',
  publisher: 'Fast Visa Consultant',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: siteUrl,
    siteName: 'Fast Visa Consultant',
    title: 'Fast Visa Consultant - Professional Visa Services in Dubai, UAE',
    description: 'Professional visa and immigration consultancy services in Dubai. Expert guidance, fast processing, and trusted support.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Fast Visa Consultant Dubai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fast Visa Consultant - Professional Visa Services in Dubai',
    description: 'Expert visa and immigration consultancy services in Dubai, UAE',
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
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const canonicalPath = headers().get('x-canonical-path') ?? '/'

  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={`${siteUrl}${canonicalPath}`} />
      </head>
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  )
}
