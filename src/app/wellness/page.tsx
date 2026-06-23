import type { Metadata } from 'next'
import WellnessSection from '@/components/sections/WellnessSection'
import FAQSection from '@/components/sections/FAQSection'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Wellness | H-TRIM',
  description: 'Wellness, ernæring og restitusjon på H-TRIM. Sauna, massasje, personlig trener og ernæringsveiledning for din totale helse.',
}

const wellnessFaq = [
  {
    question: 'Trenger jeg å bestille massasje på forhånd?',
    answer: 'Ja, massasjetimer må bestilles minimum 24 timer i forveien. Bestill via vår app, telefon eller i resepsjonen.',
  },
  {
    question: 'Er sauna og dampbad inkludert i alle abonnement?',
    answer: 'Sauna og dampbad er inkludert fra Premium-abonnementet. Basis-medlemmer kan kjøpe dagspass til wellnessavdelingen for 100 kr.',
  },
  {
    question: 'Hva er aldersgrensen for wellnessfasilitetene?',
    answer: 'For å bruke sauna og dampbad må du være minimum 16 år. Mindfulness-kurs er åpne for alle over 15 år.',
  },
  {
    question: 'Kan jeg benytte meg av ernæringsveiledning uten abonnement?',
    answer: 'Ja, vi tilbyr enkelt-konsultasjoner med vår ernæringsfysiolog for 800 kr per time, uten krav om abonnement.',
  },
]

export default function WellnessPage() {
  return (
    <>
      <div className="ht-page-top" />
      <WellnessSection noHeading />
      <FAQSection title="Spørsmål om wellness" compact />
      <ContactSection />
    </>
  )
}
