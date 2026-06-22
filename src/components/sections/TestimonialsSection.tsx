'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Marit Sundli',
    initials: 'MS',
    color: '#2d4a0e',
    date: '2023',
    text: 'H-TRIM har virkelig forandret hverdagen min. Utstyret er toppmoderne og personalet er alltid hyggelig og profesjonelt. Anbefales på det varmeste til alle som bor på Hitra!',
  },
  {
    name: 'Anders Brevik',
    initials: 'AB',
    color: '#0e2a4a',
    date: '2024',
    text: 'Fantastisk treningssenter med et inkluderende miljø. Jeg har trent her i over et år og resultatene har vært imponerende. Personlige trenere er kunnskapsrike og motiverende.',
  },
  {
    name: 'Ingrid Halten',
    initials: 'IH',
    color: '#4a0e2a',
    date: 'Familie',
    text: 'Familiemedlemskapet er en drøm! Hele familien kan trene, og det er noe for alle aldersgrupper. Barna elsker gruppetimene og vi foreldre nyter styrketreningen. Verdt hver krone!',
  },
]

const stars = (
  <span style={{ display: 'flex', gap: '3px' }}>
    {[1,2,3,4,5].map(i => (
      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#8AB42C">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </span>
)

const quoteIcon = (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" style={{ color: '#8AB42C', opacity: 0.35 }}>
    <path d="M10 8C6.69 8 4 10.69 4 14v10h10V14H7c0-1.65 1.35-3 3-3V8zm14 0c-3.31 0-6 2.69-6 6v10h10V14h-7c0-1.65 1.35-3 3-3V8z" fill="currentColor" />
  </svg>
)

export default function TestimonialsSection() {
  return (
    <section style={{ background: '#0E1113', padding: '100px 0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#8AB42C', marginBottom: '14px' }}
          >
            Hva sier våre medlemmer
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="ht-heading"
            style={{ fontSize: 'clamp(28px, 3.8vw, 46px)', fontWeight: 800, color: '#fff', margin: 0 }}
          >
            Ekte historier fra ekte mennesker
          </motion.h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '22px' }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ background: '#181C1F', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '20px', padding: '36px 30px', display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                {stars}
                {quoteIcon}
              </div>
              <p style={{ fontSize: '15.5px', lineHeight: 1.7, color: '#BFC4C8', margin: 0, flex: 1 }}>{t.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 800, color: '#fff', flexShrink: 0 }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#fff' }}>{t.name}</div>
                  <div style={{ fontSize: '13px', color: '#787E82' }}>Medlem siden {t.date}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
