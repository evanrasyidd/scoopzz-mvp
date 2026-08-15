'use client'

// ============================================================
// SCOOPZZ! — Footer (full sitemap, no navbar anymore)
// ============================================================

import Link from 'next/link'
import { Instagram, MapPin, Clock } from 'lucide-react'

const MENU_LINKS = [
  { href: '/',       label: 'Beranda' },
  { href: '/menu',    label: 'Menu Lengkap' },
  { href: '/flavors', label: 'Papan Rasa' },
  { href: '/builder', label: 'Racik Es Krim' },
  { href: '/custom',  label: 'Custom Order' },
  { href: '/wall',    label: 'SCOOPZZ Wall' },
]

const INFO_LINKS = [
  { href: '/about', label: 'Tentang Kita' },
  { href: '/cart',  label: 'Keranjang & Checkout' },
]

const UTIL_LINKS = [
  { href: '/admin', label: 'Panel Admin' },
  { href: '/pos',   label: 'POS Kasir' },
]

export default function Footer() {
  return (
    <footer className="bg-[#191512] text-[#EDE7DC] overflow-hidden">
      {/* Grunge wordmark strip */}
      <div aria-hidden="true" className="relative border-b-2 border-[#EDE7DC]/10">
        <p className="font-display text-[16vw] leading-none text-[#EDE7DC]/[0.04] tracking-tight text-center select-none py-2">
          SCOOPZZ!
        </p>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1 space-y-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="group">
              <h2 className="font-display text-[44px] text-[#E7C44D] leading-none transition-colors group-hover:text-white">
                SCOOPZZ!
              </h2>
            </Link>
            <span className="inline-block border-2 border-[#D6472B] text-[#D6472B] font-mono font-[700] text-[10px] tracking-widest px-2 py-0.5 rotate-[4deg]">
              EST. 2022
            </span>
          </div>
          <p className="font-sans text-sm text-white/60 max-w-[220px] leading-relaxed">
            Hidup terlalu singkat buat es krim yang membosankan. Batch kecil, bahan
            asli, tanpa isian.
          </p>
          <a
            href="https://instagram.com/scoopzz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans font-[700] text-sm text-[#E8557E] hover:text-[#E7C44D] transition-colors"
          >
            <Instagram size={16} />
            @scoopzz
          </a>
        </div>

        {/* Menu links */}
        <div>
          <h3 className="font-sans font-[800] text-xs uppercase tracking-widest text-white/40 mb-4">
            Menu
          </h3>
          <ul className="space-y-2.5">
            {MENU_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-sm text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info links */}
        <div>
          <h3 className="font-sans font-[800] text-xs uppercase tracking-widest text-white/40 mb-4">
            Info
          </h3>
          <ul className="space-y-2.5">
            {INFO_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-sm text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="font-sans font-[800] text-xs uppercase tracking-widest text-white/40 mt-7 mb-4">
            Internal
          </h3>
          <ul className="space-y-2.5">
            {UTIL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-sans text-sm text-white/45 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Location & Hours */}
        <div className="space-y-4">
          <h3 className="font-sans font-[800] text-xs uppercase tracking-widest text-white/40">
            Temukan Kami
          </h3>
          <div className="flex gap-2.5">
            <MapPin size={15} className="text-[#E7C44D] mt-0.5 shrink-0" />
            <p className="font-sans text-sm text-white/70 leading-relaxed">
              Jl. Rasa Enak No. 7
              <br />
              Depok, Jawa Barat
            </p>
          </div>
          <div className="flex gap-2.5">
            <Clock size={15} className="text-[#E7C44D] mt-0.5 shrink-0" />
            <p className="font-sans text-sm text-white/70 leading-relaxed">
              Senin – Minggu
              <br />
              11.00 – 22.00 WIB
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8 bg-[#0F0D0A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-sans text-xs text-white/35">
            © {new Date().getFullYear()} SCOOPZZ! — Proyek demo / portofolio.
          </p>
          <p className="font-marker text-xs text-[#E8557E] rotate-[-1deg]">
            dibikin pakai Next.js 15, GSAP &amp; butter yang banyak
          </p>
        </div>
      </div>
    </footer>
  )
}