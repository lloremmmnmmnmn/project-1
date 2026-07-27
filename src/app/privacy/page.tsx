import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { LegalContent } from "@/components/shared/legal-content";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects personal data.`,
};

const sections = [
  {
    heading: "Information we collect",
    body: [
      "We collect information you provide directly, such as your name, email, and message content when you use our contact, feedback, or job application forms. We also collect limited technical data (such as browser type and pages visited) to improve site performance and security.",
    ],
  },
  {
    heading: "How we use your information",
    body: [
      "Information submitted through our forms is used solely to respond to your inquiry, process your application, or route your feedback to the relevant department. We do not sell or rent personal data to third parties.",
    ],
  },
  {
    heading: "Data retention",
    body: [
      "We retain personal data only as long as necessary to fulfill the purpose for which it was collected, or as required by applicable law and our Regulation on Personal Data Protection.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "You have the right to request access to, correction of, or deletion of your personal data. To exercise these rights, contact our Department of Legal & Regulatory Affairs.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `Questions about this policy can be directed to ${siteConfig.contact.email}.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy" crumbs={[{ label: "Privacy Policy" }]} />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <LegalContent sections={sections} />
        </div>
      </section>
    </>
  );
}
