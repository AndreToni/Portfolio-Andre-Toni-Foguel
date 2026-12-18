import type { Metadata, Viewport } from 'next'
import { Big_Shoulders } from 'next/font/google'
import { Preloader } from '@/components/layout/Preloader/Preloader'
import { Header } from '@/components/layout/Header/Header'
import { Footer } from '@/components/layout/Footer/Footer'
import { VLibras } from '@/components/ui/VLibras/VLibras'
import { CookieConsent } from '@/components/ui/CookieConsent/CookieConsent'
import { ChromeVisibilityProvider } from '@/contexts/ChromeVisibilityContext'
import { SHARE_IMAGE } from '@/content/share'
import '@/styles/globals.css'

/* ─── Google Fonts via next/font (zero layout shift) ─── */
// Big Shoulders — fonte display para headings e labels
const bigShoulders = Big_Shoulders({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-big-shoulders',
  display: 'swap',
})

// Body font → Switzer via Fontshare CDN (ver <link> no RootLayout)

/* ─── Metadata ─── */
export const metadata: Metadata = {
  title: {
    default: 'Toni Foguel — Product Designer & Design Engineer',
    template: '%s | Toni Foguel',
  },
  description:
    'Product Designer especializado em sistemas de design, produtos digitais e aplicação de IA no processo de Design. Acredito que design de excelência nasce da interseção entre estratégia, sistemas e empatia.',
  keywords: [
    'Design Lead',
    'Product Designer',
    'Design System',
    'UX Design',
    'UI Design',
    'Toni Foguel',
  ],
  authors: [{ name: 'Toni Foguel' }],
  creator: 'Toni Foguel',
  icons: {
    icon: [
      { url: '/brand/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/brand/favicon.svg',
    shortcut: '/brand/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'Toni Foguel — Product Designer & Design Engineer',
    description:
      'Product Designer especializado em sistemas de design, produtos digitais e aplicação de IA no processo de Design.',
    siteName: 'Toni Foguel',
    images: [SHARE_IMAGE], // banner em public/brand/og-banner.png
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Toni Foguel — Product Designer & Design Engineer',
    description:
      'Product Designer especializado em sistemas de design, produtos digitais e aplicação de IA no processo de Design',
    images: [SHARE_IMAGE], // banner em public/brand/og-banner.png
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
}

/* ─── Root Layout ─── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="pt-BR"
      className={bigShoulders.variable}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=switzer@300,400,500,600,700&display=swap"
        />
      </head>
      <body>
        <ChromeVisibilityProvider>
          <Preloader />
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <VLibras />
          <CookieConsent />
        </ChromeVisibilityProvider>
      </body>
    </html>
  )
}
