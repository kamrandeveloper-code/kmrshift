import { JsonLd } from "@/components/json-ld";
import { AnswerBox, Breadcrumbs, CardGrid, container, CtaBand, Faq, FeatureList, PageHero, Process, SectionHeading, VisualCard } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Web & App Development Services",
  description: "KMR Shift builds fast business websites, web applications, cross-platform mobile apps, dashboards, e-commerce experiences and APIs designed to convert visitors and simplify operations.",
  path: "/services/web-app-development",
  image: "/images/web-app-development.webp",
  imageAlt: siteImages.webApp.alt,
});

const faqs = [
  { question: "What web and app development services does KMR Shift offer?", answer: "KMR Shift builds business websites, web applications, cross-platform mobile apps, customer portals, dashboards, e-commerce experiences and APIs. The right format depends on your users, workflow, budget and how often the product will change." },
  { question: "Should we build a website, web app or mobile app first?", answer: "Start where customers or staff already are. A fast responsive website or web app is often the best first release because it works across devices without app-store friction. A mobile app makes sense when offline use, device features, push notifications or frequent repeat use are central." },
  { question: "Can KMR Shift redesign an existing website or app?", answer: "Yes. We review speed, structure, content, conversion paths, accessibility and maintainability, then improve the highest-value pages and flows first instead of forcing a risky full rebuild." },
  { question: "Will the website be SEO and AI-search friendly?", answer: "We build semantic pages with clear headings, metadata, structured data, internal links, fast static delivery where suitable, and direct answer sections that help search engines and AI systems understand the business." },
  { question: "Can the app connect to our existing systems?", answer: "Yes. APIs and integrations can connect payments, messaging, calendars, inventory, accounting, CRM and internal databases, with permissions and audit controls for sensitive actions." },
] as const;

export default function WebAppDevelopmentPage() {
  return <>
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "Service", name: "Web and App Development", serviceType: "Website, web application and mobile app development", provider: { "@id": `${siteUrl}/#organization` }, url: `${siteUrl}/services/web-app-development`, image: `${siteUrl}/images/web-app-development.webp`, description: "Business websites, web applications, cross-platform mobile apps, dashboards, e-commerce experiences and APIs.", areaServed: ["Pakistan", "United Kingdom", "Ireland", "Worldwide"] },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }, { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` }, { "@type": "ListItem", position: 3, name: "Web & App Development", item: `${siteUrl}/services/web-app-development` }] },
    ]} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Web & App Development", href: "/services/web-app-development" }]} />
    <PageHero
      eyebrow="Service · Web & app development"
      title={<>Websites and apps that <span className="text-brand">win enquiries.</span></>}
      description="Fast business websites, web applications and cross-platform mobile apps with clear UX, strong content structure, dashboards and APIs — built to turn visitors into customers and staff work into simple flows."
      primaryLabel="Discuss Your Website or App"
      secondaryHref="/services/custom-software"
      secondaryLabel="Custom Software"
      image={siteImages.webApp}
      imageLabel="Design, build, launch, improve"
      imageChips={["Websites", "Web apps", "Mobile apps"]}
    />
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="What we build" title="One product team for web, mobile and operations" description="Choose the smallest useful release first, prove it with real users, then expand the features that create revenue or save time." />
      <CardGrid items={[
        { title: "Business Websites", description: "Fast, credible websites with service pages, local SEO structure, enquiry paths, booking or demo CTAs and content your team can maintain.", image: siteImages.workspace },
        { title: "Web Applications", description: "Portals, dashboards, booking systems, inventory tools and internal platforms with roles, permissions, search, reports and audit trails.", image: siteImages.dashboard },
        { title: "Mobile App Development", description: "Cross-platform apps for customers and staff when mobile access, notifications, camera, location or offline workflows matter.", image: siteImages.webApp },
        { title: "E-commerce Experiences", description: "Product catalogues, checkout journeys, order management and integrations shaped around how your customers actually buy.", href: "/contact", image: siteImages.pharmacyCounter },
        { title: "Dashboards & Admin Panels", description: "Clear operational views for owners and managers: exceptions, next actions, sales, bookings, stock and team performance.", href: "/services/custom-software", image: siteImages.dashboard },
        { title: "APIs & Integrations", description: "Connect payments, WhatsApp, calendars, accounting, inventory, CRM and legacy databases through reliable, documented APIs.", href: "/services#automation", image: siteImages.apis },
      ]} />
    </div></section>
    <section className="border-b border-rule bg-surface"><div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5"><SectionHeading eyebrow="Conversion first" title="Attractive is not enough. It must work." description="Every page needs a job: explain the offer, answer objections, build trust and make the next step obvious on mobile and desktop." /></div>
      <div className="lg:col-span-7"><VisualCard image={siteImages.heroTeam} label="Fast pages, clear journeys" chips={["SEO", "AEO", "GEO", "Analytics ready"]} /></div>
    </div></section>
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Delivery process" title="From idea to launched product" />
      <Process steps={[
        { title: "Discover", description: "Users, goals, content, competitors, integrations and the first release that proves value." },
        { title: "Design", description: "Sitemap, wireframes, visual direction and key screens reviewed before heavy build." },
        { title: "Build", description: "Responsive frontend, backend, database, APIs, forms, permissions and analytics in tested slices." },
        { title: "Launch & Grow", description: "Performance checks, SEO setup, training, monitoring and prioritized improvements after real use." },
      ]} />
    </div></section>
    <section className="border-b border-rule bg-surface"><div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5"><SectionHeading eyebrow="Included standards" title="Built for speed, search and maintenance" /></div>
      <div className="lg:col-span-7"><FeatureList items={["Responsive mobile-first interfaces", "Semantic SEO, AEO and GEO structure", "Metadata, schema and sitemap setup", "Accessible forms with loading and success states", "Duplicate-submit protection", "Image optimization and fast static pages where suitable", "Role-based access for admin areas", "Documentation and handover guidance"]} /></div>
    </div></section>
    <section className="border-b border-rule"><div className={`${container} grid gap-6 py-16 sm:py-20 lg:grid-cols-2`}>
      <AnswerBox question="How much does web or app development cost?" answer="Cost depends on pages, user roles, integrations, data, design depth and launch timeline. KMR Shift scopes a practical first release first, so you can judge value before committing to a larger build." />
      <AnswerBox question="Can you improve our current website instead of rebuilding?" answer="Yes. We can improve speed, design, content structure, calls to action, forms, SEO and analytics in stages, then rebuild only the parts that limit growth." />
    </div></section>
    <Faq items={faqs} heading="Web and app development questions" />
    <CtaBand title="Tell us what your website or app must achieve." description="Share your current site, product idea or workflow. We will recommend the fastest sensible first release and what it should include." />
  </>;
}
