'use client'

// ============================================================
// SCOOPZZ! — Floating Actions (replaces navbar)
// ============================================================
// Fixed bottom-right cluster: cart button (with count) + menu
// button that opens a fullscreen GSAP-animated overlay nav.
// No top navbar anywhere — this + the footer sitemap is the nav.

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingBag, Menu, X, Instagram } from 'lucide-react'
import { useCartStore } from '@/stores/cart.store'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/menu',    label: 'Menu',          num: '01' },
  { href: '/flavors', label: 'Papan Rasa',    num: '02' },
  { href: '/builder', label: 'Racik Sendiri', num: '03' },
  { href: '/custom',  label: 'Custom Order',  num: '04' },
  { href: '/about',   label: 'Tentang Kita',  num: '05' },
  { href: '/wall',    label: 'SCOOPZZ Wall',  num: '06' },
]

export default function FloatingActions() {
  const pathname = usePathname()
  const itemCount = useCartStore((s) => s.itemCount())
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close overlay on route change
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useGSAP(
    () => {
      const q = gsap.utils.selector(menuRef)

      // Initial hidden state (runs on mount, before any interaction)
      gsap.set(q('.fa-backdrop'), { autoAlpha: 0 })
      gsap.set(q('.fa-panel'), { yPercent: 100, autoAlpha: 0 })
      if (!open) return

      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .set(menuRef.current, { pointerEvents: 'auto' })
        .fromTo(q('.fa-backdrop'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
        .fromTo(
          q('.fa-panel'),
          { yPercent: 100, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: 'power4.inOut' },
          0.1
        )
        .fromTo(
          q('.fa-link'),
          { y: 40, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.06, duration: 0.5 },
          0.35
        )
        .fromTo(q('.fa-foot'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.7)
    },
    { scope: menuRef, dependencies: [open] }
  )

  function closeMenu() {
    const q = gsap.utils.selector(menuRef)
    gsap
      .timeline({ defaults: { ease: 'power3.inOut' }, onComplete: () => setOpen(false) })
      .to(q('.fa-link'), { y: 24, autoAlpha: 0, stagger: 0.03, duration: 0.25 }, 0)
      .to(q('.fa-panel'), { yPercent: 100, autoAlpha: 0, duration: 0.5 }, 0.1)
      .to(q('.fa-backdrop'), { autoAlpha: 0, duration: 0.4 }, 0.2)
  }

  return (
    <>
      {/* Fixed cluster */}
      <div className="fixed bottom-5 right-5 z-[60] flex flex-col gap-3 items-end">
        {/* Cart */}
        <Link
          href="/cart"
          aria-label={`Keranjang — ${itemCount} item`}
          className="relative flex items-center justify-center w-13 h-13 rounded-full bg-[#191512] text-[#F7F2E9] shadow-[4px_4px_0_#F2612F] hover:-translate-y-0.5 hover:bg-[#F2612F] hover:text-[#191512] transition-all duration-200"
          style={{ width: 52, height: 52 }}
        >
          <ShoppingBag size={20} />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#E8557E] text-white text-[10px] font-[800] w-5 h-5 rounded-full flex items-center justify-center leading-none border-2 border-[#EDE7DC]">
              {itemCount > 9 ? '9+' : itemCount}
            </span>
          )}
        </Link>

        {/* Menu toggle */}
        <button
          onClick={() => (open ? closeMenu() : setOpen(true))}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          className="flex items-center justify-center rounded-full bg-[#F2612F] text-[#191512] shadow-[4px_4px_0_#191512] hover:-translate-y-0.5 transition-all duration-200"
          style={{ width: 52, height: 52 }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Fullscreen overlay */}
      <div ref={menuRef}>
        {/* Backdrop */}
        <div
          className="fa-backdrop fixed inset-0 z-[55] bg-[#191512]/70 backdrop-blur-sm"
          onClick={closeMenu}
          aria-hidden="true"
        />

        {/* Panel */}
        <div className="fa-panel fixed inset-x-0 bottom-0 z-[56] bg-[#EDE7DC] rounded-t-[16px] overflow-hidden border-t-4 border-[#191512]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
            {/* Handle */}
            <div className="mx-auto w-12 h-1.5 bg-[#191512]/15 rounded-full mb-6 sm:mb-8" />

            <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
              {/* Big links */}
              <nav aria-label="Main" className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'fa-link group flex items-baseline gap-4 py-3 border-b border-[#191512]/10',
                      pathname === link.href
                        ? 'text-[#F2612F]'
                        : 'text-[#191512] hover:text-[#F2612F]'
                    )}
                  >
                    <span className="font-mono font-[700] text-[11px] tracking-widest opacity-40">
                      {link.num}
                    </span>
                    <span className="font-display text-[34px] sm:text-[44px] leading-none transition-transform duration-300 group-hover:translate-x-2">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </nav>

              {/* Side info */}
              <div className="fa-foot space-y-5">
                <p className="font-display text-[28px] leading-none text-[#191512]">
                  HIDUP
                  <br />
                  TERLALU SINGKAT
                  <br />
                  BUAT ES KRIM
                  <br />
                  MEMBOSANKAN.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Link href="/builder" className="btn-primary text-sm">
                    Racik Es Krim
                  </Link>
                  <Link href="/custom" className="btn-secondary text-sm">
                    Custom Order
                  </Link>
                </div>
                <a
                  href="https://instagram.com/scoopzz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-sans font-[700] text-sm text-[#F2612F] hover:text-[#191512] transition-colors"
                >
                  <Instagram size={15} />
                  @scoopzz
                </a>
                <p className="font-marker text-xs text-[#191512]/75 rotate-[-1deg]">
                  Jl. Rasa Enak No. 7, Depok — 11.00–22.00 WIB
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}