export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
            New Season Kits Just Dropped
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
            Gear built for the pitch, priced for the team.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-zinc-600">
            Boots, jerseys, and training essentials trusted by players and clubs.
            Free shipping on every order over $75.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#shop"
              className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Shop the Collection
            </a>
            <a
              href="#categories"
              className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:border-zinc-400"
            >
              Browse Categories
            </a>
          </div>
          <div className="mt-10 flex items-center gap-8 text-sm text-zinc-500">
            <div>
              <p className="text-2xl font-semibold text-zinc-900">40k+</p>
              <p>Players outfitted</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-zinc-900">4.8/5</p>
              <p>Average rating</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-zinc-900">30-day</p>
              <p>Free returns</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 opacity-90" />
          <div className="absolute inset-6 rounded-full border-4 border-white/30" />
          <svg viewBox="0 0 24 24" fill="none" className="relative h-40 w-40 text-white drop-shadow-lg">
            <path
              d="M12 2a10 10 0 100 20 10 10 0 000-20zM12 6l3 2.2-1.1 3.5H10.1L9 8.2 12 6zm-6.6 3.9L8 8.6l1.1 3.5-2.7 2.6-3-1.3a8 8 0 011.2-4.5zm.5 8.3l2.9-2.7h4.4l2.9 2.7a8 8 0 01-10.2 0zm10.7-1.7l-2.7-2.6L15 8.6l2.6 1.3a8 8 0 01-1.2 4.6z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
