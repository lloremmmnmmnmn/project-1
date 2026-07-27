import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal, RevealGroup } from "@/components/shared/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { MediaPlaceholder } from "@/components/shared/media-placeholder";
import { siteConfig } from "@/content/site";
import { departments } from "@/content/departments";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name} — address, phone, email, and department contacts.`,
};

export default function ContactsPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Contact us"
        description="Reach our public service team for questions, feedback, or in-person assistance."
        crumbs={[{ label: "Contacts" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="rounded-3xl border border-border bg-card p-8 shadow-premium sm:p-10">
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              We typically respond within two business days.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <MediaPlaceholder tone="navy" icon="MapPin" className="aspect-[4/3] w-full rounded-2xl shadow-premium" iconClassName="h-12 w-12" />
            </Reveal>
            <Reveal delay={0.15} className="rounded-2xl border border-border bg-card p-6 shadow-premium">
              <ul className="flex flex-col gap-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {siteConfig.contact.address}
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="hover:text-primary">
                    {siteConfig.contact.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-primary">
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-primary" />
                  {siteConfig.contact.workingHours}
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-20 sm:py-28">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Department directory
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Reach a specific department
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept) => (
              <Reveal
                key={dept.slug}
                className="rounded-2xl border border-border bg-card p-5 shadow-premium"
              >
                <h3 className="text-sm font-semibold">{dept.shortName}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{dept.head}</p>
                <div className="mt-3 flex flex-col gap-1.5 text-xs text-muted-foreground">
                  <a href={`mailto:${dept.email}`} className="flex items-center gap-1.5 hover:text-primary">
                    <Mail className="h-3 w-3" /> {dept.email}
                  </a>
                  <a href={`tel:${dept.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-primary">
                    <Phone className="h-3 w-3" /> {dept.phone}
                  </a>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
