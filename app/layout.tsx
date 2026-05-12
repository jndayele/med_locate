import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import { Providers } from '@/components/providers'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'MedLocate - Find Medicine Near You in Ghana',
    template: '%s | MedLocate Ghana',
  },
  description:
    'Search for any drug and instantly find nearby pharmacies that have it in stock. Reserve your medicine online with MedLocate.',
  keywords: [
    'pharmacy Ghana',
    'find medicine Ghana',
    'drug availability',
    'buy medicine online Ghana',
    'pharmacy locator',
    'medicine finder',
  ],
  authors: [{ name: 'MedLocate' }],
  creator: 'MedLocate',
  publisher: 'MedLocate',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: 'https://medlocate.app',
    siteName: 'MedLocate',
    title: 'MedLocate - Find Medicine Near You in Ghana',
    description:
      'Search for any drug and instantly find nearby pharmacies that have it in stock. Reserve your medicine online with MedLocate.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'MedLocate - Ghana\'s Medicine Finder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MedLocate - Find Medicine Near You in Ghana',
    description:
      'Search for any drug and instantly find nearby pharmacies that have it in stock. Reserve your medicine online with MedLocate.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A7C6E',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'MedicalOrganization',
              name: 'MedLocate',
              url: 'https://medlocate.app',
              description:
                'Search for any drug and instantly find nearby pharmacies that have it in stock in Ghana.',
              areaServed: 'Ghana',
              serviceType: 'Pharmacy Locator',
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'white',
                border: '1px solid var(--color-border)',
                borderRadius: '12px',
              },
            }}
          />
        </Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
