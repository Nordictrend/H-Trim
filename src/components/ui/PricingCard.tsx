'use client'

import { motion } from 'framer-motion'
import Button from './Button'
import { type MembershipPlan } from '@/types'

interface PricingCardProps {
  plan: MembershipPlan
  index: number
}

export default function PricingCard({ plan, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col rounded-3xl p-8 transition-all duration-300 ${
        plan.highlighted
          ? 'bg-[#6BBF3A] text-[#0A0A0A] shadow-2xl shadow-[#6BBF3A]/20 scale-[1.02]'
          : 'bg-[#1C1C1C] border border-[#2A2A2A] hover:border-[#6BBF3A]/40 hover:shadow-xl hover:shadow-[#6BBF3A]/5'
      }`}
    >
      {plan.highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-[#0A0A0A] text-[#6BBF3A] text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
            Mest populær
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3 className={`text-xl font-bold mb-1 ${plan.highlighted ? 'text-[#0A0A0A]' : 'text-white'}`}>
          {plan.name}
        </h3>
        <p className={`text-sm ${plan.highlighted ? 'text-[#0A0A0A]/70' : 'text-[#9CA3AF]'}`}>
          {plan.description}
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-end gap-1">
          <span className={`text-5xl font-black tracking-tight ${plan.highlighted ? 'text-[#0A0A0A]' : 'text-white'}`}>
            {plan.price}
          </span>
          <span className={`text-base mb-2 ${plan.highlighted ? 'text-[#0A0A0A]/60' : 'text-[#9CA3AF]'}`}>
            kr/{plan.period}
          </span>
        </div>
      </div>

      <ul className="flex flex-col gap-3 mb-8 flex-1">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <span className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${plan.highlighted ? 'bg-[#0A0A0A]/15' : 'bg-[#6BBF3A]/15'}`}>
              <svg className={`w-3 h-3 ${plan.highlighted ? 'text-[#0A0A0A]' : 'text-[#6BBF3A]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <span className={`text-sm leading-snug ${plan.highlighted ? 'text-[#0A0A0A]/80' : 'text-[#9CA3AF]'}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <Button
        href="/kontakt"
        variant={plan.highlighted ? 'secondary' : 'primary'}
        size="md"
        className={`w-full ${plan.highlighted ? '!bg-[#0A0A0A] !text-[#6BBF3A] hover:!bg-[#141414]' : ''}`}
      >
        {plan.cta}
      </Button>
    </motion.div>
  )
}
