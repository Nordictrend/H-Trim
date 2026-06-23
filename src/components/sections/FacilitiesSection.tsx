'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const items = [
  {
    num: '01', title: 'Styrketrening',
    desc: 'Fullt utstyrt styrkesal med frie vekter, kabelstasjoner, smith machine og squatstativer. For alle nivåer.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  },
  {
    num: '02', title: 'Kondisjon',
    desc: 'Moderne løpebånd, spinningsykler, elliptisk og roing. Optimaliser kondisjonen med toppmoderne utstyr.',
    img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
  },
  {
    num: '03', title: 'Funksjonell trening',
    desc: 'Dedikert funksjonell sone med rigger, kettlebells, medisinballer og alt for HIIT og CrossFit-inspirert trening.',
    img: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800&q=80',
  },
  {
    num: '04', title: 'Mobilitet',
    desc: 'Strekk- og mobilitetssone med yogamatter og stretchutstyr for optimal restitusjon og fleksibilitet.',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
  },
]

export default function FacilitiesSection({ compact = false, noHeading = false }: { compact?: boolean; noHeading?: boolean }) {
  const display = compact ? items.slice(0, 2) : items
  return (
    <section style={{ background: '#0B0E0F', padding: '100px 0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          {!noHeading && (
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#8AB42C', marginBottom: '14px' }}
          >
            Fasiliteter
          </motion.p>
          )}
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="ht-heading"
            style={{ fontSize: 'clamp(28px, 3.8vw, 46px)', fontWeight: 800, color: '#fff', margin: 0 }}
          >
            Toppmoderne anlegg
          </motion.h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '22px' }}>
          {display.map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              style={{ position: 'relative', height: '440px', borderRadius: '20px', overflow: 'hidden', cursor: 'pointer' }}
            >
              <Image
                src={item.img} alt={item.title} fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,14,15,0.92) 0%, rgba(11,14,15,0.3) 55%, transparent 100%)' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '30px 28px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '.2em', color: '#8AB42C', marginBottom: '8px' }}>{item.num}</div>
                <h3 className="ht-heading" style={{ fontSize: '22px', fontWeight: 800, color: '#fff', marginBottom: '10px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', margin: 0 }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
