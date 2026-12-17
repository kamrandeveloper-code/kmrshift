import { Breadcrumbs } from "@/components/sections";
import { ContactPanel } from "@/components/contact-panel";
import { pageMetadata } from "@/lib/seo";
import { siteImages } from "@/lib/site";

export const metadata = pageMetadata({ title: "Contact KMR Shift", description: "Contact KMR Shift at info@kmrshift.com or WhatsApp +92 319 6165027 for dental AI, pharmacy software, legacy modernization and custom systems.", path: "/contact" });

export default function ContactPage() {
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]} />
    <ContactPanel eyebrow="Contact" title="Tell us what you are trying to solve." description="Whether you need a product demo, a legacy system modernized or a custom workflow built, start with the problem and current process." image={siteImages.workspace} imageLabel="Talk to the builder" />
  </>;
}
