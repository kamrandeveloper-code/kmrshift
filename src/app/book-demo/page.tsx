import { Breadcrumbs, CardGrid, container, SectionHeading } from "@/components/sections";
import { ContactPanel } from "@/components/contact-panel";
import { pageMetadata } from "@/lib/seo";
import { siteImages } from "@/lib/site";

export const metadata = pageMetadata({ title: "Book a Software Demo", description: "Book a focused KMR Shift demo for AI Assisted Dental Clinic, pharmacy software, legacy modernization or a custom management system.", path: "/book-demo" });

export default function BookDemoPage() {
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Book a Demo", href: "/book-demo" }]} />
    <ContactPanel eyebrow="Book a demo" title="See it around your workflow." description="Choose the product or service, tell us about your clinic, pharmacy or current system, and we will prepare a focused walkthrough." defaultInterest="AI Assisted Dental Clinic demo" submitLabel="Request Demo" image={siteImages.dentalReception} imageLabel="See your workflow in the demo" />
    <section className="border-b border-rule bg-surface"><div className={`${container} py-16 sm:py-20`}>
      <SectionHeading eyebrow="What happens next" title="A practical demo, not a generic sales tour" />
      <CardGrid items={[
        { title: "We review your context", description: "Your sector, current process, team size and the problem you want to solve." },
        { title: "We show the relevant flow", description: "Dental enquiry capture, pharmacy billing and stock, or the custom workflow that matters to you." },
        { title: "You get a clear next step", description: "Scope, implementation needs, data requirements and questions to decide before committing." },
      ]} />
    </div></section>
  </>;
}
