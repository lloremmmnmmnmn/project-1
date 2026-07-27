import { useState, type FormEvent, type ReactNode } from 'react'
import PageHeader from '@/components/shared/PageHeader'
import { Container, Section } from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import MapPlaceholder from '@/components/shared/MapPlaceholder'
import { categories } from '@/data/categories'

const contactMethods = [
  {
    label: 'Phone',
    value: '+1 (800) 555-0142',
    icon: 'M4 2h3l2 5-2.5 1.5a12 12 0 006 6L14 12l5 2v3a2 2 0 01-2 2A17 17 0 014 6a2 2 0 012-2z',
  },
  {
    label: 'Email',
    value: 'contact@obsidian-industrial.com',
    icon: 'M3 5h18v14H3zM3 5l9 7 9-7',
  },
  {
    label: 'WhatsApp',
    value: '+1 (800) 555-0177',
    icon: 'M12 3a9 9 0 00-7.8 13.5L3 21l4.7-1.2A9 9 0 1012 3zm4.6 12.3c-.2.6-1.2 1.1-1.8 1.2-.5.1-1 .1-3.3-.7-2.8-1.1-4.6-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9 0-1.4.7-2 .9-2.3.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.8 2c.1.2.1.4 0 .6l-.4.5c-.1.2-.2.3-.1.5.4.7 1 1.4 1.6 1.9.7.6 1.3.9 1.6 1 .2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.9 1c.2.1.4.2.4.4.1.2.1.7-.1 1.2z',
  },
  {
    label: 'Telegram',
    value: '@obsidian_industrial',
    icon: 'M21 3 2 11l6 2 2 6 3-4 5 4z',
  },
  {
    label: 'Head Office',
    value: 'Maasvlakte Industrieweg 42, 3199 Rotterdam, NL',
    icon: 'M12 2a7 7 0 00-7 7c0 5.5 7 13 7 13s7-7.5 7-13a7 7 0 00-7-7zM12 12a3 3 0 100-6 3 3 0 000 6z',
  },
  {
    label: 'Working Hours',
    value: 'Mon – Fri, 08:00 – 18:00 CET',
    icon: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 6v6l4 2',
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [callbackSubmitted, setCallbackSubmitted] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  function handleCallback(e: FormEvent) {
    e.preventDefault()
    setCallbackSubmitted(true)
  }

  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <PageHeader
        eyebrow="Get In Touch"
        crumb="Contact"
        title="Let's talk about your jobsite"
        description="Whether you need a machine recommendation, a fleet quotation, or engineering support — our team responds within one business day."
      />

      <Section className="!py-16">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <Reveal>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {contactMethods.map((m) => (
                    <div key={m.label} className="rounded-2xl border border-graphite-3 p-5">
                      <svg viewBox="0 0 24 24" className="h-6 w-6 text-orange" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d={m.icon} />
                      </svg>
                      <p className="mt-3 text-xs uppercase tracking-wider text-silver">{m.label}</p>
                      <p className="mt-1 text-sm font-medium">{m.value}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.1} className="mt-8">
                <MapPlaceholder />
              </Reveal>

              <Reveal delay={0.15} className="mt-8 rounded-2xl border border-graphite-3 bg-graphite/[0.03] p-6 dark:bg-graphite/40">
                <h3 className="font-display text-lg font-semibold">Request a callback</h3>
                <p className="mt-1 text-sm text-silver">Leave your number and an engineer will call you back within 24 hours.</p>
                {callbackSubmitted ? (
                  <p className="mt-4 font-mono text-xs uppercase tracking-widest text-orange">Request received — we&apos;ll call you soon.</p>
                ) : (
                  <form onSubmit={handleCallback} className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <input
                      required
                      type="tel"
                      placeholder="+1 (___) ___-____"
                      className="w-full rounded-full border border-graphite-3 bg-transparent px-4 py-2.5 text-sm focus:border-orange focus:outline-none"
                    />
                    <Button type="submit" className="shrink-0">
                      Request Callback
                    </Button>
                  </form>
                )}
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-graphite-3 bg-graphite/[0.03] p-8 dark:bg-graphite/40 sm:p-10">
                <h2 className="font-display text-2xl font-semibold">Send an inquiry</h2>
                {submitted ? (
                  <div className="mt-8 flex flex-col items-center py-16 text-center">
                    <svg viewBox="0 0 48 48" className="h-14 w-14 text-orange" fill="none" stroke="currentColor" strokeWidth="1.4">
                      <circle cx="24" cy="24" r="20" />
                      <path d="M15 24l6 6 12-13" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p className="mt-5 font-display text-lg font-semibold">Thank you — your inquiry was received</p>
                    <p className="mt-2 max-w-xs text-sm text-silver">A member of our team will reach out within one business day.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Field label="Full Name" required>
                      <input required type="text" className={inputClass} placeholder="Jordan Miller" />
                    </Field>
                    <Field label="Company" >
                      <input type="text" className={inputClass} placeholder="Miller Concrete Co." />
                    </Field>
                    <Field label="Email" required>
                      <input required type="email" className={inputClass} placeholder="jordan@company.com" />
                    </Field>
                    <Field label="Phone">
                      <input type="tel" className={inputClass} placeholder="+1 (___) ___-____" />
                    </Field>
                    <Field label="Product Interest" className="sm:col-span-2">
                      <select className={inputClass} defaultValue="">
                        <option value="" disabled>
                          Select a category
                        </option>
                        {categories.map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Message" required className="sm:col-span-2">
                      <textarea
                        required
                        rows={5}
                        className={inputClass}
                        placeholder="Tell us about your project, timeline, and equipment needs..."
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Button type="submit" size="lg" className="w-full sm:w-auto">
                        Submit Inquiry
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </div>
  )
}

const inputClass =
  'w-full rounded-xl border border-graphite-3 bg-transparent px-4 py-3 text-sm placeholder:text-silver/50 focus:border-orange focus:outline-none'

function Field({
  label,
  required,
  children,
  className = '',
}: {
  label: string
  required?: boolean
  children: ReactNode
  className?: string
}) {
  return (
    <label className={`block text-sm ${className}`}>
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-silver">
        {label} {required && <span className="text-orange">*</span>}
      </span>
      {children}
    </label>
  )
}
