'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const stats = [
  { value: 500, suffix: '+', label: 'Aktive medlemmer', description: 'Voksende treningsfellesskap' },
  { value: 800, suffix: 'm²', label: 'Treningsareal', description: 'Romslige og moderne lokaler' },
  { value: 20, suffix: '+', label: 'Utstyrsstasjoner', description: 'Toppmoderne utstyr' },
  { value: 7, suffix: '', label: 'Dager i uken', description: 'Åpent 07:00–21:00' },
]

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const duration = 1500
    const steps = 50
    const increment = target / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <span ref={ref} className="text-5xl lg:text-6xl font-black text-white tabular-nums">
      {count}{suffix}
    </span>
  )
}

export default function StatsSection() {
  return (
    <section className="py-24 bg-[#141414] border-y border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#2A2A2A]">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center lg:px-8"
            >
              <div className="flex items-end gap-1 mb-2">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[#6BBF3A] font-semibold text-base mb-1">{stat.label}</p>
              <p className="text-[#6B7280] text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
