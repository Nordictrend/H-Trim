'use client'

import Link from 'next/link'
import { type ButtonProps } from '@/types'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6BBF3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary:
      'bg-[#6BBF3A] text-[#0A0A0A] hover:bg-[#55A82A] active:scale-[0.98]',
    secondary:
      'bg-[#1C1C1C] text-white border border-[#2A2A2A] hover:border-[#6BBF3A] hover:text-[#6BBF3A] active:scale-[0.98]',
    outline:
      'border border-white/20 text-white hover:border-[#6BBF3A] hover:text-[#6BBF3A] active:scale-[0.98]',
    ghost:
      'text-white hover:text-[#6BBF3A] hover:bg-white/5 active:scale-[0.98]',
  }

  const sizes = {
    sm: 'text-sm px-5 py-2.5 gap-1.5',
    md: 'text-base px-7 py-3.5 gap-2',
    lg: 'text-lg px-9 py-4 gap-2.5',
  }

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  )
}
