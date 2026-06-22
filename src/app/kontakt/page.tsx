import type { Metadata } from 'next'
import ContactSection from '@/components/sections/ContactSection'
import FAQSection from '@/components/sections/FAQSection'

export const metadata: Metadata = {
  title: 'Kontakt | H-TRIM',
  description: 'Ta kontakt med H-TRIM på Sandstad. Telefon, e-post, åpningstider og adresse. Book gratis prøvetime eller omvisning.',
}

export default function KontaktPage() {
  return (
    <>
      <div className="pt-28 pb-12 bg-[#0A0A0A] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#6BBF3A] text-sm font-semibold uppercase tracking-widest mb-3">Kontakt</p>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Ta kontakt
          </h1>
          <p className="text-[#9CA3AF] text-lg max-w-xl">
            Vi svarer raskt på alle henvendelser. Kom innom, ring eller send oss en melding.
          </p>
        </div>
      </div>
      <ContactSection />
      <FAQSection compact />
    </>
  )
}
