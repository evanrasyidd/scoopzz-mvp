// ============================================================
// SCOOPZZ! — Home Page
// ============================================================

import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import FeaturedFlavors from '@/components/home/FeaturedFlavors'
import FlavorBoardTeaser from '@/components/home/FlavorBoardTeaser'
import HowItWorks from '@/components/home/HowItWorks'
import CustomOrderBanner from '@/components/home/CustomOrderBanner'

export const metadata: Metadata = {
  title: "SCOOPZZ! — Life's too short for boring ice cream.",
  description:
    'Premium artisan ice cream with bold flavors, a Scoop Builder, and custom orders. Order online with easy checkout.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedFlavors />
      <FlavorBoardTeaser />
      <HowItWorks />
      <CustomOrderBanner />
    </>
  )
}
