// ============================================================
// SCOOPZZ! — Root Layout
// ============================================================

import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Nunito } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

// ------------------------------------------------------------------
// Fonts
// ------------------------------------------------------------------

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
})

const nunito = Nunito({
  weight: ['400', '700', '800'],
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})

// ------------------------------------------------------------------
// Metadata
// ------------------------------------------------------------------

export const metadata: Metadata = {
  title: {
    default: 'SCOOPZZ! — Life\'s too short for boring ice cream.',
    template: '%s | SCOOPZZ!',
  },
  description:
    'Premium artisan ice cream with bold flavors, custom orders, and a Scoop Builder. Order online with easy checkout.',
  keywords: ['ice cream', 'artisan', 'custom order', 'es krim premium', 'scoopzz'],
  openGraph: {
    title: 'SCOOPZZ!',
    description: 'Life\'s too short for boring ice cream.',
    type: 'website',
    locale: 'id_ID',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FF3EA5',
}

// ------------------------------------------------------------------
// Root Layout
// ------------------------------------------------------------------

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="id"
      className={`${bebasNeue.variable} ${nunito.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
