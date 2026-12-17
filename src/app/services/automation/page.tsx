import type React from "react";
import { JsonLd } from "@/components/json-ld";
import { AnswerBox, Breadcrumbs, CardGrid, container, CtaBand, Faq, FeatureList, PageHero, Process, SectionHeading, VisualCard } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { contactEmail, contactPhone, siteImages, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Business Automation & API Integration Services",
  description: "KMR Shift automates reminders, approvals, data movement, status updates, document workflows, inventory sync and exception alerts through reliable APIs, with human review, logs, retries and audit controls.",
  path: "/services/automation",
  image: "/images/automation-workflow.webp",
  imageAlt: siteImages.automation.alt,
});

const faqs = [
  { question: "What business processes can KMR Shift automate?", answer: "KMR Shift can automate reminders, approvals, data movement, status updates, document and email workflows, inventory synchronization, report preparation and exception alerts. Sensitive actions can stay behind human review instead of running fully automatically." },
  { question: "Can automation connect to our existing tools?", answer: "Yes, when the tools provide an API, webhook, database access or a controlled import and export route. KMR Shift connects messaging, email, calendars, accounting, inventory, CRM and internal systems with validation, retries and logs." },
  { question: "Will automation replace our staff?", answer: "No. The goal is to remove repetitive copying and chasing so staff can handle judgement, relationships and exceptions. Important decisions can require approval before anything is sent or changed." },
  { question: "How do you stop automation from making mistakes?", answer: "We map triggers and owners first, validate data before action, use approval steps for sensitive work, retry safely, log every run, flag exceptions and provide a clear way to pause or correct a workflow." },
  { question: "Where should we start with automation?", answer: "Start with one frequent, measurable bottleneck such as appointment reminders, approval chasing, stock updates or status notifications. Prove that workflow, then connect the next one." },
] as const;

const workflowChips = ["Reminder sent", "Approval routed", "Stock synced", "Exception flagged"] as const;

