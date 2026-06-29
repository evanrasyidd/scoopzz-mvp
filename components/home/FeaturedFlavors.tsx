'use client'

// ============================================================
// SCOOPZZ! — Featured Flavors Section
// ============================================================

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { getFeaturedProducts } from '@/data/products'
import CategoryBadge from '@/components/shared/CategoryBadge'
import PriceTag from '@/components/shared/PriceTag'
import IceCreamArt, { variantFromId } from '@/components/shared/IceCreamArt'
import { CATEGORY_COLORS } from '@/data/flavors'
import { staggerContainer, staggerItem } from '@/lib/utils'

// ------------------------------------------------------------------
// Featured Product Card
// ------------------------------------------------------------------

function FeaturedCard({ product, index }: { product: ReturnType<typeof getFeaturedProducts>[number]; index: number }) {
  const bgColor = CATEGORY_COLORS[product.categoryId]

  return (
    <motion.article
      variants={staggerItem}
      className="group card flex-shrink-0 w-[260px] sm:w-auto overflow-hidden cursor-pointer"
    >
      <Link href={`/menu`} className="block">
        {/* Image placeholder */}
        <div
          className="h-[180px] flex items-center justify-center relative overflow-hidden"
          style={{ backgroundColor: `${bgColor}18` }}
        >
          {/* Variative ice cream illustration */}
          <div className="w-[110px] h-[110px]">
            <IceCreamArt color={bgColor} variant={variantFromId(product.id)} />
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-200" />

          {/* Category badge */}
          <div className="absolute top-3 left-3">
            <CategoryBadge category={product.categoryId} size="sm" />
          </div>

          {/* Index number — decorative */}
          <span
            className="absolute top-3 right-3 font-display text-[28px] leading-none opacity-20"
            style={{ color: bgColor }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Card body */}
        <div className="p-4 space-y-2">
          <h3 className="font-nunito font-[800] text-[15px] text-[#1A1A2E] group-hover:text-[#FF3EA5] transition-colors leading-tight">
            {product.name}
          </h3>
          <p className="font-nunito text-xs text-[#1A1A2E]/55 leading-relaxed line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between pt-1">
            <PriceTag amount={product.basePrice} size="md" />
            <span className="font-nunito font-[700] text-xs text-[#FF3EA5] flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
              Order <ArrowRight size={12} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

// ------------------------------------------------------------------
// Section
// ------------------------------------------------------------------

export default function FeaturedFlavors() {
  const featured = getFeaturedProducts().slice(0, 6)

  return (
    <section className="py-16 sm:py-20 bg-[#FAFAFA]" aria-labelledby="featured-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-8 sm:mb-10"
        >
          <div>
            <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#FF3EA5] mb-1">
              Today's Picks
            </p>
            <h2
              id="featured-heading"
              className="font-display text-[48px] sm:text-[56px] text-[#1A1A2E] leading-none"
            >
              MUST-TRY
              <br />
              FLAVORS
            </h2>
          </div>
          <Link
            href="/menu"
            className="hidden sm:flex items-center gap-1.5 font-nunito font-[800] text-sm text-[#FF3EA5] hover:text-[#1A1A2E] transition-colors group"
          >
            See all menu
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Cards — horizontal scroll mobile, 3-col desktop */}
        <div className="scroll-x lg:overflow-visible -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex lg:grid lg:grid-cols-3 gap-4 pb-2 lg:pb-0"
          >
            {featured.map((product, i) => (
              <FeaturedCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </div>

        {/* Mobile see all link */}
        <div className="flex justify-center mt-6 sm:hidden">
          <Link href="/menu" className="btn-secondary text-sm">
            See Full Menu
          </Link>
        </div>
      </div>
    </section>
  )
}
