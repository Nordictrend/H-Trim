'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { type FAQItem } from '@/types'

interface AccordionProps {
  items: FAQItem[]
  className?: string
}

function AccordionItem({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border border-[#2A2A2A] rounded-2xl overflow-hidden bg-[#1C1C1C]">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#222222] transition-colors duration-200 group"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-white group-hover:text-[#6BBF3A] transition-colors duration-200">
          {item.question}
        </span>
        <span className={`flex-shrink-0 w-8 h-8 rounded-full border border-[#2A2A2A] flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-[#6BBF3A] border-[#6BBF3A] rotate-45' : 'group-hover:border-[#6BBF3A]'}`}>
          <svg className={`w-4 h-4 transition-colors duration-200 ${isOpen ? 'text-[#0A0A0A]' : 'text-[#9CA3AF]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-5 text-[#9CA3AF] leading-relaxed border-t border-[#2A2A2A]">
              <p className="pt-4">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Accordion({ items, className = '' }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        />
      ))}
    </div>
  )
}
