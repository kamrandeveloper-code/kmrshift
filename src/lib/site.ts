export const siteUrl = "https://www.kmrshift.com";
export const siteName = "KMR Shift";
export const siteDescription =
  "KMR Shift builds practical software products and custom systems: an AI reception assistant for dental clinics, pharmacy management and POS software, legacy modernization, web applications, APIs and automation.";

export const contactEmail = "info@kmrshift.com";
export const contactPhone = {
  display: "+92 319 6165027",
  tel: "tel:+923196165027",
  whatsapp: "https://wa.me/923196165027",
} as const;

export const siteImages = {
  logo: { src: "/brand/kmrshift.webp", width: 168, height: 32 },
  legacyApp: { src: "/hero/legacy-desktop-app.png", width: 1200, height: 900 },
  modernApp: { src: "/hero/modern-web-app.png", width: 1600, height: 1000 },
} as const;

export const productLinks = [
  { label: "AI Assisted Dental Clinic", href: "/products/ai-assisted-dental-clinic", description: "AI reception for website and WhatsApp enquiries" },
  { label: "Pharmacy Software", href: "/products/pharmacy-software", description: "Offline-first POS, billing and inventory" },
] as const;

export const serviceLinks = [
  { label: "Legacy Modernization", href: "/services/legacy-modernization", description: "Desktop and aging systems rebuilt for the web" },
  { label: "Custom Software", href: "/services/custom-software", description: "Management systems, web apps and APIs" },
  { label: "Automation & Integrations", href: "/services#automation", description: "Connect tools and remove repetitive work" },
] as const;

export const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const emailjsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
} as const;
