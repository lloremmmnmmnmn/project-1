import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Locale = 'en' | 'de' | 'fr'

const dictionaries: Record<Locale, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.categories': 'Categories',
    'nav.about': 'About',
    'nav.brands': 'Brands',
    'nav.gallery': 'Gallery',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.compare': 'Compare',
    'hero.eyebrow': 'Precision Engineered Equipment',
    'hero.title1': 'Industrial Machinery',
    'hero.title2': 'Built For Professionals',
    'hero.subtitle':
      'Premium construction and concrete equipment engineered for precision, durability, and performance on every jobsite.',
    'hero.cta.explore': 'Explore Products',
    'hero.cta.contact': 'Contact Us',
    'hero.scroll': 'Scroll',
    'cta.viewDetails': 'View Details',
    'cta.downloadPdf': 'Download PDF',
    'cta.requestQuote': 'Request Quote',
    'cta.compare': 'Compare',
    'footer.rights': 'All rights reserved.',
  },
  de: {
    'nav.home': 'Start',
    'nav.products': 'Produkte',
    'nav.categories': 'Kategorien',
    'nav.about': 'Über uns',
    'nav.brands': 'Marken',
    'nav.gallery': 'Galerie',
    'nav.faq': 'FAQ',
    'nav.contact': 'Kontakt',
    'nav.compare': 'Vergleich',
    'hero.eyebrow': 'Präzisionsgefertigte Ausrüstung',
    'hero.title1': 'Industriemaschinen',
    'hero.title2': 'Für Profis Gebaut',
    'hero.subtitle':
      'Premium Bau- und Betonmaschinen, entwickelt für Präzision, Langlebigkeit und Leistung auf jeder Baustelle.',
    'hero.cta.explore': 'Produkte entdecken',
    'hero.cta.contact': 'Kontaktieren Sie uns',
    'hero.scroll': 'Scrollen',
    'cta.viewDetails': 'Details ansehen',
    'cta.downloadPdf': 'PDF herunterladen',
    'cta.requestQuote': 'Angebot anfordern',
    'cta.compare': 'Vergleichen',
    'footer.rights': 'Alle Rechte vorbehalten.',
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.products': 'Produits',
    'nav.categories': 'Catégories',
    'nav.about': 'À propos',
    'nav.brands': 'Marques',
    'nav.gallery': 'Galerie',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.compare': 'Comparer',
    'hero.eyebrow': 'Équipement de précision',
    'hero.title1': 'Machines Industrielles',
    'hero.title2': "Conçues Pour Les Pros",
    'hero.subtitle':
      "Équipements de construction et de béton haut de gamme, conçus pour la précision, la durabilité et la performance sur chaque chantier.",
    'hero.cta.explore': 'Explorer les produits',
    'hero.cta.contact': 'Nous contacter',
    'hero.scroll': 'Défiler',
    'cta.viewDetails': 'Voir les détails',
    'cta.downloadPdf': 'Télécharger le PDF',
    'cta.requestQuote': 'Demander un devis',
    'cta.compare': 'Comparer',
    'footer.rights': 'Tous droits réservés.',
  },
}

interface LanguageContextValue {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem('forgeline-locale')
  if (stored === 'en' || stored === 'de' || stored === 'fr') return stored
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale)

  useEffect(() => {
    window.localStorage.setItem('forgeline-locale', locale)
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = (l: Locale) => setLocaleState(l)
  const t = (key: string) => dictionaries[locale][key] ?? dictionaries.en[key] ?? key

  return <LanguageContext.Provider value={{ locale, setLocale, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
