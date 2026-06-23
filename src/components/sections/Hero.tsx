'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      <Image
        src="/images/hero.png"
        alt="H-TRIM Fitness & Helsesenter"
        fill priority sizes="(max-width: 760px) 1px, 100vw" quality={90}
        className="ht-hero-desktop-img"
        style={{ objectFit: 'cover', objectPosition: 'center 38%', zIndex: 0 }}
      />
      <Image
        src="/images/hero-mobile.png"
        alt="H-TRIM Fitness & Helsesenter"
        fill priority sizes="(max-width: 760px) 100vw, 1px" quality={90}
        className="ht-hero-mobile-img"
        style={{ objectFit: 'cover', objectPosition: 'center center', zIndex: 0 }}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(to right, rgba(11,14,15,0.92) 0%, rgba(11,14,15,0.72) 50%, rgba(11,14,15,0.22) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(to top, rgba(11,14,15,0.85) 0%, transparent 40%)' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 3, background: 'linear-gradient(to bottom, rgba(11,14,15,0.15) 0%, transparent 18%)' }} />

      <div className="ht-hero-wrap" style={{ position: 'relative', zIndex: 10, maxWidth: '1240px', margin: '0 auto', padding: '140px 56px 80px', width: '100%' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgba(138,180,44,0.1)', border: '1px solid rgba(138,180,44,0.3)', borderRadius: '999px', padding: '8px 18px', marginBottom: '36px' }}>
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#8AB42C', boxShadow: '0 0 10px #8AB42C, 0 0 24px rgba(138,180,44,0.6)', display: 'block', flexShrink: 0 }} />
          <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: '#8AB42C' }}>Sandstad · Hitra</span>
        </div>

        <h1 className="ht-heading ht-hero-h1" style={{ fontWeight: 800, lineHeight: 1.08, letterSpacing: '-.02em', fontSize: 'clamp(38px, 5.4vw, 66px)', margin: '0 0 26px', maxWidth: '660px', color: '#fff' }}>
          Fitness &amp; Helsesenter<br />
          <span style={{ color: '#8AB42C' }}>på Sandstad</span>
        </h1>

        <p className="ht-hero-body" style={{ fontSize: 'clamp(16px, 1.8vw, 19px)', lineHeight: 1.62, color: 'rgba(255,255,255,0.74)', maxWidth: '540px', margin: '0 0 46px' }}>
          Et moderne treningssenter med fokus på trening, ernæring og helse — for alle nivåer, hver dag i året.
        </p>

        <div className="ht-hero-actions" style={{ display: 'flex', alignItems: 'center', gap: '18px', marginBottom: '72px', flexWrap: 'wrap' }}>
          <Link
            href="/medlemskap"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'linear-gradient(135deg, #8AB42C 0%, #6d9021 100%)', color: '#0E1113', fontSize: '16px', fontWeight: 700, padding: '17px 36px', borderRadius: '999px', textDecoration: 'none', boxShadow: 'none', transition: 'transform .3s cubic-bezier(.22,.61,.36,1), box-shadow .3s ease' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 18px 50px rgba(138,180,44,0.5)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
          >
            Bli med
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
          <Link
            href="/kontakt"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: '16px', fontWeight: 700, padding: '17px 36px', borderRadius: '999px', textDecoration: 'none', border: '1px solid rgba(255,255,255,0.22)', backdropFilter: 'blur(6px)', transition: 'background .3s ease, border-color .3s ease' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)' }}
          >
            Book omvisning
          </Link>
        </div>

        <div className="ht-herostats" style={{ display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}>
          {([
            { val: '1 200+', label: 'Medlemmer' },
            null,
            { val: '100%', label: 'Moderne utstyr' },
            null,
            { val: 'Gratis', label: 'Parkering' },
            null,
            { val: '365', label: 'Dager åpent' },
          ] as ({ val: string; label: string } | null)[]).map((item, i) =>
            item === null ? (
              <div key={i} className="ht-divider" style={{ width: '1px', height: '36px', background: 'rgba(255,255,255,0.14)' }} />
            ) : (
              <div key={i} className="ht-herostat-item" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span className="ht-heading" style={{ fontSize: 'clamp(22px, 2.8vw, 30px)', fontWeight: 800, color: '#fff' }}>{item.val}</span>
                <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)', letterSpacing: '.04em' }}>{item.label}</span>
              </div>
            )
          )}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '38px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', background: 'none' }}>
        <span style={{ fontSize: '10px', letterSpacing: '.28em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', fontWeight: 600, background: 'none' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          style={{ lineHeight: 0 }}
        >
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
            <path d="M1 1L7 7L13 1" stroke="#8AB42C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
