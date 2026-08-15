// ============================================================
// SCOOPZZ! — Robots
// ============================================================
// Keep internal pages (admin dashboard, POS) out of search
// engines while allowing the public site to be indexed.

import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/pos'],
      },
    ],
  }
}
