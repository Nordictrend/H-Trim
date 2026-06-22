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
      <div className="pt-28 pb-12 bg-[#0A0A0A] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#6BBF3A] text-sm font-semibold uppercase tracking-widest mb-3">Wellness</p>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Mer enn trening
          </h1>
          <p className="text-[#9CA3AF] text-lg max-w-xl">
            Din totale helse — kropp og sinn i balanse med våre wellness- og helsetjenester.
          </p>
        </div>
      </div>
      <WellnessSection />
      <FAQSection title="Spørsmål om wellness" compact />
      <ContactSection />
    </>
  )
}
