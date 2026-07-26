const products = [
  {
    name: 'Velocity Pro FG Boots',
    price: '$149',
    tag: 'Best Seller',
    gradient: 'from-emerald-400 to-emerald-600',
  },
  {
    name: 'Home Kit Jersey 25/26',
    price: '$79',
    tag: 'New',
    gradient: 'from-sky-400 to-sky-600',
  },
  {
    name: 'Match Training Ball',
    price: '$34',
    tag: null,
    gradient: 'from-amber-400 to-amber-600',
  },
  {
    name: 'Elite Shin Guards',
    price: '$29',
    tag: null,
    gradient: 'from-rose-400 to-rose-600',
  },
]

export default function FeaturedProducts() {
  return (
    <section id="shop" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">Featured gear</h2>
            <p className="mt-3 text-zinc-600">Player-tested favorites, restocked weekly.</p>
          </div>
          <a href="#shop" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
            View all products &rarr;
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div
              key={p.name}
              className="group overflow-hidden rounded-2xl border border-zinc-200 transition hover:shadow-lg"
            >
              <div className={`relative flex aspect-square items-center justify-center bg-gradient-to-br ${p.gradient}`}>
                {p.tag && (
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-zinc-900">
                    {p.tag}
                  </span>
                )}
                <svg viewBox="0 0 24 24" fill="none" className="h-16 w-16 text-white/90">
                  <path
                    d="M12 2a10 10 0 100 20 10 10 0 000-20zM12 6l3 2.2-1.1 3.5H10.1L9 8.2 12 6zm-6.6 3.9L8 8.6l1.1 3.5-2.7 2.6-3-1.3a8 8 0 011.2-4.5zm.5 8.3l2.9-2.7h4.4l2.9 2.7a8 8 0 01-10.2 0zm10.7-1.7l-2.7-2.6L15 8.6l2.6 1.3a8 8 0 01-1.2 4.6z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-zinc-900">{p.name}</h3>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-semibold text-zinc-900">{p.price}</span>
                  <button
                    type="button"
                    className="rounded-full bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition group-hover:bg-emerald-600"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
