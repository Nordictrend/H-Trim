import type { Metadata } from 'next'
import FacilitiesSection from '@/components/sections/FacilitiesSection'
import StatsSection from '@/components/sections/StatsSection'
import GallerySection from '@/components/sections/GallerySection'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Fasiliteter | H-TRIM',
  description: 'Utforsk H-TRIMs toppmoderne fasiliteter. Styrkesal, kardiorom, gruppetrening og wellness-seksjon — alt under ett tak på Sandstad.',
}

export default function FasiliteterPage() {
  return (
    <>
      <div className="ht-page-top" />
      <FacilitiesSection noHeading />
      <StatsSection />
      <GallerySection />
      <ContactSection />
    </>
  )
}
