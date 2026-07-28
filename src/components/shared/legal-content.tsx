import { Reveal } from "@/components/shared/reveal";

export interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalContent({ sections }: { sections: LegalSection[] }) {
  return (
    <div className="mx-auto max-w-3xl">
      {sections.map((section, i) => (
        <Reveal key={section.heading} delay={i * 0.03} className="mb-10 last:mb-0">
          <h2 className="text-xl font-bold">{section.heading}</h2>
          {section.body.map((paragraph, j) => (
            <p key={j} className="mt-3 leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </Reveal>
      ))}
    </div>
  );
}
