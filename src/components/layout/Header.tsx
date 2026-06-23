'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import MobileMenu from './MobileMenu'

const navLinks = [
  { label: 'Hjem', href: '/' },
  { label: 'Medlemskap', href: '/medlemskap' },
  { label: 'Fasiliteter', href: '/fasiliteter' },
  { label: 'Wellness', href: '/wellness' },
  { label: 'Om oss', href: '/om-oss' },
  { label: 'Kontakt', href: '/kontakt' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 120,
          paddingTop: scrolled ? '18px' : '30px',
          paddingBottom: scrolled ? '18px' : '30px',
          background: scrolled ? 'rgba(11,14,15,0.82)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0)'}`,
          boxShadow: scrolled ? '0 10px 40px rgba(0,0,0,0.45)' : 'none',
          transition: 'background .4s ease, box-shadow .4s ease, padding .4s ease, border-color .4s ease',
        }}
      >
        <div className="ht-header-inner" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px' }}>

          <Link href="/" className="ht-logo-link" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', flexShrink: 0, textDecoration: 'none' }}>
            <span className="ht-logo-wrap">
              <Image src="/images/logo.png" alt="H-TRIM" fill priority unoptimized sizes="(max-width: 760px) 135px, 176px" style={{ objectFit: 'contain' }} />
            </span>
            <span className="ht-tagline" style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '.34em', textTransform: 'uppercase', color: 'rgba(138,180,44,0.92)', textIndent: '.34em' }}>
              Trening · Ernæring · Helse
            </span>
          </Link>

          {/* Centered on mobile only — aria-hidden so screen readers don't double-read */}
          <span className="ht-tagline-mobile" aria-hidden="true">Trening · Ernæring · Helse</span>

          <nav className="ht-navlinks" style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
            {navLinks.map(link => (
              <Link
                key={link.href} href={link.href}
                style={{ color: '#fff', textDecoration: 'none', fontSize: '15px', fontWeight: 600, letterSpacing: '.01em', transition: 'color .25s' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#8AB42C' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#fff' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <Link
              href="/medlemskap"
              className="ht-actions-desktop"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '9px', background: '#8AB42C', color: '#0E1113', fontSize: '14.5px', fontWeight: 700, padding: '13px 26px', borderRadius: '999px', textDecoration: 'none', transition: 'transform .25s cubic-bezier(.22,.61,.36,1), box-shadow .25s ease, background .25s ease' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 30px rgba(138,180,44,.4)'; e.currentTarget.style.background = '#9bc63a' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.background = '#8AB42C' }}
            >
              Bli medlem
            </Link>
            <button
              data-burger
              onClick={() => setMobileOpen(true)}
              aria-label="Meny"
              className="ht-burger"
              style={{ display: 'none', flexShrink: 0, alignItems: 'center', justifyContent: 'center', width: '46px', height: '46px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.16)', background: 'rgba(255,255,255,0.05)', cursor: 'pointer', flexDirection: 'column', gap: '5px' }}
            >
              <span style={{ display: 'block', width: '20px', height: '2px', background: '#fff', borderRadius: '2px' }} />
              <span style={{ display: 'block', width: '20px', height: '2px', background: '#fff', borderRadius: '2px' }} />
              <span style={{ display: 'block', width: '20px', height: '2px', background: '#fff', borderRadius: '2px' }} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} links={navLinks} />
    </>
  )
}
