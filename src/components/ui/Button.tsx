import MagneticButton from './MagneticButton'
import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'md' | 'lg'
  className?: string
  icon?: ReactNode
  type?: 'button' | 'submit'
}

const base =
  'relative inline-flex items-center justify-center rounded-full font-semibold tracking-tight transition-colors duration-300 whitespace-nowrap'

const variants: Record<string, string> = {
  primary: 'bg-orange text-white hover:bg-orange-light shadow-[0_8px_30px_-8px_rgba(255,90,31,0.6)]',
  secondary: 'bg-obsidian text-white hover:bg-graphite-2 dark:bg-white dark:text-obsidian dark:hover:bg-silver-light',
  outline: 'border border-graphite-3 text-current hover:border-orange hover:text-orange bg-transparent',
  ghost: 'text-current hover:text-orange bg-transparent',
}

const sizes: Record<string, string> = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  icon,
  type = 'button',
}: ButtonProps) {
  return (
    <MagneticButton
      to={to}
      href={href}
      onClick={onClick}
      type={type}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {icon}
    </MagneticButton>
  )
}
