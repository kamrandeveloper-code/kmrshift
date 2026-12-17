import { JsonLd } from "@/components/json-ld";
import { AnswerBox, Breadcrumbs, CardGrid, container, CtaBand, Faq, FeatureList, PageHero, Process, SectionHeading, VisualCard } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages } from "@/lib/site";
import { siteUrl } from "@/lib/site";

export const metadata = pageMetadata({ title: "Pharmacy Management & POS Software", description: "Offline-first pharmacy management and POS software for billing, inventory, batch and expiry control, purchasing, reporting and synchronization.", path: "/products/pharmacy-software" });

const faqs = [
  { question: "Does the pharmacy software work without internet?", answer: "Yes. The product direction is offline-first for core billing, sales and inventory work, with synchronization to an online API when connectivity returns." },
  { question: "Who is it designed for?", answer: "Independent pharmacies, medical stores and pharmacy chains in Pakistan that need controlled billing, stock, expiry, purchasing and reporting workflows." },
  { question: "Can it manage batch and expiry dates?", answer: "Yes. Batch, expiry, supplier and stock movement workflows are central to the inventory design, with alerts for low stock and near-expiry items." },
  { question: "Is FBR integration live?", answer: "KMR Shift does not claim live or authorized FBR integration on this page. Tax and reporting requirements should be confirmed for your pharmacy and jurisdiction during demo and implementation planning." },
] as const;

export default function PharmacyPage() {
  return <>
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "KMR Shift Pharmacy Software", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: `${siteUrl}/products/pharmacy-software`, provider: { "@id": `${siteUrl}/#organization` }, description: "Offline-first pharmacy management and POS software for billing, inventory, batch and expiry control, purchasing, reporting and synchronization." },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
    ]} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Pharmacy Software", href: "/products/pharmacy-software" }]} />
    <PageHero eyebrow="Product · Pharmacies" title={<>Pharmacy operations that keep working <span className="text-brand">offline.</span></>} description="A complete pharmacy management and POS system for billing, inventory, purchasing, expiry control and reporting — designed for independent pharmacies, medical stores and chains in Pakistan." primaryLabel="Book a Pharmacy Demo" image={siteImages.pharmacyCounter} imageLabel="Counter to stock room" imageChips={["Offline POS", "Inventory", "Expiry control"]}>
      <AnswerBox question="What is offline-first pharmacy software?" answer="Core counter work such as billing and stock lookup continues during internet outages. Transactions and stock movements synchronize with the online system when connectivity returns." />
    </PageHero>
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Core modules" title="One system from counter to stock room" />
      <CardGrid items={[
        { title: "POS & Billing", description: "Fast counter billing, returns, discounts, payment handling and clear receipts for busy pharmacy teams." },
        { title: "Inventory Control", description: "Stock levels, batch tracking, expiry alerts, adjustments and movement history across products and branches." },
        { title: "Purchasing", description: "Supplier orders, goods receipt, purchase returns and cost tracking connected to inventory." },
        { title: "Offline Operation", description: "Continue essential sales and stock work during connectivity loss, then synchronize safely." },
        { title: "Roles & Permissions", description: "Granular access for cashiers, pharmacists, managers and owners, with accountability for sensitive actions." },
        { title: "Reports", description: "Sales, stock, expiry, supplier and branch reports owners can review without rebuilding spreadsheets." },
      ]} />
    </div></section>
    <section className="border-b border-rule bg-surface"><div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5"><SectionHeading eyebrow="Implementation" title="Configured around your pharmacy" description="Products, suppliers, branches, user roles and opening stock need careful setup. We plan migration and training before go-live." /></div>
      <div className="lg:col-span-7"><FeatureList items={["Product and supplier master data", "Opening stock and batch import", "Branch and counter configuration", "User roles and approval rules", "Receipt and report formats", "Staff training and go-live support", "Backup and recovery planning", "Tax workflow confirmed during implementation"]} /></div>
    </div></section>
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Daily flow" title="Designed for the counter, controlled by management" />
      <Process steps={[
        { title: "Sell", description: "Find products quickly, check batch and expiry, bill and take payment." },
        { title: "Track", description: "Stock, cash and returns update with a clear audit trail." },
        { title: "Reorder", description: "Low-stock and expiry signals help purchasing happen before shelves empty." },
        { title: "Review", description: "Owners see branch performance and exceptions in current reports." },
      ]} />
    </div></section>
    <section className="border-b border-rule bg-surface"><div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-7"><VisualCard image={siteImages.pharmacyShelves} label="Stock visible, expiry controlled" chips={["Batch tracking", "Purchasing", "Reports"]} /></div>
      <div className="lg:col-span-5"><SectionHeading eyebrow="In practice" title="From shelf to counter to owner report" description="Inventory, purchasing, billing and expiry workflows stay connected, so staff spend less time searching and owners see exceptions earlier." /></div>
    </div></section>
    <Faq items={faqs} heading="Pharmacy software questions" />
    <CtaBand title="See pharmacy workflows without the spreadsheet chase." description="Book a demo around billing, inventory, expiry control, offline operation and the reports your owners need." />
  </>;
}
