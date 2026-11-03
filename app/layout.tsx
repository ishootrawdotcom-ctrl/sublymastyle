import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = 'https://sublymastyle.vercel.app'
const siteTitle = 'Sublyma Style | Sublimación, Franelas Personalizadas y DTF en Guacara y Valencia'
const siteDescription = 'Personalización de franelas, tazas, impresión DTF y regalos corporativos en Guacara y Valencia, Carabobo. Calidad profesional y atención rápida por WhatsApp.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    'sublimación Guacara',
    'franelas personalizadas Valencia',
    'impresión DTF Carabobo',
    'regalos personalizados',
    'merchandising corporativo',
  ],
  authors: [{ name: 'Sublyma Style' }],
  creator: 'Sublyma Style',
  publisher: 'Sublyma Style',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_VE',
    url: siteUrl,
    siteName: 'Sublyma Style',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/sublyma-logo.png',
        width: 1200,
        height: 630,
        alt: 'Sublyma Style | Sublimación y personalización',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/sublyma-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  generator: 'v0.app',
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
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': `${siteUrl}#business`,
              name: 'Sublyma Style',
              url: siteUrl,
              image: `${siteUrl}/sublyma-logo.png`,
              logo: `${siteUrl}/sublyma-style-logo.png`,
              description: siteDescription,
              telephone: '+58 412-2984248',
              priceRange: '$$',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Guacara',
                addressRegion: 'Carabobo',
                addressCountry: 'VE',
              },
              areaServed: [
                { '@type': 'City', name: 'Guacara' },
                { '@type': 'City', name: 'Valencia' },
                { '@type': 'AdministrativeArea', name: 'Carabobo' },
              ],
              makesOffer: [
                'Sublimación personalizada',
                'Franelas personalizadas',
                'Impresión DTF',
                'Tazas y termos personalizados',
                'Regalos corporativos',
                'Merchandising corporativo',
              ].map((name) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name },
              })),
            }),
          }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
