import type { Metadata } from 'next'
import MembershipSection from '@/components/sections/MembershipSection'
import FAQSection from '@/components/sections/FAQSection'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Abonnement | H-TRIM',
  description: 'Velg ditt abonnement hos H-TRIM. Basis, Premium og Elite — for alle nivåer og behov. Gratis prøvetime for nye medlemmer.',
}

const faqMedlemskap = [
  {
    question: 'Kan jeg fryse abonnementet mitt?',
    answer: 'Ja, du kan fryse abonnementet i inntil 3 måneder per år ved dokumentert sykdom eller skade. Kontakt oss for mer informasjon.',
  },
  {
    question: 'Hva er inkludert i prøvetimen?',
    answer: 'Prøvetimen inkluderer full tilgang til alle treningsfasiliteter i én dag, samt en omvisning og innledende veiledning fra en av våre trenere.',
  },
  {
    question: 'Kan jeg dele abonnementet med andre?',
    answer: 'Nei, abonnementet er personlig og kan ikke deles. Familiemedlemmer eller venner som ønsker å trene hos oss kan melde seg inn separat — vi har ingen familierabatter per nå, men ta kontakt for bedriftsavtaler.',
  },
]

export default function MedlemskapPage() {
  return (
    <>
      <div className="pt-28 pb-12 bg-[#0A0A0A] border-b border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#6BBF3A] text-sm font-semibold uppercase tracking-widest mb-3">Abonnement</p>
          <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Finn ditt abonnement
          </h1>
          <p className="text-[#9CA3AF] text-lg max-w-xl">
            Ingen bindingstid etter to måneder. Gratis prøvetime for nye medlemmer.
          </p>
        </div>
      </div>
      <MembershipSection />
      <FAQSection title="Spørsmål om abonnement" compact />
      <ContactSection />
    </>
  )
}
