import { AnswerBox, Breadcrumbs, CardGrid, container, CtaBand, PageHero, SectionHeading } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages } from "@/lib/site";

export const metadata = pageMetadata({ title: "About KMR Shift", description: "KMR Shift builds practical software products and custom systems, including AI Assisted Dental Clinic, pharmacy software, legacy modernization and automation.", path: "/about" });

export default function AboutPage() {
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />
    <PageHero eyebrow="About KMR Shift" title={<>Engineering first. <span className="text-brand">Business problem always.</span></>} description="KMR Shift helps clinics, pharmacies and growing businesses replace manual work, disconnected tools and aging software with focused products and custom systems." primaryLabel="Book a Demo" secondaryHref="/services" secondaryLabel="Explore Services" image={siteImages.workspace} imageLabel="Direct, practical engineering" imageChips={["Honest scope", "Small releases"]}>
      <AnswerBox question="What is KMR Shift?" answer="KMR Shift is a software company building sector products and custom systems: AI Assisted Dental Clinic, pharmacy management and POS software, legacy modernization, web applications, APIs and automation." />
    </PageHero>
    <section className="border-b border-rule"><div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5"><SectionHeading eyebrow="Our approach" title="Understand the work before recommending software" description="Every business reaches a point where manual follow-up, scattered spreadsheets or old software starts getting in the way. We map that reality first, then decide what should be built, improved or connected." /></div>
      <div className="space-y-5 leading-relaxed text-muted lg:col-span-7">
        <p>For dental clinics, that means capturing patient enquiries and booking requests without removing reception control. For pharmacies, it means billing and inventory that keep working offline. For established businesses, it often means modernizing a legacy system without losing the rules and history inside it.</p>
        <p>We prefer small, tested releases, direct communication and honest scope. If a product fits, we demonstrate it around your workflow. If custom software is better, we explain the first slice and why it matters.</p>
        <p>KMR Shift works remotely with businesses in Pakistan and international markets, including dental clinics in the UK and Ireland.</p>
      </div>
    </div></section>
    <section className="border-b border-rule bg-surface"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Principles" title="How we work" />
      <CardGrid items={[
        { title: "Practical before impressive", description: "A system earns trust when staff can use it under real pressure, not when a demo looks clever." },
        { title: "Human control", description: "Automation prepares, routes and reminds. People approve sensitive decisions and customer commitments." },
        { title: "No invented proof", description: "We do not publish fake clients, testimonials, statistics or guarantees. Capability is shown through working demos and clear scope." },
        { title: "Maintainable systems", description: "Clear architecture and documentation protect your investment when requirements change." },
        { title: "Data respect", description: "Access control, audit trails and careful migration are part of the build, not optional extras." },
        { title: "Direct communication", description: "You see progress, ask questions and give feedback without layers of account management." },
      ]} />
    </div></section>
    <CtaBand />
  </>;
}
