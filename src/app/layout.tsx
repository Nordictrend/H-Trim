import type { Metadata } from 'next'
import { Schibsted_Grotesk, Manrope } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const schibsted = Schibsted_Grotesk({
  variable: '--font-schibsted',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://h-trim.no'),
  title: 'H-TRIM | Fitness & Helsesenter på Sandstad',
  description: 'Moderne treningssenter på Sandstad med fokus på trening, ernæring og helse. Styrketrening, gruppetrening, wellness og personlig oppfølging på Hitra.',
  keywords: ['treningssenter', 'fitness', 'helse', 'Sandstad', 'Hitra', 'styrketrening', 'wellness', 'ernæring'],
  openGraph: {
    title: 'H-TRIM | Fitness & Helsesenter på Sandstad',
    description: 'Moderne treningssenter på Sandstad med fokus på trening, ernæring og helse.',
    url: 'https://h-trim.no',
    siteName: 'H-TRIM',
    locale: 'nb_NO',
    type: 'website',
    images: [{ url: '/images/hero.png', width: 1440, height: 768, alt: 'H-TRIM Fitness & Helsesenter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'H-TRIM | Fitness & Helsesenter på Sandstad',
    description: 'Moderne treningssenter på Sandstad med fokus på trening, ernæring og helse.',
    images: ['/images/hero.png'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nb" className={`${schibsted.variable} ${manrope.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
