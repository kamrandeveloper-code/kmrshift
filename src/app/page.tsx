import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { JsonLd } from "@/components/json-ld";
import { AnswerBox, CapabilityMarquee, CardGrid, container, CtaBand, Eyebrow, Faq, Process, SectionHeading, VisualCard } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Software Products, AI Dental Assistant & Custom Systems",
  description: "KMR Shift builds an AI reception assistant for dental clinics, pharmacy POS software, legacy modernization, custom management systems, web applications, APIs and automation.",
  path: "/",
});

const products = [
  { meta: "Product 01", title: "AI Assisted Dental Clinic", description: "An AI reception assistant for dental clinics that answers website and WhatsApp enquiries, captures booking requests, supports reminders and helps fill cancelled slots while your team stays in control.", href: "/products/ai-assisted-dental-clinic", image: siteImages.dentalReception },
  { meta: "Product 02", title: "Pharmacy Software", description: "Offline-first pharmacy management and POS software for billing, inventory, expiry control, reporting and synchronization when connectivity returns.", href: "/products/pharmacy-software", image: siteImages.pharmacyCounter },
  { meta: "Built around you", title: "Custom Systems", description: "When off-the-shelf software does not fit, we design management systems around your real workflow, roles, reports and integrations.", href: "/services/custom-software" },
] as const;

const services = [
  { title: "Legacy Modernization", description: "Rebuild Access, FoxPro, Visual Basic and aging desktop systems as secure web applications without losing the business rules inside them.", href: "/services/legacy-modernization" },
  { title: "Custom Software", description: "Dashboards, portals, inventory, billing, booking and operations systems designed around how your team actually works.", href: "/services/custom-software" },
  { title: "Web & App Development", description: "Business websites, web applications, cross-platform mobile apps, e-commerce experiences and APIs that convert visitors and simplify operations.", href: "/services/web-app-development", image: siteImages.webApp },
  { title: "Automation & Integrations", description: "Remove repetitive copying between WhatsApp, email, spreadsheets, accounting tools and internal systems.", href: "/services/automation" },
  { title: "Database Migration", description: "Clean, map and move legacy data with checks at every stage, so reports and history remain trustworthy.", href: "/services/legacy-modernization#data" },
  { title: "Product Engineering", description: "Turn a focused idea into a usable product through small, tested releases instead of one risky big launch.", href: "/services/custom-software#process" },
] as const;

const problems = [
  { title: "Enquiries arrive after hours", description: "Patients and customers message when reception is closed. KMR Shift captures the request and gives your team a clear next action." },
  { title: "Spreadsheets run the business", description: "Stock, bookings, bills and follow-ups scattered across files create errors. A focused system brings the workflow into one place." },
  { title: "Old software blocks growth", description: "Desktop tools tied to one PC make remote work, reporting and integrations difficult. We modernize in controlled stages." },
  { title: "Staff repeat the same work", description: "Manual reminders, data entry and status checks consume time. Automation handles routine steps and leaves judgement to people." },
  { title: "Reports arrive too late", description: "Owners need current sales, stock, bookings and exceptions, not end-of-month surprises assembled by hand." },
  { title: "Generic software does not fit", description: "Your process may be the advantage. We shape permissions, screens and reports around it instead of forcing a template." },
] as const;

