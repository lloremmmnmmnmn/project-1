import { Link } from 'react-router-dom'

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="none">
        <path d="M16 1.5 30 11l-5 19.5H7L2 11 16 1.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M16 1.5 16 30.5M2 11h28M7 30.5 16 11l9 19.5" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
        <path d="M16 1.5 30 11l-5 19.5H7L2 11 16 1.5z" fill="currentColor" className="text-orange opacity-0 transition-opacity duration-300 group-hover:opacity-10" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-[0.08em]">
        OBSIDIAN
        <span className="text-orange">.</span>
      </span>
    </Link>
  )
}
