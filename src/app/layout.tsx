import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteHeader } from "@/components/site-header";
import { StickyCta } from "@/components/sticky-cta";
import { contactEmail, contactPhone, siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "KMR Shift — Software Products & Custom Systems", template: "%s | KMR Shift" },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  alternates: { canonical: siteUrl },
  openGraph: { title: "KMR Shift — Software Products & Custom Systems", description: siteDescription, url: siteUrl, siteName, type: "website", locale: "en_GB", images: [{ url: "/images/og-kmrshift.jpg", width: 1200, height: 630, alt: "KMR Shift software products and custom systems" }] },
  twitter: { card: "summary_large_image", title: "KMR Shift — Software Products & Custom Systems", description: siteDescription, images: ["/images/og-kmrshift.jpg"] },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }, { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" }], apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }] },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

const structuredData = [
  {
    "@context": "https://schema.org", "@type": "Organization", "@id": `${siteUrl}/#organization`,
    name: siteName, url: siteUrl, logo: `${siteUrl}/brand/kmrshift.webp`, email: contactEmail,
    telephone: contactPhone.display, description: siteDescription,
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: contactEmail, telephone: contactPhone.display, availableLanguage: ["English", "Urdu"] },
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "SoftwareApplication", name: "AI Assisted Dental Clinic", applicationCategory: "BusinessApplication", url: `${siteUrl}/products/ai-assisted-dental-clinic` } },
      { "@type": "Offer", itemOffered: { "@type": "SoftwareApplication", name: "KMR Shift Pharmacy Software", applicationCategory: "BusinessApplication", url: `${siteUrl}/products/pharmacy-software` } },
    ],
  },
  { "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteUrl}/#website`, name: siteName, url: siteUrl, publisher: { "@id": `${siteUrl}/#organization` }, inLanguage: "en" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={structuredData} />
        <RevealObserver />
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
        <div aria-hidden="true" className="h-20 lg:hidden" />
        <StickyCta />
      </body>
    </html>
  );
}