const faqs = [
  { question: "What does KMR Shift build?", answer: "KMR Shift builds software products and custom systems. Current products include AI Assisted Dental Clinic and pharmacy management and POS software. Services include legacy modernization, custom software, web applications, APIs, automation and integrations." },
  { question: "Is AI Assisted Dental Clinic the whole company?", answer: "No. AI Assisted Dental Clinic is one KMR Shift product for dental practices. KMR Shift also builds pharmacy software and custom business systems." },
  { question: "Can KMR Shift modernize our existing desktop software?", answer: "Yes. We audit the current system, preserve important business logic, migrate data carefully and rebuild the workflow as a secure web application in stages." },
  { question: "How do we start?", answer: "Book a demo or contact info@kmrshift.com with your current process and the problem you want to solve. We will recommend a practical first step and explain what it involves before building." },
  { question: "Do you work with businesses outside Pakistan?", answer: "Yes. The dental product is designed for clinics in markets including the UK and Ireland, and custom software work can be delivered remotely with clear written updates and demos." },
] as const;

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />
      <section className="relative isolate overflow-x-clip border-b border-rule" aria-labelledby="hero-heading">
        <div aria-hidden="true" className="grid-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_70%_at_78%_45%,black,transparent)]" />
        <div aria-hidden="true" className="animate-glow absolute -right-32 top-8 -z-10 size-[28rem] rounded-full bg-brand/25 blur-3xl" />
        <div className={`${container} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:py-24`}>
          <div className="hero-stagger lg:col-span-6">
            <Eyebrow>Products · Services · Automation</Eyebrow>
            <h1 id="hero-heading" className="mt-5 max-w-[15ch] text-balance font-display text-[clamp(2.5rem,1.7rem+3.4vw,4.2rem)] font-bold leading-[1.01] tracking-[-0.03em] text-obsidian">
              Practical software. <span className="text-brand">Less manual work.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              KMR Shift builds an AI reception assistant for dental clinics, pharmacy POS software, and custom systems that modernize legacy software and simplify daily operations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/book-demo">Book a Demo</ButtonLink>
              <ButtonLink href="/products/ai-assisted-dental-clinic" variant="secondary">Explore Dental AI</ButtonLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-obsidian/70">
              <li className="flex items-center gap-2"><span className="pulse-dot size-2 rounded-full bg-brand" />Direct communication</li><li>Fast static pages</li><li>Human control built in</li>
            </ul>
          </div>
          <div className="relative lg:col-span-6" aria-label="KMR Shift software team and product workflows">
            <div aria-hidden="true" className="absolute -inset-3 rotate-2 rounded-md border border-brand/35" />
            <VisualCard image={siteImages.heroTeam} label="Built around real workflows" chips={["Dental AI", "Pharmacy POS", "Custom systems"]} priority />
            <div className="animate-float absolute -bottom-8 left-4 hidden w-64 overflow-hidden rounded-md border border-rule bg-surface shadow-frame-raised sm:block lg:-left-10">
              <Image src={siteImages.dentalReception.src} width={siteImages.dentalReception.width} height={siteImages.dentalReception.height} alt={siteImages.dentalReception.alt} sizes="256px" className="aspect-[16/9] h-auto w-full object-cover" />
              <p className="flex items-center justify-between px-4 py-3 text-sm font-semibold text-obsidian">Patient enquiry captured <span className="text-brand">●</span></p>
            </div>
            <div className="animate-float-soft absolute -top-5 right-4 rounded-full border border-rule bg-surface/95 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-obsidian shadow-frame-raised backdrop-blur">Less manual work</div>
          </div>
        </div>
      </section>
      <CapabilityMarquee items={["AI dental reception", "WhatsApp enquiries", "Pharmacy POS", "Offline billing", "Legacy modernization", "Custom dashboards", "APIs and automation", "Human approval"]} />

      <section className="border-b border-rule" aria-labelledby="products-heading">
        <div className={`${container} py-16 sm:py-20 lg:py-24`}>
          <SectionHeading eyebrow="Products" title="Focused products for real operational problems" description="Start with a product built for your sector, then adapt the workflow, branding and integrations around your team." />
          <CardGrid items={products} />
        </div>
      </section>

      <section className="bg-obsidian text-paper" aria-labelledby="services-heading">
        <div className={`${container} py-16 sm:py-20 lg:py-24`}>
          <div className="max-w-3xl">
            <Eyebrow>Services</Eyebrow>
            <h2 id="services-heading" className="mt-4 font-display text-[clamp(1.9rem,1.45rem+1.8vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.02em]">Engineering for systems your business depends on</h2>
            <p className="mt-5 leading-relaxed text-paper/65 sm:text-lg">We begin with the workflow, not a feature list. Then we build, improve or connect the software needed to make that workflow simpler.</p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <VisualCard image={siteImages.legacy} label="Legacy systems, modernized" chips={["Data preserved", "Staged launch"]} />
            <VisualCard image={siteImages.dashboard} label="Dashboards owners can use" chips={["Live exceptions", "Clear next actions"]} />
          </div>
          <CardGrid items={services} dark />
        </div>
      </section>

      <section className="border-b border-rule">
        <div className={`${container} py-16 sm:py-20 lg:py-24`}>
          <SectionHeading eyebrow="Problems solved" title="Where KMR Shift helps first" description="The best first release removes one expensive bottleneck and proves value before a larger system is built." />
          <CardGrid items={problems} />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <AnswerBox question="What is KMR Shift?" answer="KMR Shift is a software company that builds sector products and custom business systems, including an AI reception assistant for dental clinics, pharmacy POS software, legacy modernization, web applications, APIs and automation." />
            <AnswerBox question="Why choose a focused system over generic software?" answer="A focused system matches your roles, approvals, reports and customer journey. That reduces workarounds, training friction and manual copying between tools." />
          </div>
        </div>
      </section>

      <section className="border-b border-rule">
        <div className={`${container} py-16 sm:py-20 lg:py-24`}>
          <SectionHeading eyebrow="Process" title="A controlled path from problem to working software" description="Small, visible releases. No mystery build and no forced big-bang launch." />
          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5"><VisualCard image={siteImages.workspace} label="Prototype, build, improve" chips={["Small releases", "Direct feedback"]} /></div>
            <div className="lg:col-span-7"><p data-reveal className="max-w-2xl text-lg leading-relaxed text-muted">You see working screens early, test the workflow with your team and approve each slice before the next one begins.</p></div>
          </div>
          <Process steps={[
            { title: "Understand", description: "Map users, workflow, data, constraints and the outcome that matters." },
            { title: "Prototype", description: "Show the key screens and flow early so decisions are based on something real." },
            { title: "Build in slices", description: "Deliver tested vertical slices your team can review and use progressively." },
            { title: "Launch and improve", description: "Train, monitor, fix friction and add the next highest-value improvement." },
          ]} />
        </div>
      </section>

      <section className="border-b border-rule bg-surface">
        <div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
          <div className="lg:col-span-5"><SectionHeading eyebrow="Why KMR Shift" title="Engineering clarity, not sales theatre" /><div className="mt-8"><VisualCard image={siteImages.pharmacyShelves} label="Real operations first" chips={["Stock", "Bookings", "Reports"]} /></div></div>
          <div className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:col-span-7">
            {[
              ["Honest scope", "We explain what is included, what is not, and where a simpler option may be better."],
              ["Human control", "Automation supports staff decisions. Important actions can require review and approval."],
              ["Maintainable code", "Clear architecture, typed interfaces and documentation make future changes safer."],
              ["Direct access", "You communicate with the builder, see progress and give feedback on working screens."],
            ].map(([title, description]) => (
              <article key={title} data-reveal className="card-lift bg-paper p-6 sm:p-8"><h3 className="font-display text-xl font-medium text-obsidian">{title}</h3><p className="mt-3 leading-relaxed text-muted">{description}</p></article>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faqs} />
      <CtaBand />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: "KMR Shift products and services", itemListElement: [...products, ...services].map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.title, url: `${siteUrl}${item.href.split("#")[0]}` })) }} />
    </>
  );
}
