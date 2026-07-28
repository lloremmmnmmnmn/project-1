import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBanner } from "@/components/shared/cta-banner";
import { FaqBrowser } from "@/components/sections/faq-browser";
import { siteConfig } from "@/content/site";
import { faqs } from "@/content/misc";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Answers to common questions about services offered by ${siteConfig.name}.`,
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Support"
        title="Frequently asked questions"
        description="Quick answers about our digital services, documents, and how to get help."
        crumbs={[{ label: "FAQ" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-page mx-auto max-w-3xl">
          <FaqBrowser />
        </div>
      </section>
      <CtaBanner
        title="Still have a question?"
        description="Our support team is ready to help with anything not covered here."
        primaryLabel="Contact support"
        primaryHref="/contacts"
      />
    </>
  );
}
