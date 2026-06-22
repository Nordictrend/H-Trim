'use client'

import { motion } from 'framer-motion'

const imgs = [
  { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80', alt: 'Styrkesal', tall: false },
  { src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80', alt: 'Kondisjon', tall: true },
  { src: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80', alt: 'Funksjonell trening', tall: false },
  { src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80', alt: 'Mobilitet', tall: true },
  { src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80', alt: 'Wellness', tall: false },
  { src: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80', alt: 'Treningssenter', tall: false },
]

export default function GallerySection() {
  return (
    <section style={{ background: '#181C1F', padding: '100px 0' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.p
            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: '#8AB42C', marginBottom: '14px' }}
          >
            Galleri
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="ht-heading"
            style={{ fontSize: 'clamp(28px, 3.8vw, 46px)', fontWeight: 800, color: '#fff', margin: 0 }}
          >
            Se anlegget vårt
          </motion.h2>
        </div>

        <div className="ht-gallery">
          {imgs.map((img, i) => (
            <motion.div
              key={img.alt}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              style={{ marginBottom: '18px', breakInside: 'avoid', borderRadius: '14px', overflow: 'hidden', display: 'block' }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
