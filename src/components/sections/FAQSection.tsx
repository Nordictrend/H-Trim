'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const faqs = [
  {
    q: 'Hva er åpningstidene til H-TRIM?',
    a: 'Vi er åpne mandag til fredag kl. 07:00–21:00, og lørdag–søndag kl. 09:00–18:00. I helligdager kan åpningstidene variere — sjekk vår nettside eller ring oss for oppdatert informasjon.',
  },
  {
    q: 'Er det bindingstid på abonnementet?',
    a: 'De to første månedene er det bindingstid. Etter det kan du si opp med én måneds varsel. Vi ønsker at du skal trives og trene hos oss fordi du vil, ikke fordi du er bundet.',
  },
  {
    q: 'Kan jeg prøve treningssenteret gratis?',
    a: 'Absolutt! Vi tilbyr én gratis prøvetime for alle nye interesserte. Du kan prøve alle fasiliteter og få en innføring av en av våre trenere. Kontakt oss for å avtale tid.',
  },
  {
    q: 'Er det parkering ved H-TRIM?',
    a: 'Ja, vi har gratis parkering rett utenfor inngangen — god plass for alle. Det er også sykkelparkering tilgjengelig.',
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      style={{ borderRadius: '16px', border: `1px solid ${open ? 'rgba(138,180,44,0.35)' : 'rgba(255,255,255,0.07)'}`, background: '#181C1F', overflow: 'hidden', transition: 'border-color .3s ease' }}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '24px 28px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left' }}
      >
        <span style={{ fontSize: '17px', fontWeight: 700, color: '#fff', lineHeight: 1.4 }}>{q}</span>
        <span
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', color: '#8AB42C', flexShrink: 0, transition: 'transform .35s ease', transform: open ? 'rotate(135deg)' : 'rotate(0deg)' }}
        >
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16M4 12h16" />
          </svg>
        </span>
      </button>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}
          style={{ padding: '0 28px 24px', fontSize: '15.5px', lineHeight: 1.7, color: '#9AA0A4' }}
        >
          {a}
        </motion.div>
      )}
    </div>
  )
}

interface FAQSectionProps { compact?: boolean; title?: string; noHeading?: boolean }

export default function FAQSection({ compact = false, title = 'Vanlige spørsmål', noHeading = false }: FAQSectionProps) {
  void compact
  return (
    <section style={{ background: '#0E1113', padding: '100px 0' }}>
      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          {!noHeading && (
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#8AB42C', marginBottom: '14px' }}
          >
            FAQ
          </motion.p>
          )}
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="ht-heading"
            style={{ fontSize: 'clamp(28px, 3.8vw, 46px)', fontWeight: 800, color: '#fff', margin: 0 }}
          >
            {title}
          </motion.h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {faqs.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    </section>
  )
}
