import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from '@/components/shared/Logo'
import { useTheme } from '@/context/ThemeContext'
import { useLanguage, type Locale } from '@/context/LanguageContext'
import { useCompare } from '@/context/CompareContext'

const navItems: { key: string; to: string }[] = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.products', to: '/products' },
  { key: 'nav.categories', to: '/categories' },
  { key: 'nav.about', to: '/about' },
  { key: 'nav.brands', to: '/brands' },
  { key: 'nav.gallery', to: '/gallery' },
  { key: 'nav.faq', to: '/faq' },
  { key: 'nav.contact', to: '/contact' },
]

const locales: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'de', label: 'DE' },
  { code: 'fr', label: 'FR' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { locale, setLocale, t } = useLanguage()
  const { ids } = useCompare()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'border-b border-graphite-3/60 bg-obsidian/80 backdrop-blur-xl dark:bg-obsidian/80'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 text-white lg:px-10">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium tracking-tight transition-colors ${
                  isActive ? 'text-white' : 'text-silver hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {t(item.key)}
                  {isActive && (
                    <motion.span layoutId="nav-underline" className="absolute inset-x-4 -bottom-1 h-px bg-orange" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {ids.length > 0 && (
            <Link
              to="/compare"
              className="hidden items-center gap-2 rounded-full border border-graphite-3 px-3 py-1.5 text-xs font-mono text-silver transition hover:border-orange hover:text-orange sm:inline-flex"
            >
              {t('cta.compare')}
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-orange text-[10px] text-white">
                {ids.length}
              </span>
            </Link>
          )}

          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              onBlur={() => setTimeout(() => setLangOpen(false), 150)}
              className="flex items-center gap-1 rounded-full border border-graphite-3 px-3 py-1.5 text-xs font-mono text-silver transition hover:border-white hover:text-white"
            >
              {locale.toUpperCase()}
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
                <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-20 overflow-hidden rounded-xl border border-graphite-3 bg-obsidian shadow-xl"
                >
                  {locales.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLocale(l.code)}
                      className={`block w-full px-3 py-2 text-left text-xs font-mono transition hover:bg-graphite-2 ${
                        locale === l.code ? 'text-orange' : 'text-silver'
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-graphite-3 text-silver transition hover:border-white hover:text-white"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <path
                  d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-graphite-3 text-white lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 6 : 0 }}
                className="h-px w-4 bg-white"
              />
              <motion.span animate={{ opacity: mobileOpen ? 0 : 1 }} className="h-px w-4 bg-white" />
              <motion.span
                animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -6 : 0 }}
                className="h-px w-4 bg-white"
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-graphite-3/60 bg-obsidian lg:hidden"
          >
            <div className="flex flex-col px-6 py-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    to={item.to}
                    className="block border-b border-graphite-3/60 py-4 font-display text-2xl text-white"
                  >
                    {t(item.key)}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-6 flex items-center gap-2">
                {locales.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLocale(l.code)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-mono ${
                      locale === l.code ? 'border-orange text-orange' : 'border-graphite-3 text-silver'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
