'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface NavLink { label: string; href: string }
interface Props { isOpen: boolean; onClose: () => void; links: NavLink[] }

export default function MobileMenu({ isOpen, onClose, links }: Props) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          style={{ position: 'fixed', inset: 0, zIndex: 125, background: 'rgba(0,0,0,0.5)' }}
        />
      )}
      <div
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0,
          width: 'min(82vw,340px)', zIndex: 130,
          background: '#181C1F',
          borderLeft: '1px solid rgba(255,255,255,0.08)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform .45s cubic-bezier(.22,.61,.36,1)',
          padding: '26px', display: 'flex', flexDirection: 'column',
          boxShadow: '-30px 0 70px rgba(0,0,0,.5)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '38px' }}>
          <Image src="/images/logo.png" alt="H-TRIM" width={80} height={46} style={{ height: '46px', width: 'auto' }} />
          <button
            onClick={onClose} aria-label="Lukk"
            style={{ width: '42px', height: '42px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.14)', background: 'transparent', color: '#fff', fontSize: '22px', cursor: 'pointer', lineHeight: 1 }}
          >
            ×
          </button>
        </div>

        {links.map(link => (
          <Link
            key={link.href} href={link.href} onClick={onClose}
            style={{ color: '#fff', textDecoration: 'none', fontSize: '20px', fontWeight: 700, padding: '15px 0', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
          >
            {link.label}
          </Link>
        ))}

        <Link
          href="/medlemskap" onClick={onClose}
          style={{ marginTop: '28px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '9px', background: '#8AB42C', color: '#0E1113', fontSize: '16px', fontWeight: 700, padding: '16px 26px', borderRadius: '999px', textDecoration: 'none' }}
        >
          Bli medlem
        </Link>
      </div>
    </>
  )
}
