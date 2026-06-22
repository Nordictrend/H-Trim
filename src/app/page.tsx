import Hero from '@/components/sections/Hero'
import FeatureCards from '@/components/sections/FeatureCards'
import FacilitiesSection from '@/components/sections/FacilitiesSection'
import MembershipSection from '@/components/sections/MembershipSection'
import WellnessSection from '@/components/sections/WellnessSection'
import GallerySection from '@/components/sections/GallerySection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import FAQSection from '@/components/sections/FAQSection'
import ContactSection from '@/components/sections/ContactSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureCards />
      <FacilitiesSection />
      <MembershipSection />
      <WellnessSection />
      <GallerySection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  )
}
