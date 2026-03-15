import { HeroSection } from "@/components/hero-section"
import { FeatureIcons } from "@/components/feature-icons"
import { ProductGrid } from "@/components/product-grid"
import { MissionSection } from "@/components/mission-section"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureIcons />
      <ProductGrid />
      <MissionSection />
      <CTASection />
    </>
  )
}
