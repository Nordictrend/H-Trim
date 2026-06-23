'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const items = [
  {
    title: 'Kroppsanalyse',
    sub: 'Mål fremgang i muskel, fett og balanse.',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#8AB42C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: 'Ernæringsveiledning',
    sub: 'Personlig plan tilpasset din hverdag.',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#8AB42C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    title: 'Sunn livsstil',
    sub: 'Vaner som varer — uten strenge dietter.',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#8AB42C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    title: 'Restitusjon',
    sub: 'Egen sone for hvile og bedre søvn.',
    icon: (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#8AB42C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
]

export default function WellnessSection({ compact = false, noHeading = false }: { compact?: boolean; noHeading?: boolean }) {
  void compact
  return (
    <section className="ht-wellness-section">
      <div className="ht-section">
        <div className="ht-split">

          {/* 1 — heading (first on mobile, col-2 row-1 on desktop) */}
          <motion.div
            className="ht-wellness-heading"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {!noHeading && <p className="ht-label">Wellness &amp; Helse</p>}
            <h2 className="ht-heading ht-wellness-h2">
              Mer enn trening — et helere deg
            </h2>
            <p className="ht-wellness-desc">
              Vi ser på helheten. Med kroppsanalyse, kosthold og restitusjon hjelper vi deg å føle deg sterkere, lettere og mer energisk — hver eneste dag.
            </p>
          </motion.div>

          {/* 2 — image (second on mobile, col-1 spanning both rows on desktop) */}
          <motion.div
            className="ht-wellness-img"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Image
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=900&q=85"
              alt="Wellness & Helse"
              fill
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 860px) 100vw, 55vw"
            />
          </motion.div>

          {/* 3 — items (third on mobile, col-2 row-2 on desktop) */}
          <motion.div
            className="ht-wellness-items"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {items.map((item, i) => (
              <div key={item.title}>
                <div className="ht-wellness-item">
                  <div className="ht-wellness-icon">{item.icon}</div>
                  <div>
                    <div className="ht-wellness-title">{item.title}</div>
                    <div className="ht-wellness-sub">{item.sub}</div>
                  </div>
                </div>
                {i < items.length - 1 && <div className="ht-wellness-divider" />}
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
