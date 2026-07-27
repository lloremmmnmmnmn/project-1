import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { LegalContent } from "@/components/shared/legal-content";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: `The accessibility commitment and standards followed by ${siteConfig.name}.`,
};

const sections = [
  {
    heading: "Our commitment",
    body: [
      `${siteConfig.name} is committed to ensuring digital accessibility for people of all abilities. We continually improve the user experience for everyone and apply relevant accessibility standards.`,
    ],
  },
  {
    heading: "Conformance status",
    body: [
      "This website is designed to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. These guidelines explain how to make web content more accessible for people with disabilities and more usable for everyone.",
    ],
  },
  {
    heading: "Accessibility features",
    body: [
      "This site includes semantic HTML landmarks, full keyboard navigability, visible focus indicators, sufficient color contrast, resizable text, and an on-page accessibility panel that lets you enable larger text, high contrast, reduced motion, and underlined links.",
    ],
  },
  {
    heading: "Feedback",
    body: [
      `We welcome your feedback on the accessibility of this website. If you encounter an accessibility barrier, please contact us at ${siteConfig.contact.email} or ${siteConfig.contact.phone}, and we will work to address the issue.`,
    ],
  },
];

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Commitment"
        title="Accessibility statement"
        crumbs={[{ label: "Accessibility" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <LegalContent sections={sections} />
        </div>
      </section>
    </>
  );
}
