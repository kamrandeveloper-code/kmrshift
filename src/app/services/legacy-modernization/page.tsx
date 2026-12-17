import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { AnswerBox, Breadcrumbs, CardGrid, container, CtaBand, Faq, FeatureList, PageHero, Process, SectionHeading } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({ title: "Legacy Software Modernization", description: "Modernize Access, FoxPro, Visual Basic and aging desktop software into secure web applications with careful data migration and staged cutover.", path: "/services/legacy-modernization" });
const faqs = [
  { question: "What is legacy software modernization?", answer: "It is the controlled process of replacing or rebuilding aging software so it runs securely on modern infrastructure, supports current users and integrations, and preserves the business logic and data the organization depends on." },
  { question: "Do we have to replace everything at once?", answer: "No. A staged approach can modernize reporting, portals or one workflow first, run old and new systems in parallel, and cut over when data and training are ready." },
  { question: "What happens to our historical data?", answer: "Data is profiled, mapped, cleaned, migrated and reconciled. Reports and totals are compared before cutover so history remains usable and trustworthy." },
  { question: "Which legacy systems can KMR Shift work with?", answer: "Common starting points include Microsoft Access, FoxPro, Visual Basic, older .NET desktop applications, spreadsheets and custom databases. The audit confirms the safest path for your stack." },
] as const;

export default function LegacyPage() {
  return <>
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "Service", name: "Legacy Software Modernization", provider: { "@id": `${siteUrl}/#organization` }, url: `${siteUrl}/services/legacy-modernization`, description: "Modernize aging desktop software into secure web applications with data migration and staged cutover." },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ]} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Legacy Modernization", href: "/services/legacy-modernization" }]} />
    <PageHero eyebrow="Service · Legacy modernization" title={<>Your legacy system. <span className="text-brand">Ready for what’s next.</span></>} description="We rebuild outdated desktop software as fast, secure web applications while preserving the rules, data and workflows your team depends on." primaryLabel="Discuss Your System" secondaryHref="/blog/legacy-software-modernization-guide" secondaryLabel="Read the Guide">
      <figure className="overflow-hidden rounded-xs border border-obsidian/20 bg-surface shadow-frame-raised">
        <figcaption className="flex h-8 items-center gap-2 border-b border-rule px-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted"><span className="size-1.5 bg-brand" />Modern web system</figcaption>
        <Image src={siteImages.modernApp.src} width={siteImages.modernApp.width} height={siteImages.modernApp.height} alt="Modern web application interface after legacy software modernization" sizes="(min-width: 1024px) 500px, 92vw" quality={90} className="h-auto w-full" />
      </figure>
    </PageHero>
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="The Shift Protocol" title="Modernization without a risky big bang" />
      <Process steps={[
        { title: "Deep Audit", description: "Map tables, stored procedures, reports, users and workflows to find the critical business logic." },
        { title: "Structural Blueprint", description: "Define architecture, data model, permissions, integrations and migration sequence before building." },
        { title: "Parallel Build", description: "Build and test the new system while the legacy application continues daily operations." },
        { title: "Controlled Cutover", description: "Migrate, reconcile, train and switch over in a planned window with rollback thinking." },
      ]} />
    </div></section>
    <section className="bg-obsidian text-paper"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <div className="max-w-3xl"><p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand">Capabilities</p><h2 className="mt-4 font-display text-[clamp(1.9rem,1.45rem+1.8vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.02em]">What modernization includes</h2></div>
      <CardGrid dark items={[
        { title: "Web Reconstruction", description: "Replace single-PC desktop workflows with responsive applications your team can use securely from approved locations." },
        { title: "Database Migration", description: "Extract, clean, normalize and reconcile legacy data into a maintainable database structure." },
        { title: "Reporting Renewal", description: "Recreate critical reports and add current dashboards without losing historical comparisons." },
        { title: "Permissions & Audit", description: "Role-based access, approval rules and activity history for sensitive operational actions." },
        { title: "Live Integrations", description: "Connect accounting, messaging, payment, inventory and other tools through purpose-built APIs." },
        { title: "Training & Support", description: "Prepare users with role-based guidance, cutover support and a prioritized improvement backlog." },
      ]} />
    </div></section>
    <section id="data" className="scroll-mt-24 border-b border-rule"><div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5"><SectionHeading eyebrow="Data first" title="Your history is an asset, not an afterthought" description="Migration quality decides whether staff trust the new system. We validate counts, totals, relationships and sample records before cutover." /></div>
      <div className="lg:col-span-7"><FeatureList items={["Source data profiling", "Field and code mapping", "Duplicate and orphan record checks", "Historical report reconciliation", "Parallel-run comparison", "Backup and rollback planning"]} /></div>
    </div></section>
    <section className="border-b border-rule bg-surface"><div className={`${container} py-16 sm:py-20`}>
      <AnswerBox question="How long does legacy modernization take?" answer="It depends on data quality, number of workflows, integrations and reporting needs. KMR Shift recommends an audit and a first usable slice before committing to a full timeline." />
    </div></section>
    <Faq items={faqs} heading="Legacy modernization questions" />
    <CtaBand title="Bring us the system everyone is afraid to touch." description="We will map the logic, data and risks, then recommend a staged modernization path your team can actually adopt." />
  </>;
}
