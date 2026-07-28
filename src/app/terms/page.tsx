import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { LegalContent } from "@/components/shared/legal-content";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for the ${siteConfig.name} website and digital services.`,
};

const sections = [
  {
    heading: "Acceptance of terms",
    body: [
      `By accessing this website, you agree to these terms of use. If you do not agree, please do not use this site.`,
    ],
  },
  {
    heading: "Use of content",
    body: [
      "Content published on this site, including news, publications, and open data, may be reused and redistributed in accordance with the Open Data Licensing Policy, unless otherwise noted.",
    ],
  },
  {
    heading: "Service availability",
    body: [
      "We aim to keep this website and its digital services available at all times, but do not guarantee uninterrupted access. Planned maintenance windows will be announced in advance where possible.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      `${siteConfig.name} is not liable for any indirect or consequential loss arising from the use of, or inability to use, this website.`,
    ],
  },
  {
    heading: "Changes to these terms",
    body: [
      "We may update these terms from time to time. Continued use of the site after changes are published constitutes acceptance of the revised terms.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of use" crumbs={[{ label: "Terms of Use" }]} />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <LegalContent sections={sections} />
        </div>
      </section>
    </>
  );
}
