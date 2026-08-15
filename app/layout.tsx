// ============================================================
// SCOOPZZ! — Root Layout
// ============================================================

import type { Metadata, Viewport } from 'next'
import { Anton, Space_Grotesk, Permanent_Marker, Space_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

// ------------------------------------------------------------------
// Fonts
// ------------------------------------------------------------------

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const permanentMarker = Permanent_Marker({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-permanent-marker',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

// ------------------------------------------------------------------
// Metadata
// ------------------------------------------------------------------

export const metadata: Metadata = {
  title: {
    default: 'SCOOPZZ! — Ice cream, but make it memorable.',
    template: '%s | SCOOPZZ!',
  },
  description:
    'Small-batch ice cream made with real fruit, proper butter, and zero filler. Build your own scoop or grab something off the wall.',
  keywords: ['ice cream', 'small batch', 'es krim', 'artisanal', 'scoopzz'],
  openGraph: {
    title: 'SCOOPZZ!',
    description: 'Small-batch ice cream, built to order.',
    type: 'website',
    locale: 'id_ID',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F2612F',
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
      className={`${anton.variable} ${spaceGrotesk.variable} ${permanentMarker.variable} ${spaceMono.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}