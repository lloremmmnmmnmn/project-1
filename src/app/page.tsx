import { Hero } from "@/components/sections/hero";
import { StatsSection } from "@/components/sections/stats-section";
import { OverviewSection } from "@/components/sections/overview-section";
import { ServicesSection } from "@/components/sections/services-section";
import { NewsSection } from "@/components/sections/news-section";
import { DepartmentsSection } from "@/components/sections/departments-section";
import { LeadershipSection } from "@/components/sections/leadership-section";
import { EventsSection } from "@/components/sections/events-section";
import { DocumentsSection } from "@/components/sections/documents-section";
import { PublicationsSection } from "@/components/sections/publications-section";
import { PartnersSection } from "@/components/sections/partners-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <OverviewSection />
      <ServicesSection />
      <NewsSection />
      <DepartmentsSection />
      <LeadershipSection />
      <EventsSection />
      <DocumentsSection />
      <PublicationsSection />
      <PartnersSection />
      <ContactCtaSection />
    </>
  );
}
