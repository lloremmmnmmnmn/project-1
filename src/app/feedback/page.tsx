import type { Metadata } from "next";
import { MessageSquare, ShieldCheck, Clock3 } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Reveal } from "@/components/shared/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Feedback & Complaints",
  description: `Submit feedback or a complaint about a public service at ${siteConfig.name}.`,
};

const points = [
  {
    icon: MessageSquare,
    title: "Every submission is read",
    description: "Feedback is routed to the relevant department for review.",
  },
  {
    icon: Clock3,
    title: "2 business day response",
    description: "We aim to acknowledge every submission within two business days.",
  },
  {
    icon: ShieldCheck,
    title: "Your data is protected",
    description: "Submissions are handled under our personal data protection policy.",
  },
];

export default function FeedbackPage() {
  return (
    <>
      <PageHero
        eyebrow="We're listening"
        title="Feedback & complaints"
        description="Help us improve. Share feedback, report an issue, or file a complaint about any public service."
        crumbs={[{ label: "Feedback" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-6">
            {points.map((point, i) => (
              <Reveal
                key={point.title}
                delay={i * 0.08}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-premium"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                  <point.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="font-semibold">{point.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{point.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="rounded-3xl border border-border bg-card p-8 shadow-premium sm:p-10">
            <ContactForm variant="feedback" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
