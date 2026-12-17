import { Breadcrumbs, container, PageHero } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { contactEmail, siteImages } from "@/lib/site";

export const metadata = pageMetadata({ title: "Privacy Policy", description: "How KMR Shift handles website enquiries and product-related personal data, including contact, retention and security principles.", path: "/privacy" });

const sections = [
  ["Information we collect", "When you contact KMR Shift or request a demo, we may collect your name, work email, company or clinic, phone number if you provide it, product interest and the message you send. Website hosting and security tools may process technical data such as IP address, browser type and pages requested."],
  ["How we use information", "We use enquiry information to respond, prepare demos, discuss projects, provide support and maintain business records. We do not sell personal information."],
  ["Product data", "For client systems, the client normally decides what patient, customer, staff or business data is entered and why. KMR Shift processes that data only to provide, support and secure the agreed service, subject to the contract and applicable law."],
  ["Sharing", "We may use service providers for hosting, email, analytics, messaging or support where needed to operate the website or deliver a service. Providers should receive only the information required for their role."],
  ["Retention", "Enquiry records are kept while they remain useful for communication, project history, legal or accounting purposes, then deleted or anonymized when no longer needed. Client product retention is agreed during implementation."],
  ["Your choices", `You can ask to access, correct or delete personal information we hold about you, or object to certain processing, by emailing ${contactEmail}. We may need to verify identity and may retain records where law or legitimate business needs require it.`],
  ["Security", "We use access control, authentication and operational safeguards appropriate to the system. No internet service can promise absolute security, so sensitive data should only be shared through agreed channels."],
  ["Updates", "This page may be updated as products, providers or legal requirements change. The current version is the one published here."],
] as const;

export default function PrivacyPage() {
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy", href: "/privacy" }]} />
    <PageHero eyebrow="Privacy" title="Privacy, in plain language." description="This page explains how KMR Shift handles website enquiries and product-related information. It is general information, not legal advice." primaryHref="/contact" primaryLabel="Contact KMR Shift" secondaryHref="/data-security" secondaryLabel="Data Security" image={siteImages.database} imageLabel="Your data, handled carefully" imageChips={["Access control", "No data selling"]} />
    <section className="border-b border-rule"><div className={`${container} max-w-4xl py-16 sm:py-20`}>
      <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">Last updated 17 December 2026</p>
      <div className="mt-10 divide-y divide-rule border-y border-rule">
        {sections.map(([title, body]) => <section key={title} className="py-7"><h2 className="font-display text-2xl font-medium text-obsidian">{title}</h2><p className="mt-3 leading-relaxed text-muted">{body}</p></section>)}
      </div>
    </div></section>
  </>;
}
