import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://orso-story.com'),
  title: 'Orso Story - La peluche qui raconte vos histoires | Kickstarter',
  description: 'Créez des histoires personnalisées qui transmettent vos valeurs. Racontées par la voix de ceux que votre enfant aime. Soutenez-nous sur Kickstarter !',
  keywords: 'peluche connectée, histoires personnalisées, Kickstarter, jouet éducatif, enfant, famille',
  authors: [{ name: 'Orso Story Team' }],
  openGraph: {
    title: 'Orso Story - La peluche qui raconte vos histoires',
    description: 'Découvrez la première peluche qui raconte des histoires personnalisées avec la voix de vos proches',
    url: 'https://orso-story.com',
    siteName: 'Orso Story',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Orso Story - Peluche connectée',
      },
    ],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Orso Story - La peluche qui raconte vos histoires',
    description: 'Soutenez-nous sur Kickstarter !',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300..700&display=swap" rel="stylesheet" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}