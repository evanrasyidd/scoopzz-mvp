'use client'

// ============================================================
// SCOOPZZ! — Footer
// ============================================================

import Link from 'next/link'
import { Instagram, MapPin, Clock } from 'lucide-react'

const MENU_LINKS = [
  { href: '/menu',    label: 'Full Menu' },
  { href: '/flavors', label: 'Flavor Board' },
  { href: '/builder', label: 'Build Your Scoop' },
  { href: '/custom',  label: 'Custom Orders' },
  { href: '/wall',    label: 'SCOOPZZ Wall' },
]

const INFO_LINKS = [
  { href: '/about', label: 'Our Story' },
  { href: '/admin', label: 'Admin Panel' },
  { href: '/pos',   label: 'POS Kasir' },
]

export default function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-[#FAFAFA]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1 space-y-4">
          <h2 className="font-display text-[36px] text-[#FFE135] leading-none">
            SCOOPZZ!
          </h2>
          <p className="font-nunito text-sm text-white/60 max-w-[200px] leading-relaxed">
            Life's too short for boring ice cream.
          </p>
          <a
            href="https://instagram.com/scoopzz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-nunito font-[700] text-sm text-[#FF3EA5] hover:text-[#ff6bbf] transition-colors"
          >
            <Instagram size={16} />
            @scoopzz
          </a>
        </div>

        {/* Menu links */}
        <div>
          <h3 className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/40 mb-4">
            Menu
          </h3>
          <ul className="space-y-2.5">
            {MENU_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-nunito text-sm text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info links */}
        <div>
          <h3 className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/40 mb-4">
            Info
          </h3>
          <ul className="space-y-2.5">
            {INFO_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-nunito text-sm text-white/70 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Location & Hours */}
        <div className="space-y-4">
          <h3 className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/40">
            Find Us
          </h3>
          <div className="flex gap-2.5">
            <MapPin size={15} className="text-[#FF3EA5] mt-0.5 shrink-0" />
            <p className="font-nunito text-sm text-white/70 leading-relaxed">
              Jl. Rasa Enak No. 7<br />
              Depok, Jawa Barat
            </p>
          </div>
          <div className="flex gap-2.5">
            <Clock size={15} className="text-[#FF3EA5] mt-0.5 shrink-0" />
            <p className="font-nunito text-sm text-white/70 leading-relaxed">
              Senin – Minggu<br />
              11.00 – 22.00 WIB
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-nunito text-xs text-white/35">
            © {new Date().getFullYear()} SCOOPZZ! — Demo / Portfolio project.
          </p>
          <p className="font-nunito text-xs text-white/35">
            Built with Next.js 15 & 🍦
          </p>
        </div>
      </div>
    </footer>
  )
}
