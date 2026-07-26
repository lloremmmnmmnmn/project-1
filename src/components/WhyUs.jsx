const features = [
  {
    title: 'Authentic Gear',
    desc: 'Licensed kits and equipment sourced directly from top brands.',
    icon: 'M9 12l2 2 4-4m5-2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Fast, Free Shipping',
    desc: 'Free delivery on orders over $75, with most gear arriving in 2-3 days.',
    icon: 'M3 7h11v8H3zM14 10h4l3 3v2h-7z M6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z',
  },
  {
    title: 'Easy 30-Day Returns',
    desc: "Didn't work out? Send it back for a full refund, no questions asked.",
    icon: 'M4 4v6h6M20 20v-6h-6M4 10a8 8 0 0113.66-5.66M20 14a8 8 0 01-13.66 5.66',
  },
  {
    title: 'Support That Shows Up',
    desc: 'Real humans on chat and email, ready to help you gear up right.',
    icon: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-zinc-900 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight text-white">Why teams choose us</h2>
          <p className="mt-3 text-zinc-400">
            We outfit weekend leagues and academy squads alike &mdash; built on trust, not hype.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title}>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                  <path d={f.icon} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
