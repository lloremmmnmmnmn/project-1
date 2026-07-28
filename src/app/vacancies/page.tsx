import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { VacanciesBrowser } from "@/components/sections/vacancies-browser";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Vacancies",
  description: `Open job vacancies and career opportunities at ${siteConfig.name}.`,
};

export default function VacanciesPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Join our team"
        description="Help us build the digital infrastructure serving millions of citizens. Explore open roles below."
        crumbs={[{ label: "Vacancies" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <VacanciesBrowser />
        </div>
      </section>
    </>
  );
}
