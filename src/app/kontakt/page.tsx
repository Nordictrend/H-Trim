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
      <div className="ht-page-top" />
      <ContactSection noHeading />
      <FAQSection compact />
    </>
  )
}
