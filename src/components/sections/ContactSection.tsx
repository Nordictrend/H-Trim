'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const info = [
  {
    label: 'Adresse',
    value: 'Sandstadvegen 12, 7240 Hitra',
    icon: <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>,
  },
  {
    label: 'Telefon',
    value: '+47 72 44 00 12',
    href: 'tel:+4772440012',
    icon: <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>,
  },
  {
    label: 'E-post',
    value: 'info@h-trim.no',
    href: 'mailto:info@h-trim.no',
    icon: <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>,
  },
  {
    label: 'Åpningstider',
    value: 'Man–Fre: 07:00–21:00',
    sub: 'Lør–Søn: 09:00–18:00',
    icon: <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
]

export default function ContactSection({ noHeading = false }: { noHeading?: boolean }) {
  return (
    <section style={{ background: '#0B0E0F', padding: '100px 0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          {!noHeading && (
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#8AB42C', marginBottom: '14px' }}
          >
            Kontakt oss
          </motion.p>
          )}
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="ht-heading"
            style={{ fontSize: 'clamp(28px, 3.8vw, 46px)', fontWeight: 800, color: '#fff', margin: '0 0 16px' }}
          >
            Ta kontakt med oss
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
            style={{ fontSize: '16px', color: '#9AA0A4', margin: 0 }}
          >
            Vi er klare til å hjelpe deg i gang med treningsreisen din.
          </motion.p>
        </div>

        <div className="ht-contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            style={{ padding: '52px 48px', display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            <div>
              <h3 className="ht-heading" style={{ fontSize: '24px', fontWeight: 800, color: '#fff', margin: '0 0 10px' }}>Finn oss</h3>
              <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#9AA0A4', margin: 0 }}>
                Vi holder til på Sandstad i Hitra kommune. Lett tilgjengelig med gratis parkering rett utenfor.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {info.map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(138,180,44,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8AB42C', flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#787E82', marginBottom: '4px' }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} style={{ fontSize: '15px', color: '#fff', textDecoration: 'none', transition: 'color .25s' }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#8AB42C' }}
                        onMouseLeave={e => { e.currentTarget.style.color = '#fff' }}
                      >{item.value}</a>
                    ) : (
                      <span style={{ fontSize: '15px', color: '#fff' }}>{item.value}</span>
                    )}
                    {item.sub && <div style={{ fontSize: '14px', color: '#9AA0A4', marginTop: '2px' }}>{item.sub}</div>}
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/kontakt"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#8AB42C', color: '#0E1113', fontSize: '15px', fontWeight: 700, padding: '14px 28px', borderRadius: '999px', textDecoration: 'none', alignSelf: 'flex-start', transition: 'box-shadow .25s ease' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(138,180,44,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none' }}
            >
              Book gratis prøvetime
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            style={{ minHeight: '420px', overflow: 'hidden', borderLeft: '1px solid rgba(255,255,255,0.07)' }}
          >
            <iframe
              src="https://www.google.com/maps?q=Sandstad,+Hitra,+Norway&output=embed"
              width="100%" height="100%"
              style={{ border: 'none', display: 'block', minHeight: '420px', filter: 'grayscale(30%) brightness(0.85)' }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="H-TRIM kart"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
