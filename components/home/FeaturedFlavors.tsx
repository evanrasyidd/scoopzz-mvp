'use client'

// ============================================================
// SCOOPZZ! — Featured Flavors (sticker-bomb cards)
// ============================================================

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getFeaturedProducts } from '@/data/products'
import PriceTag from '@/components/shared/PriceTag'
import IceCreamArt, { variantFromId } from '@/components/shared/IceCreamArt'
import { CATEGORY_COLORS } from '@/data/flavors'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const TILTS = ['-rotate-1', 'rotate-2', 'rotate-[-1.5deg]', 'rotate-1', 'rotate-[-2deg]', 'rotate-1.5']

// ------------------------------------------------------------------
// Sticker Card
// ------------------------------------------------------------------

function StickerCard({
  product,
  index,
}: {
  product: ReturnType<typeof getFeaturedProducts>[number]
  index: number
}) {
  const bgColor = CATEGORY_COLORS[product.categoryId]

  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1',
        TILTS[index % TILTS.length]
      )}
      style={{
        backgroundColor: bgColor,
        border: '3px solid var(--ink)',
        borderRadius: 16,
        boxShadow: '6px 6px 0 var(--ink)',
      }}
    >
      <Link href="/menu" className="block flex-1 flex flex-col">
        {/* Tape strip */}
        <div className="tape -top-2 left-1/2 -translate-x-1/2 rotate-[-4deg]" />

        {/* Art — ink on full color */}
        <div className="h-[150px] flex items-center justify-center relative overflow-hidden">
          <div className="w-[100px] h-[100px] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
            <IceCreamArt color="#191512" variant={variantFromId(product.id)} />
          </div>

          <span
            className="absolute top-2 right-3 font-display text-3xl text-[#191512]/30"
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Body — paper panel torn onto color */}
        <div className="relative bg-[#F7F2E9] border-t-[3px] border-[#191512] p-4 space-y-2 flex-1 flex flex-col">
          <div className="absolute -top-[9px] left-4 w-3 h-3 rotate-45 border-l-[3px] border-t-[3px] border-[#191512] bg-[#F7F2E9]" />

          <h3 className="font-sans font-[800] text-[15px] text-[#191512] group-hover:text-[#D6472B] transition-colors leading-tight">
            {product.name}
          </h3>
          <p className="font-sans text-xs text-[#191512]/75 leading-relaxed line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between pt-1 mt-auto border-t border-dashed border-[#191512]/30">
            <PriceTag amount={product.basePrice} size="md" />
            <span className="font-mono font-[700] text-xs text-[#D6472B] flex items-center gap-0.5">
              Pesan <ArrowRight size={12} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}

// ------------------------------------------------------------------
// Section
// ------------------------------------------------------------------

export default function FeaturedFlavors() {
  const root = useRef<HTMLElement>(null)
  const featured = getFeaturedProducts().slice(0, 6)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      // Cards scatter in like thrown stickers
      gsap.fromTo(
        q('.ff-card'),
        {
          scale: 0.6,
          rotate: () => gsap.utils.random(-14, 14),
          x: () => gsap.utils.random(-40, 40),
          y: 60,
          autoAlpha: 0,
        },
        {
          scale: 1,
          rotate: 0,
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: 'back.out(1.4)',
          stagger: 0.09,
          scrollTrigger: { trigger: q('.ff-grid'), start: 'top 82%', once: true },
        }
      )

      // Header slams
      gsap.fromTo(
        q('.ff-headline'),
        { yPercent: 120 },
        {
          yPercent: 0,
          duration: 0.7,
          ease: 'power4.out',
          scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
        }
      )
      gsap.fromTo(
        q('.ff-eyebrow'),
        { autoAlpha: 0, x: -20 },
        { autoAlpha: 1, x: 0, duration: 0.5, scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } }
      )

      // Scrub parallax: cards drift up subtly as section scrolls through
      // (gives the sticker wall depth without hurting the once-in reveal)
      gsap.fromTo(
        q('.ff-card'),
        { yPercent: 6 },
        {
          yPercent: -6,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: {
            trigger: q('.ff-grid'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      )

      // Background word parallax layer for depth
      gsap.fromTo(
        q('.ff-bgword'),
        { yPercent: 25 },
        {
          yPercent: -25,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      )
    },
    { scope: root }
  )

  return (
    <section ref={root} className="relative py-20 sm:py-28 bg-[#E8557E] overflow-hidden" aria-labelledby="featured-heading">
      {/* Giant background word */}
      <div
        aria-hidden="true"
        className="ff-bgword pointer-events-none absolute top-10 left-0 right-0 text-center select-none will-change-transform"
      >
        <span className="font-display text-[22vw] leading-none text-[#191512]/[0.035] tracking-tight whitespace-nowrap">
          SCOOPZZ!
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="ff-eyebrow inline-block bg-[#191512] text-[#E7C44D] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-4">
              PILIHAN HARI INI
            </p>
            <h2
              id="featured-heading"
              className="ff-headline font-display text-[56px] sm:text-[76px] text-[#191512] leading-[0.9]"
            >
              RASA
              <br />
              WAJIB COBA
            </h2>
          </div>
          <Link
            href="/menu"
            className="hidden sm:flex items-center gap-1.5 font-mono font-[700] text-sm text-[#191512] hover:text-[#E7C44D] transition-colors group"
          >
            lihat semua menu
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Cards */}
        <div className="scroll-x lg:overflow-visible -mx-5 px-5 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
          <div className="ff-grid flex lg:grid lg:grid-cols-3 gap-5 pb-4 lg:pb-0">
            {featured.map((product, i) => (
              <div key={product.id} className="ff-card flex-shrink-0 w-[260px] sm:w-auto">
                <StickerCard product={product} index={i} />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile see all */}
        <div className="flex justify-center mt-9 sm:hidden">
          <Link href="/menu" className="btn-secondary text-sm">
            Lihat Menu Lengkap
          </Link>
        </div>
      </div>
    </section>
  )
}