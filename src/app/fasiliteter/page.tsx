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
      <div className="pt-28 pb-12 bg-[#0A0A0A] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#6BBF3A] text-sm font-semibold uppercase tracking-widest mb-3">Fasiliteter</p>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Toppmoderne utstyr
          </h1>
          <p className="text-[#9CA3AF] text-lg max-w-xl">
            Over 800 m² med moderne treningsutstyr, grupperom og wellnessfasiliteter.
          </p>
        </div>
      </div>
      <FacilitiesSection />
      <StatsSection />
      <GallerySection />
      <ContactSection />
    </>
  )
}
