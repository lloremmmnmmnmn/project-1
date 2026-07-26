const categories = [
  { name: 'Boots', desc: 'Firm ground, turf & indoor', icon: 'M4 20h16l-1-6H5l-1 6zm2-8l1-6h10l1 6H6z' },
  { name: 'Jerseys', desc: 'Club, national & training kits', icon: 'M8 3l-4 3v4h3v11h10V10h3V6l-4-3-4 2-4-2z' },
  { name: 'Training Gear', desc: 'Cones, bibs, balls & more', icon: 'M12 2a10 10 0 100 20 10 10 0 000-20z' },
  { name: 'Accessories', desc: 'Bags, socks, shin guards', icon: 'M4 7h16v3H4zM6 12h12v9H6z' },
]

export default function Categories() {
  return (
    <section id="categories" className="bg-zinc-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">Shop by category</h2>
          <p className="mt-3 text-zinc-600">
            Everything you need to suit up, from matchday kits to training essentials.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="#shop"
              className="group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-md"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path d={cat.icon} fill="currentColor" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-zinc-900">{cat.name}</h3>
              <p className="mt-1 text-sm text-zinc-500">{cat.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
