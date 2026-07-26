const links = [
  { label: 'Shop', href: '#shop' },
  { label: 'Categories', href: '#categories' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-zinc-900">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <path
                d="M12 2a10 10 0 100 20 10 10 0 000-20zM12 6l3 2.2-1.1 3.5H10.1L9 8.2 12 6zm-6.6 3.9L8 8.6l1.1 3.5-2.7 2.6-3-1.3a8 8 0 011.2-4.5zm.5 8.3l2.9-2.7h4.4l2.9 2.7a8 8 0 01-10.2 0zm10.7-1.7l-2.7-2.6L15 8.6l2.6 1.3a8 8 0 01-1.2 4.6z"
                fill="currentColor"
              />
            </svg>
          </span>
          Kickoff&nbsp;Supply&nbsp;Co.
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition hover:text-zinc-900"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#shop"
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700"
        >
          Shop Now
        </a>
      </div>
    </header>
  )
}
