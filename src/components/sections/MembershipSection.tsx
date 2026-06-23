'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const plans = [
  {
    name: 'Basis', price: '449', period: '/mnd',
    features: ['Fri tilgang til treningssalen', 'Garderobe og dusj', 'Gratis parkering', 'App-tilgang', 'Velkomstveiledning'],
  },
  {
    name: 'Premium', price: '649', period: '/mnd',
    popular: true,
    features: ['Alt i Basis', 'Ubegrenset gruppetrening', 'Sauna og dampbad', 'Månedlig ernæringsveiledning', '2 PT-timer per kvartal', 'Prioritert booking'],
  },
  {
    name: 'Familie', price: '1099', period: '/mnd',
    features: ['Alt i Premium', 'Opptil 4 familiemedlemmer', 'Fleksible åpningstider', 'Familieprogram', 'Dedikert kontaktperson', 'Sesongkampanjer'],
  },
]

const check = (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#8AB42C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '2px' }}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

export default function MembershipSection({ compact = false, noHeading = false }: { compact?: boolean; noHeading?: boolean }) {
  void compact
  return (
    <section style={{ background: '#0B0E0F', padding: '100px 0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          {!noHeading && (
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#8AB42C', marginBottom: '14px' }}
          >
            Medlemskap
          </motion.p>
          )}
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="ht-heading"
            style={{ fontSize: 'clamp(28px, 3.8vw, 46px)', fontWeight: 800, color: '#fff', margin: '0 0 16px' }}
          >
            Velg ditt medlemskap
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
            style={{ fontSize: '16px', color: '#9AA0A4', margin: 0 }}
          >
            Ingen bindingstid de to første månedene. Avbryt når som helst.
          </motion.p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '22px' }}>
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: plan.popular ? '#181C1F' : '#181C1F',
                border: plan.popular ? '2px solid #8AB42C' : '1px solid rgba(255,255,255,0.07)',
                borderRadius: '20px', padding: '38px 32px',
                display: 'flex', flexDirection: 'column', gap: '26px',
                position: 'relative',
                boxShadow: plan.popular ? '0 0 50px rgba(138,180,44,0.15)' : 'none',
              }}
            >
              {plan.popular && (
                <div style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)', background: '#8AB42C', color: '#0E1113', fontSize: '12px', fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', padding: '5px 18px', borderRadius: '999px', whiteSpace: 'nowrap' }}>
                  Mest populær
                </div>
              )}

              <div>
                <h3 className="ht-heading" style={{ fontSize: '20px', fontWeight: 800, color: '#fff', margin: '0 0 6px' }}>{plan.name}</h3>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                  <span className="ht-heading" style={{ fontSize: '44px', fontWeight: 900, color: plan.popular ? '#8AB42C' : '#fff' }}>{plan.price}</span>
                  <span style={{ fontSize: '15px', color: '#9AA0A4' }}>kr{plan.period}</span>
                </div>
              </div>

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)' }} />

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {plan.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '15px', color: '#BFC4C8' }}>
                    {check}{f}
                  </li>
                ))}
              </ul>

              <Link
                href="/kontakt"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  padding: '15px', borderRadius: '12px', fontWeight: 700, fontSize: '15px',
                  textDecoration: 'none', marginTop: 'auto',
                  background: plan.popular ? '#8AB42C' : 'transparent',
                  color: plan.popular ? '#0E1113' : '#fff',
                  border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  transition: 'background .25s ease, box-shadow .25s ease',
                }}
                onMouseEnter={e => {
                  if (plan.popular) { e.currentTarget.style.boxShadow = '0 8px 28px rgba(138,180,44,0.4)' }
                  else { e.currentTarget.style.background = 'rgba(255,255,255,0.07)' }
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = 'none'
                  if (!plan.popular) e.currentTarget.style.background = 'transparent'
                }}
              >
                Velg {plan.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
