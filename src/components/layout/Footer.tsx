import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Logo from '@/components/shared/Logo'
import { categories } from '@/data/categories'
import { useLanguage } from '@/context/LanguageContext'
import Button from '@/components/ui/Button'

const social = [
  { name: 'LinkedIn', href: '#', path: 'M4 4h4v16H4zM6 3a2 2 0 110 4 2 2 0 010-4zM12 9h4v2.2c.6-1.2 2-2.4 4-2.4 3 0 4 2 4 5.6V20h-4v-4.8c0-1.6-.6-2.6-1.9-2.6-1 0-1.7.7-2 1.4a2.7 2.7 0 00-.1 1V20h-4z' },
  { name: 'Instagram', href: '#', path: 'M8 3h8a5 5 0 015 5v8a5 5 0 01-5 5H8a5 5 0 01-5-5V8a5 5 0 015-5zm0 2a3 3 0 00-3 3v8a3 3 0 003 3h8a3 3 0 003-3V8a3 3 0 00-3-3zm4 3.5A4.5 4.5 0 1112 17a4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 6a1 1 0 110 2 1 1 0 010-2z' },
  { name: 'YouTube', href: '#', path: 'M21.6 8.2a3 3 0 00-2.1-2.1C17.7 5.6 12 5.6 12 5.6s-5.7 0-7.5.5A3 3 0 002.4 8.2 31 31 0 002 12a31 31 0 00.4 3.8 3 3 0 002.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 002.1-2.1A31 31 0 0022 12a31 31 0 00-.4-3.8zM10 15V9l5.2 3z' },
]

export default function Footer() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <footer className="relative border-t border-graphite-3 bg-obsidian text-silver">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Logo className="text-white" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed">
              Precision-engineered industrial and construction equipment for professionals who accept nothing less
              than absolute reliability.
            </p>
            <div className="mt-6 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-graphite-3 transition hover:border-orange hover:text-orange"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link to="/about" className="transition hover:text-white">About</Link></li>
              <li><Link to="/brands" className="transition hover:text-white">Brands</Link></li>
              <li><Link to="/gallery" className="transition hover:text-white">Gallery</Link></li>
              <li><Link to="/faq" className="transition hover:text-white">FAQ</Link></li>
              <li><Link to="/contact" className="transition hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Categories</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {categories.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link to={`/categories/${c.slug}`} className="transition hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/categories" className="text-orange transition hover:text-orange-light">
                  View all &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Stay Informed</h3>
            <p className="mt-4 text-sm">New releases, technical bulletins, and jobsite stories — no spam.</p>
            {submitted ? (
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-orange">Subscribed — thank you.</p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full min-w-0 rounded-full border border-graphite-3 bg-graphite px-4 py-2.5 text-sm text-white placeholder:text-silver/50 focus:border-orange focus:outline-none"
                />
                <Button type="submit" size="md" className="shrink-0 px-5">
                  Join
                </Button>
              </form>
            )}
            <div className="mt-6 space-y-1.5 text-sm">
              <p>+1 (800) 555-0142</p>
              <p>contact@obsidian-industrial.com</p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-graphite-3 pt-8 text-xs sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Obsidian Industrial Equipment. {t('footer.rights')}</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-white">Privacy Policy</a>
            <a href="#" className="transition hover:text-white">Terms of Service</a>
            <a href="#" className="transition hover:text-white">Warranty</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
