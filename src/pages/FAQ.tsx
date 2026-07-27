import PageHeader from '@/components/shared/PageHeader'
import { Container, Section } from '@/components/ui/Section'
import Reveal from '@/components/ui/Reveal'
import Accordion from '@/components/ui/Accordion'
import Button from '@/components/ui/Button'

const faqs = [
  {
    question: 'How do I choose the right machine for my jobsite?',
    answer:
      'Start with the category page for your application, then compare candidate machines on the Products page using our smart filters — power class, weight class, and fuel type narrow the field quickly. For borderline decisions, our engineers can review your slab specification, coating type, or square footage and recommend a configuration directly.',
  },
  {
    question: 'Do you offer machines for rental fleets, not just direct purchase?',
    answer:
      'Yes. Most of our VERTEX and STRATA line machines are supplied to rental fleets across our distribution network. Contact us with your fleet size and region and we will connect you with a certified partner.',
  },
  {
    question: 'What is included in the standard warranty?',
    answer:
      'Every machine ships with a limited warranty covering manufacturing defects in materials and workmanship — terms vary from 1 to 3 years by product line and are listed on each product page. Drivetrain components on VERTEX and select STRATA machines carry extended 3-year coverage.',
  },
  {
    question: 'Can I get technical drawings or CAD files for a machine?',
    answer:
      'Technical drawings and downloadable specification sheets are available on each product detail page. For CAD files or custom integration drawings, reach out to our engineering team through the contact form.',
  },
  {
    question: 'Do you offer operator training?',
    answer:
      'Yes — our regional service centers offer on-site and virtual operator training for all ride-on and industrial-scale equipment, typically scheduled around delivery or commissioning.',
  },
  {
    question: 'How quickly can spare parts be delivered?',
    answer:
      'Genuine spare parts ship from regional distribution hubs, typically arriving within 24–72 hours across our primary service territories. Emergency fleet-down requests are prioritized through our service center network.',
  },
  {
    question: 'Are your machines compliant with EU and OSHA dust regulations?',
    answer:
      'Our surface preparation and grinding platforms are engineered around H-Class HEPA dust extraction compatibility to help crews meet respirable crystalline silica exposure limits under both EU and OSHA frameworks. Always pair machines with a rated extractor for compliant operation.',
  },
  {
    question: 'Do you sell internationally?',
    answer:
      'We currently serve contractors, fleets, and distributors in 46 countries across Europe, North America, and select markets in Asia-Pacific. Use the contact form to check availability and lead times for your region.',
  },
]

export default function FAQ() {
  return (
    <div className="bg-mist text-obsidian dark:bg-obsidian dark:text-mist">
      <PageHeader
        eyebrow="Support"
        crumb="FAQ"
        title="Frequently asked questions"
        description="Answers to the questions we hear most from contractors, fleet managers, and specifiers."
      />

      <Section className="!py-16">
        <Container className="max-w-3xl">
          <Reveal>
            <Accordion items={faqs} />
          </Reveal>

          <Reveal delay={0.1} className="mt-14 rounded-2xl border border-graphite-3 p-8 text-center">
            <h3 className="font-display text-xl font-semibold">Still have questions?</h3>
            <p className="mt-2 text-sm text-silver">Our engineering team responds to technical inquiries within one business day.</p>
            <Button to="/contact" className="mt-6">
              Contact Us
            </Button>
          </Reveal>
        </Container>
      </Section>
    </div>
  )
}
