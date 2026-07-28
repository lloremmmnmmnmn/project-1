import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { DocumentsBrowser } from "@/components/sections/documents-browser";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Document Center",
  description: `Laws, regulations, reports, and official documents published by ${siteConfig.name}.`,
};

export default function DocumentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Document Center"
        title="Laws, regulations & public documents"
        description="Search, preview, and download official legislation, reports, and guidelines."
        crumbs={[{ label: "Documents" }]}
      />
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <DocumentsBrowser />
        </div>
      </section>
    </>
  );
}
