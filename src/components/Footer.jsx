const columns = [
  {
    title: 'Shop',
    links: ['Boots', 'Jerseys', 'Training Gear', 'Accessories'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Sustainability'],
  },
  {
    title: 'Support',
    links: ['Contact', 'Shipping & Returns', 'Size Guide', 'FAQ'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-zinc-950 py-14 text-zinc-400">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2 text-lg font-semibold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-white">
                  <path
                    d="M12 2a10 10 0 100 20 10 10 0 000-20zM12 6l3 2.2-1.1 3.5H10.1L9 8.2 12 6zm-6.6 3.9L8 8.6l1.1 3.5-2.7 2.6-3-1.3a8 8 0 011.2-4.5zm.5 8.3l2.9-2.7h4.4l2.9 2.7a8 8 0 01-10.2 0zm10.7-1.7l-2.7-2.6L15 8.6l2.6 1.3a8 8 0 01-1.2 4.6z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              Kickoff
            </a>
            <p className="mt-4 text-sm leading-relaxed">
              Gear for players who take the game seriously &mdash; from Sunday league to academy squads.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 text-sm sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Kickoff Supply Co. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="transition hover:text-white">Privacy</a>
            <a href="#" className="transition hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
