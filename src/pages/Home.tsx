import Hero from '@/components/home/Hero'
import TrustStrip from '@/components/home/TrustStrip'
import CategoriesShowcase from '@/components/home/CategoriesShowcase'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import EngineeringPillars from '@/components/home/EngineeringPillars'
import GalleryPreview from '@/components/home/GalleryPreview'
import CTASection from '@/components/home/CTASection'

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoriesShowcase />
      <FeaturedProducts />
      <EngineeringPillars />
      <GalleryPreview />
      <CTASection />
    </>
  )
}
