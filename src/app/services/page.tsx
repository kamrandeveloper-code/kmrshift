import { JsonLd } from "@/components/json-ld";
import { AnswerBox, Breadcrumbs, CardGrid, container, CtaBand, Faq, PageHero, Process, SectionHeading } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages } from "@/lib/site";
import { siteUrl } from "@/lib/site";

export const metadata = pageMetadata({ title: "Software Development Services", description: "Legacy modernization, custom software, management systems, web applications, APIs, automation and integrations by KMR Shift.", path: "/services" });
const faqs = [
  { question: "What software services does KMR Shift offer?", answer: "Legacy modernization, custom software and management systems, web applications, APIs, automation, integrations and database migration." },
  { question: "Can you improve an existing system instead of rebuilding it?", answer: "Yes. We first audit the workflow, data and constraints. Sometimes integration, reporting or a focused module is safer than a full rebuild." },
  { question: "How is a project priced?", answer: "Pricing depends on scope, data migration, integrations, users and support needs. After a short discovery discussion, KMR Shift explains the recommended first release and what it includes before work begins." },
] as const;

export default function ServicesPage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Software Development Services", provider: { "@id": `${siteUrl}/#organization` }, url: `${siteUrl}/services`, serviceType: ["Legacy modernization", "Custom software development", "Web application development", "API development", "Automation and integrations"] }} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]} />
    <PageHero eyebrow="Services" title={<>Build, modernize and connect <span className="text-brand">the systems behind your business.</span></>} description="KMR Shift starts with everyday operational problems — manual work, scattered spreadsheets, aging desktop software and disconnected tools — then builds the smallest reliable system that solves them." primaryLabel="Discuss Your Project" image={siteImages.heroTeam} imageLabel="Engineering around your workflow" imageChips={["Modernize", "Build", "Connect"]} />
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Service inventory" title="Choose the right starting point" />
      <CardGrid items={[
        { title: "Legacy Modernization", description: "Rebuild desktop and aging systems as secure web applications while preserving business logic and data history.", href: "/services/legacy-modernization", image: siteImages.legacy },
        { title: "Custom Software", description: "Management systems, dashboards, portals and internal tools shaped around your exact workflow.", href: "/services/custom-software", image: siteImages.dashboard },
        { title: "Web & App Development", description: "Business websites, web applications, cross-platform mobile apps, e-commerce, dashboards and APIs with SEO, AEO and GEO structure.", href: "/services/web-app-development", image: siteImages.webApp },
        { title: "APIs & Integrations", description: "Connect accounting, messaging, payment, calendar, inventory and internal systems through reliable APIs.", href: "#automation" },
        { title: "Automation", description: "Automate reminders, approvals, data movement and status updates while keeping human review where it matters.", href: "#automation" },
        { title: "Database Migration", description: "Clean and move legacy data with mapping, validation and reconciliation before cutover.", href: "/services/legacy-modernization#data" },
      ]} />
    </div></section>
    <section id="web-applications" className="scroll-mt-24 border-b border-rule bg-surface"><div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5"><SectionHeading eyebrow="Web applications & APIs" title="Fast interfaces. Reliable data flows." description="We build responsive applications with role-based access, audit trails, reporting and APIs that other tools can safely use." /></div>
      <div className="lg:col-span-7"><AnswerBox question="When does a business need a custom web application?" answer="When spreadsheets, email threads or generic tools cannot handle its workflow, permissions, reporting or customer journey without constant workarounds." /></div>
    </div></section>
    <section id="automation" className="scroll-mt-24 border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Automation & integrations" title="Remove copying. Keep judgement." description="Automation should move information, prepare follow-up and flag exceptions. People remain responsible for decisions, relationships and quality." />
      <Process steps={[
        { title: "Map", description: "Identify triggers, owners, data and approval points in the current process." },
        { title: "Connect", description: "Use APIs, webhooks or controlled imports to link the tools involved." },
        { title: "Guard", description: "Add validation, retries, logs and human review for sensitive actions." },
        { title: "Measure", description: "Track time saved, failures and exceptions so the workflow keeps improving." },
      ]} />
    </div></section>
    <Faq items={faqs} />
    <CtaBand />
  </>;
}