export default function AutomationPage() {
  return <>
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "Service", name: "Business Automation and API Integration", serviceType: "Workflow automation, API integration and business process automation", provider: { "@id": `${siteUrl}/#organization` }, url: `${siteUrl}/services/automation`, image: `${siteUrl}/images/automation-workflow.webp`, description: "Automation for reminders, approvals, data movement, status updates, document workflows, inventory sync and exception alerts with human review, logs, retries and audit controls.", areaServed: ["Pakistan", "United Kingdom", "Ireland", "Worldwide"] },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }, { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` }, { "@type": "ListItem", position: 3, name: "Automation", item: `${siteUrl}/services/automation` }] },
    ]} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Automation", href: "/services/automation" }]} />
    <PageHero
      eyebrow="Service · Automation & integrations"
      title={<>Remove copying. <span className="text-brand">Keep judgement.</span></>}
      description="KMR Shift connects your tools and automates reminders, approvals, data movement and status updates, while people stay in control of decisions, relationships and exceptions."
      primaryLabel="Book an Automation Demo"
      secondaryHref="/contact"
      secondaryLabel="Talk to KMR Shift"
      image={siteImages.automation}
      imageLabel="Workflow mapped before automation"
      imageChips={["Trigger", "Review", "Follow up"]}
    />
    <section className="border-b border-rule bg-surface">
      <div className={`${container} py-10 sm:py-12`}>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {workflowChips.map((item, index) => (
            <li key={item} data-reveal style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties} className="workflow-chip flex min-h-12 items-center gap-3 border border-rule bg-paper px-4 py-3 text-sm font-semibold text-obsidian">
              <span aria-hidden="true" className="pulse-dot size-2 shrink-0 rounded-full bg-brand" />{item}<span aria-hidden="true" className="ml-auto text-brand">✓</span>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="What we automate" title="Routine work handled. Exceptions made visible." description="Start with the workflow your team repeats every day, then add controls and reporting so automation stays trustworthy as volume grows." />
      <CardGrid items={[
        { title: "Reminders & Follow-ups", description: "Appointment, payment, renewal, recall and task reminders prepared and sent at the right time, with replies routed to the right person.", image: siteImages.dentalReception, href: "/products/ai-assisted-dental-clinic" },
        { title: "Approvals", description: "Route requests to the correct owner, chase pending decisions, record who approved what, and stop work until approval is clear.", image: siteImages.workspace },
        { title: "Data Movement", description: "Move validated data between forms, spreadsheets, databases and internal systems without retyping the same record in three places.", image: siteImages.database },
        { title: "Status Updates", description: "Keep customers and staff informed when a booking, order, ticket, bill or delivery changes state.", image: siteImages.dashboard },
        { title: "Document & Email Workflows", description: "Generate, file, route and track invoices, reports, confirmations and email actions with a clear audit trail.", image: siteImages.webApp },
        { title: "Inventory Sync & Exception Alerts", description: "Synchronize stock and product data, then flag low stock, failed syncs, missing fields and unusual changes for review.", image: siteImages.pharmacyShelves, href: "/products/pharmacy-software" },
      ]} />
    </div></section>

    <section className="relative isolate overflow-hidden border-b border-rule bg-obsidian text-paper">
      <div aria-hidden="true" className="grid-dots-inverse absolute inset-0 -z-10 [mask-image:linear-gradient(to_right,black,transparent_78%)]" />
      <div aria-hidden="true" className="animate-glow absolute -right-28 top-10 -z-10 size-80 rounded-full bg-brand/30 blur-3xl" />
      <div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
        <div className="lg:col-span-5">
          <p className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-paper/70"><span aria-hidden="true" className="size-1.5 bg-brand" />APIs & integrations</p>
          <h2 className="mt-4 text-balance font-display text-[clamp(1.9rem,1.45rem+1.8vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.02em]">Your tools should talk to each other.</h2>
          <p className="mt-5 leading-relaxed text-paper/65 sm:text-lg">Connect WhatsApp, email, calendars, accounting, inventory, CRM, payment and internal databases through documented APIs and webhooks, with permissions and logs for sensitive actions.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/book-demo" className="inline-flex min-h-12 items-center rounded-md bg-brand px-5 py-3 font-semibold text-obsidian transition hover:-translate-y-0.5">Book a Demo <span aria-hidden="true" className="ml-2">→</span></a>
            <a href={`mailto:${contactEmail}`} className="inline-flex min-h-12 items-center rounded-md border border-paper/25 px-5 py-3 font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-paper/10">{contactEmail}</a>
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <div aria-hidden="true" className="absolute -inset-3 -rotate-1 rounded-md border border-brand/35" />
          <VisualCard image={siteImages.apis} label="Systems connected through APIs" chips={["Webhooks", "Retries", "Audit logs"]} />
          <div className="animate-float-soft absolute -bottom-5 left-5 hidden items-center gap-3 border border-rule bg-surface px-4 py-3 text-obsidian shadow-frame-raised sm:flex"><span aria-hidden="true" className="pulse-dot size-2.5 rounded-full bg-brand" /><span className="text-sm font-semibold">Human review stays in control</span></div>
        </div>
      </div>
    </section>

    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Process" title="Map. Connect. Guard. Measure." description="Automation is engineered like software, not glued together and hoped for the best." />
      <Process steps={[
        { title: "Map", description: "Identify triggers, owners, data, approval points and the outcome that proves value." },
        { title: "Connect", description: "Use APIs, webhooks or controlled imports to link the tools involved." },
        { title: "Guard", description: "Add validation, retries, logs, permissions and human review for sensitive actions." },
        { title: "Measure", description: "Track completed runs, failures, exceptions and time saved so the workflow keeps improving." },
      ]} />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <AnswerBox question="What is business process automation?" answer="Business process automation uses software rules and integrations to complete repetitive steps such as reminders, approvals, data movement and status updates, while flagging exceptions for people to review." />
        <AnswerBox question="When should automation require human approval?" answer="Human approval is important when an action affects money, patient or customer communication, stock, records, access or legal responsibility. KMR Shift can prepare the action and wait for a named person to approve it." />
      </div>
    </div></section>

    <section className="border-b border-rule bg-surface"><div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5">
        <SectionHeading eyebrow="Controls" title="Automation you can audit" description="Every important workflow should show what happened, who approved it, what failed and what needs attention next." />
        <div className="mt-8"><VisualCard image={siteImages.dashboard} label="Exceptions and next actions" chips={["Logs", "Retries", "Approvals"]} /></div>
      </div>
      <div className="lg:col-span-7">
        <FeatureList items={["Human approval for sensitive actions", "Validation before data is changed", "Retry rules for temporary failures", "Run logs and audit history", "Exception alerts instead of silent failure", "Role-based access and permissions", "Pause and correction controls", "Reports for owners and managers"]} />
      </div>
    </div></section>

    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Use cases" title="Where automation pays back first" />
      <CardGrid items={[
        { title: "Dental Clinics", description: "Capture after-hours enquiries, prepare booking requests, send reminders, follow up recalls and help fill cancelled slots while reception confirms.", href: "/products/ai-assisted-dental-clinic", image: siteImages.dentalTeam },
        { title: "Pharmacies", description: "Sync stock, flag expiry and low-stock exceptions, prepare reports and keep billing data consistent across counters and branches.", href: "/products/pharmacy-software", image: siteImages.pharmacyCounter },
        { title: "Operations Teams", description: "Route approvals, update statuses, move data between tools and give managers a live exception list instead of end-of-day chasing.", href: "/services/custom-software", image: siteImages.workspace },
      ]} />
      <div className="mt-10 flex flex-col gap-3 border border-rule bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p className="max-w-2xl leading-relaxed text-muted">Tell us one repetitive workflow. We will map the trigger, owner, data and approval point, then recommend the smallest safe automation to build first.</p>
        <div className="flex flex-wrap gap-3">
          <a href="/book-demo" className="inline-flex min-h-12 items-center rounded-md bg-brand px-5 py-3 font-semibold text-obsidian transition hover:-translate-y-0.5">Book a Demo</a>
          <a href={contactPhone.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-md border border-obsidian/20 px-5 py-3 font-semibold text-obsidian transition hover:-translate-y-0.5">WhatsApp {contactPhone.display}</a>
        </div>
      </div>
    </div></section>

    <Faq items={faqs} heading="Automation questions" />
    <CtaBand title="Automate the bottleneck your team feels every day." description="Share the current process and tools. We will suggest a controlled first workflow with human review, logs and measurable results." />
  </>;
}
