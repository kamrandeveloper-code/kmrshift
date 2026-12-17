import { JsonLd } from "@/components/json-ld";
import { AnswerBox, Breadcrumbs, CardGrid, container, CtaBand, Faq, FeatureList, PageHero, Process, SectionHeading } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages } from "@/lib/site";
import { siteUrl } from "@/lib/site";

export const metadata = pageMetadata({ title: "Custom Software & Management Systems", description: "Custom management systems, dashboards, portals, web applications and APIs designed around your workflow, roles, reports and integrations.", path: "/services/custom-software" });
const faqs = [
  { question: "When should a business build custom software?", answer: "Build custom software when your workflow, customer journey, permissions or reporting needs are important enough that generic tools create constant workarounds, duplicate entry or poor visibility." },
  { question: "What can KMR Shift build?", answer: "Management systems, booking and operations dashboards, inventory and billing tools, customer portals, internal workflow systems, web applications and APIs." },
  { question: "How do you reduce project risk?", answer: "We start with a focused first release, show working screens early, test with real workflow examples, and expand in vertical slices instead of building everything before feedback." },
] as const;

export default function CustomSoftwarePage() {
  return <>
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "Service", name: "Custom Software Development", provider: { "@id": `${siteUrl}/#organization` }, url: `${siteUrl}/services/custom-software`, description: "Custom management systems, dashboards, portals, web applications and APIs." },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ]} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Custom Software", href: "/services/custom-software" }]} />
    <PageHero eyebrow="Service · Custom software" title={<>Software shaped around <span className="text-brand">how you work.</span></>} description="Management systems, dashboards, portals and APIs designed around your roles, approvals, data and reports — not forced into a generic template." primaryLabel="Discuss Your System" image={siteImages.dashboard} imageLabel="Dashboards with next actions" imageChips={["Roles", "Reports", "Approvals"]} />
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="What we build" title="Systems for operations, customers and owners" />
      <CardGrid items={[
        { title: "Management Systems", description: "Bookings, patients, customers, inventory, billing, staff tasks and reports in one controlled workflow." },
        { title: "Dashboards", description: "Current operational numbers, exceptions and next actions for managers and owners." },
        { title: "Customer Portals", description: "Secure self-service for requests, documents, payments, status updates and communication." },
        { title: "Internal Tools", description: "Replace spreadsheet chains with validation, permissions, search and audit history." },
        { title: "Web Applications", description: "Responsive products for staff and customers with maintainable architecture and clear UX." },
        { title: "APIs", description: "Reliable interfaces that connect your system to messaging, payments, accounting and partner tools." },
      ]} />
    </div></section>
    <section id="process" className="scroll-mt-24 border-b border-rule bg-surface"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Delivery process" title="Small slices. Visible progress." />
      <Process steps={[
        { title: "Discovery", description: "Understand users, workflow, data, constraints and the first measurable outcome." },
        { title: "Prototype", description: "Validate key screens and decisions before deep engineering begins." },
        { title: "Vertical Slices", description: "Build complete paths from interface to database that can be tested end to end." },
        { title: "Launch", description: "Train users, monitor real usage and prioritize the next improvement." },
      ]} />
    </div></section>
    <section className="border-b border-rule"><div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5"><SectionHeading eyebrow="Engineering standards" title="Built to be maintained" /></div>
      <div className="lg:col-span-7"><FeatureList items={["Role-based permissions", "Audit logs for sensitive actions", "Validated forms and clear error states", "Search, filters and paginated data", "Responsive staff and customer interfaces", "API-first integration points", "Backups and recovery planning", "Documentation for future changes"]} /></div>
    </div></section>
    <section className="border-b border-rule bg-surface"><div className={`${container} py-16 sm:py-20`}><AnswerBox question="What is the first step in a custom software project?" answer="Map the current workflow and choose one valuable slice to prototype. That gives stakeholders a real screen to judge and prevents a large build based on assumptions." /></div></section>
    <Faq items={faqs} heading="Custom software questions" />
    <CtaBand />
  </>;
}
