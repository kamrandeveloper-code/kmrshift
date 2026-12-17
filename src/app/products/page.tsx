import { Breadcrumbs, CardGrid, container, CtaBand, PageHero, SectionHeading } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages } from "@/lib/site";

export const metadata = pageMetadata({ title: "Software Products", description: "Explore KMR Shift products: AI Assisted Dental Clinic for dental reception and booking requests, and offline-first pharmacy management and POS software.", path: "/products" });

export default function ProductsPage() {
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }]} />
    <PageHero eyebrow="KMR Shift products" title={<>Software built for <span className="text-brand">specific work.</span></>} description="Our products focus on the daily workflows where missed enquiries, stock errors and manual follow-up cost real time. Each can be demonstrated around your clinic or pharmacy process." image={siteImages.dentalTeam} imageLabel="Products for daily operations" imageChips={["Dental", "Pharmacy", "Custom fit"]} />
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Product catalogue" title="Choose the workflow you want to improve" />
      <CardGrid items={[
        { meta: "Dental clinics", title: "AI Assisted Dental Clinic", description: "Website chat and WhatsApp reception support, booking request capture, reminders, cancelled-slot follow-up and a reception dashboard with human handover.", href: "/products/ai-assisted-dental-clinic", image: siteImages.dentalReception },
        { meta: "Pharmacies", title: "Pharmacy Software", description: "Offline-first POS, billing, inventory, batch and expiry control, purchasing, reporting and synchronization for independent pharmacies and chains.", href: "/products/pharmacy-software", image: siteImages.pharmacyShelves },
        { meta: "Custom fit", title: "Need a different product?", description: "If your workflow is unique, KMR Shift can design a management system around your roles, data and reporting needs.", href: "/services/custom-software", image: siteImages.dashboard },
      ]} />
    </div></section>
    <CtaBand title="See the product with your workflow in mind." />
  </>;
}
