import type { Metadata } from 'next'
import Image from 'next/image'
import StatsSection from '@/components/sections/StatsSection'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Om oss | H-TRIM',
  description: 'Les om H-TRIM — moderne fitness- og helsesenter på Sandstad, Hitra. Vår historie, verdier og team.',
}

const values = [
  {
    icon: '🏋️',
    title: 'Kvalitet',
    description: 'Vi investerer i det beste utstyret og den beste fagkompetansen for å gi deg optimale forutsetninger.',
  },
  {
    icon: '🌿',
    title: 'Helhet',
    description: 'Vi ser mennesket som en helhet — kropp, sinn og ernæring henger sammen og støtter hverandre.',
  },
  {
    icon: '🤝',
    title: 'Fellesskap',
    description: 'H-TRIM er et sted for alle. Vi bygger et inkluderende miljø der alle kan nå sine mål.',
  },
  {
    icon: '📈',
    title: 'Resultater',
    description: 'Vi er opptatt av at du faktisk opplever fremgang og resultater, ikke bare trives — selv om det også er viktig.',
  },
]

export default function OmOssPage() {
  return (
    <>
      <div className="pt-28 pb-0 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-16 border-b border-[#2A2A2A]">
            <div>
              <p className="text-[#6BBF3A] text-sm font-semibold uppercase tracking-widest mb-3">Om oss</p>
              <h1 className="text-5xl sm:text-6xl font-black text-white tracking-tight mb-6">
                Vår historie
              </h1>
              <div className="space-y-4 text-[#9CA3AF] leading-relaxed">
                <p>
                  H-TRIM ble etablert med en klar visjon: å skape det beste og mest komplette helsesenteret på Hitra. Vi tror at alle fortjener tilgang til et moderne treningsmiljø med høy kvalitet — uavhengig av erfaring og nivå.
                </p>
                <p>
                  Vår moderne bygning på Sandstad ble designet med tanke på åpenhet, lys og god atmosfære. Med 800 m² fordelt på treningssal, grupperom og wellnessavdeling har vi alt du trenger under ett tak.
                </p>
                <p>
                  Vi har et dedikert team av sertifiserte trenere, ernæringsfysiologer og wellness-eksperter som alle deler lidenskapen for å hjelpe deg nå dine mål.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#2A2A2A]">
              <Image
                src="/images/hero.png"
                alt="H-TRIM Sandstad"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>

      <StatsSection />

      {/* Values */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#6BBF3A] text-sm font-semibold uppercase tracking-widest mb-3">Våre verdier</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
              Hva vi tror på
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-[#1C1C1C] border border-[#2A2A2A] rounded-3xl p-7 text-center">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
