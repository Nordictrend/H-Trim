'use client'

import { motion } from 'framer-motion'

const cards = [
  {
    num: '01',
    title: 'Moderne treningsutstyr',
    body: 'Vi investerer kontinuerlig i det beste utstyret fra ledende produsenter. Styrke, kondisjon og funksjonell trening — alt under ett tak.',
    icon: <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 6.5h11M6.5 17.5h11M4 12h16" /><circle cx="2" cy="12" r="1.5" /><circle cx="22" cy="12" r="1.5" /></svg>,
  },
  {
    num: '02',
    title: 'Personlig oppfølging',
    body: 'Sertifiserte personlige trenere hjelper deg nå målene dine. Skreddersydde programmer, løpende veiledning og motivasjon hele veien.',
    icon: <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  },
  {
    num: '03',
    title: 'Ernæring og livsstil',
    body: 'Vår ernæringsfysiolog veileder deg mot en sunnere livsstil. Matplaner tilpasset dine mål, enten det er vekttap, muskelvekst eller økt energi.',
    icon: <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" /><path d="M12 6v6l4 2" /></svg>,
  },
  {
    num: '04',
    title: 'For alle nivåer',
    body: 'Fra nybegynner til eliteutøver — H-TRIM er stedet for alle. Et inkluderende miljø der du kan vokse i ditt eget tempo.',
    icon: <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>,
  },
]

export default function FeatureCards() {
  return (
    <section style={{ background: '#0E1113', padding: '100px 0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#8AB42C', marginBottom: '14px' }}
          >
            Hvorfor H-TRIM
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="ht-heading"
            style={{ fontSize: 'clamp(28px, 3.8vw, 46px)', fontWeight: 800, color: '#fff', margin: 0 }}
          >
            Det beste valget for din helse
          </motion.h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '22px' }}>
          {cards.map((c, i) => (
            <motion.div
              key={c.num}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              style={{ background: '#181C1F', borderRadius: '20px', padding: '38px 32px', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'rgba(138,180,44,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8AB42C' }}>
                  {c.icon}
                </div>
                <span className="ht-heading" style={{ fontSize: '36px', fontWeight: 900, color: 'rgba(255,255,255,0.07)' }}>{c.num}</span>
              </div>
              <h3 className="ht-heading" style={{ fontSize: '18px', fontWeight: 700, color: '#fff', margin: 0 }}>{c.title}</h3>
              <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#9AA0A4', margin: 0 }}>{c.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
