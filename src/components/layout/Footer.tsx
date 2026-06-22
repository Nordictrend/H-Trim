'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer style={{ background: '#0B0E0F', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '72px 0 36px' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '48px', marginBottom: '54px' }}>

          <div style={{ maxWidth: '300px' }}>
            <Link href="/">
              <Image src="/images/logo.png" alt="H-TRIM" width={100} height={50} style={{ height: '50px', width: 'auto', marginBottom: '22px' }} />
            </Link>
            <p style={{ fontSize: '14.5px', lineHeight: 1.6, color: '#9AA0A4', margin: 0 }}>
              Fitness &amp; Helsesenter på Sandstad. Trening, ernæring og helse — for alle.
            </p>
          </div>

          <div>
            <div style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#fff', marginBottom: '20px' }}>Senter</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
              {[
                { label: 'Fasiliteter', href: '/fasiliteter' },
                { label: 'Medlemskap', href: '/medlemskap' },
                { label: 'Wellness', href: '/wellness' },
                { label: 'Galleri', href: '/#galleri' },
              ].map(link => (
                <Link key={link.href} href={link.href}
                  style={{ fontSize: '15px', color: '#BFC4C8', textDecoration: 'none', transition: 'color .25s' }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#8AB42C' }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#BFC4C8' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#fff', marginBottom: '20px' }}>Kontakt</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '13px' }}>
              <span style={{ fontSize: '15px', color: '#BFC4C8' }}>Sandstadvegen 12, 7240 Hitra</span>
              <span style={{ fontSize: '15px', color: '#BFC4C8' }}>+47 72 44 00 12</span>
              <span style={{ fontSize: '15px', color: '#BFC4C8' }}>info@h-trim.no</span>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#fff', marginBottom: '20px' }}>Følg oss</div>
            <div style={{ display: 'flex', gap: '12px' }}>
              {[
                { label: 'Instagram', path: <><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></> },
                { label: 'Facebook', path: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
                { label: 'YouTube', path: <><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></> },
              ].map(s => (
                <a key={s.label} href="#" aria-label={s.label}
                  style={{ width: '44px', height: '44px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'background .25s ease, border-color .25s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(138,180,44,0.15)'; e.currentTarget.style.borderColor = '#8AB42C' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#BFC4C8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {s.path}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', marginBottom: '28px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '13.5px', color: '#787E82' }}>© 2026 H-TRIM Fitness &amp; Helsesenter. Alle rettigheter forbeholdt.</span>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Personvern', 'Vilkår'].map(t => (
              <a key={t} href="#" style={{ fontSize: '13.5px', color: '#787E82', textDecoration: 'none', transition: 'color .25s' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#BFC4C8' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#787E82' }}
              >{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
