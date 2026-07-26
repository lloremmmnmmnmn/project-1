const reviews = [
  {
    quote:
      'Ordered boots for the whole squad and they arrived in two days. Fit true to size and held up all season.',
    name: 'Marcus D.',
    role: 'Club Coach, Riverside FC',
  },
  {
    quote:
      "The jersey quality rivals what I've seen in stores twice the price. Returns were painless when a size was off.",
    name: 'Priya S.',
    role: 'Weekend League Player',
  },
  {
    quote:
      'Great selection of training gear for our youth academy. Support team helped us set up a bulk order fast.',
    name: 'Tomás R.',
    role: 'Academy Director',
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">What players are saying</h2>
          <p className="mt-3 text-zinc-600">Real reviews from real teams and players.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
              <div className="flex gap-1 text-emerald-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path d="M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L10 14.9l-5.6 3.1 1.4-6.2L1 8.5l6.4-.6z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-zinc-700">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-semibold text-zinc-900">{r.name}</span>
                <span className="text-zinc-500"> &middot; {r.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
