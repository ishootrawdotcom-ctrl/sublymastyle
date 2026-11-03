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
      'max-video-preview': -1,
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
              '@type': ['LocalBusiness', 'ScreenPrintingShop'],
              '@id': `${siteUrl}#business`,
              name: 'Sublyma Style',
              founder: { '@type': 'Person', name: 'María Fernanda' },
              sameAs: ['https://www.instagram.com/sublymastyle/', siteUrl],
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
                { '@type': 'City', name: 'Puerto Cabello' },
                { '@type': 'City', name: 'San Joaquín' },
                { '@type': 'Country', name: 'Venezuela' },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Servicios de personalización Sublyma Style',
                itemListElement: [
                  'Franelas personalizadas',
                  'Impresión DTF',
                  'Sublimación personalizada',
                  'Merchandising corporativo',
                ].map((name, position) => ({
                  '@type': 'Offer',
                  position: position + 1,
                  itemOffered: { '@type': 'Service', name },
                })),
              },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: '¿Qué diferencia hay entre Sublimación e Impresión DTF?',
                  acceptedAnswer: { '@type': 'Answer', text: 'La principal diferencia radica en el tipo de tela y el acabado. La sublimación se fusiona directamente con los poros de telas de poliéster o de colores claros, dejando un acabado al tacto cero (sin textura) que nunca se cae ni se agrieta. Por su parte, la impresión DTF (Direct to Film) es un estampado de alta definición que se transfiere sobre cualquier tipo de tela (100% algodón, mezcla o poliéster) y sobre cualquier color (incluyendo franelas negras y oscuras), ofreciendo colores vibrantes, alta flexibilidad y excelente durabilidad al lavado. En Sublyma Style te asesoramos según tu proyecto para elegir la técnica ideal.' },
                },
                {
                  '@type': 'Question',
                  name: '¿Dónde hacer impresiones DTF y sublimación de alta calidad en Guacara o Valencia?',
                  acceptedAnswer: { '@type': 'Answer', text: 'En Sublyma Style, bajo la dirección de María Fernanda, ofrecemos servicios profesionales de sublimación, impresión DTF y franelas personalizadas con entregas y atención directa en Guacara, Valencia, San Diego, Los Guayos y todo el estado Carabobo.' },
                },
                {
                  '@type': 'Question',
                  name: '¿Cuál es el mejor taller para franelas personalizadas y regalos corporativos en Carabobo?',
                  acceptedAnswer: { '@type': 'Answer', text: 'Sublyma Style es especialista en merchandising corporativo, papelería, tazas, termos y franelas personalizadas para eventos, marcas y empresas en Carabobo, garantizando acabados de alta definición y entregas rápidas.' },
                },
                {
                  '@type': 'Question',
                  name: '¿Cómo puedo solicitar una cotización o hacer un pedido?',
                  acceptedAnswer: { '@type': 'Answer', text: 'Puedes solicitar tu cotización express directamente por nuestro botón de WhatsApp (0412-2984248) o enviándonos un mensaje en nuestro Instagram @sublymastyle. Te respondemos al instante con la asesoría de María Fernanda.' },
                },
              ],
            }),
          }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
