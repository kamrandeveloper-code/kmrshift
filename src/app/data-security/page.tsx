import { Breadcrumbs, CardGrid, container, CtaBand, FeatureList, PageHero, SectionHeading } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages } from "@/lib/site";

export const metadata = pageMetadata({ title: "Data Security", description: "KMR Shift data security principles: human control, role-based access, audit trails, careful migration, backups and honest limits.", path: "/data-security" });

export default function DataSecurityPage() {
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Data Security", href: "/data-security" }]} />
    <PageHero eyebrow="Trust" title={<>Security designed into <span className="text-brand">the workflow.</span></>} description="Clinics, pharmacies and businesses trust software with sensitive operational data. KMR Shift designs access, approvals, audit trails and recovery into the system from the start." primaryHref="/contact" primaryLabel="Discuss Security Needs" secondaryHref="/privacy" secondaryLabel="Privacy Policy" image={siteImages.dashboard} imageLabel="Access, approval, audit" imageChips={["Role based", "Human review"]} />
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Principles" title="Practical safeguards, honestly described" description="Exact controls depend on the product, hosting, integrations and client requirements. We do not claim certifications we do not hold." />
      <CardGrid items={[
        { title: "Role-Based Access", description: "Staff see and change only what their role requires, with manager controls for sensitive actions." },
        { title: "Human Approval", description: "Important customer commitments and operational changes can require review before they take effect." },
        { title: "Audit Trails", description: "Key status changes and sensitive actions are recorded so teams can investigate and learn." },
        { title: "Careful Migration", description: "Legacy data is mapped, validated and reconciled before cutover, with backup and rollback planning." },
        { title: "Least-Privilege Integrations", description: "Connected tools receive only the access and data required for their specific job." },
        { title: "Recovery Planning", description: "Backup, restore and incident responsibilities are agreed before a system becomes business-critical." },
      ]} />
    </div></section>
    <section className="border-b border-rule bg-surface"><div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5"><SectionHeading eyebrow="For dental clinics" title="Patient enquiries need clear boundaries" description="The assistant collects and routes information. Clinics approve answer wording, escalation rules and who can access the reception dashboard." /></div>
      <div className="lg:col-span-7"><FeatureList items={["No diagnosis or treatment advice by automation", "Escalation for urgent or sensitive messages", "Reception confirmation of appointments", "Clinic-approved prices and policy wording only", "Access limited to authorized clinic users", "Retention agreed with the clinic"]} /></div>
    </div></section>
    <CtaBand title="Have a security or data question?" description="Tell us your sector, current system and compliance needs. We will explain what KMR Shift can support and what needs specialist advice." />
  </>;
}
