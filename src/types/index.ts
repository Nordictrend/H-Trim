export interface NavLink {
  label: string
  href: string
}

export interface FeatureCard {
  icon: string
  title: string
  description: string
}

export interface Stat {
  value: string
  label: string
}

export interface MembershipPlan {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  highlighted?: boolean
  cta: string
}

export interface FacilityItem {
  title: string
  description: string
  features: string[]
  icon: string
}

export interface WellnessService {
  title: string
  description: string
  icon: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface GalleryImage {
  src: string
  alt: string
}

export interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}
