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
  logo: { src: "/brand/kmrshift.webp", width: 2194, height: 717 },
  heroTeam: { src: "/images/hero-software-team.webp", width: 1600, height: 1000, alt: "Software developers building a modern web system at dual monitors" },
  dentalReception: { src: "/images/dental-reception.webp", width: 1400, height: 1000, alt: "Patient speaking with reception staff in a bright modern dental clinic" },
  dentalTeam: { src: "/images/dental-clinic-team.webp", width: 1400, height: 1000, alt: "Dental clinic team reviewing patient information together" },
  pharmacyCounter: { src: "/images/pharmacy-counter.webp", width: 1400, height: 1000, alt: "Pharmacist working at a computer behind a pharmacy counter" },
  pharmacyShelves: { src: "/images/pharmacy-shelves.webp", width: 1400, height: 1000, alt: "Pharmacy staff member organising medicine on stocked shelves" },
  legacy: { src: "/images/legacy-modernization.webp", width: 1400, height: 1000, alt: "Vintage office desk with an old desktop computer representing legacy software" },
  webApp: { src: "/images/web-app-development.webp", width: 1400, height: 1000, alt: "Developer workstation with laptop and monitors showing code" },
  dashboard: { src: "/images/custom-software-dashboard.webp", width: 1400, height: 1000, alt: "Person reviewing operational charts on a laptop dashboard" },
  workspace: { src: "/images/about-workspace.webp", width: 1400, height: 1000, alt: "Business team collaborating around laptops in a modern workspace" },
  apis: { src: "/images/apis-integrations.webp", width: 1400, height: 1000, alt: "Engineer connecting network cables in a server rack for system integrations" },
  automation: { src: "/images/automation-workflow.webp", width: 1400, height: 1000, alt: "Team mapping a business workflow with planning notes on a wall" },
  database: { src: "/images/database-migration.webp", width: 1400, height: 1000, alt: "Secure server room aisle representing database migration and infrastructure" },
  blogDental: { src: "/images/blog-dental-bookings.webp", width: 1200, height: 800, alt: "Modern dental treatment room ready for patients" },
  blogNewClinic: { src: "/images/blog-new-clinic.webp", width: 1200, height: 800, alt: "Bright new dental clinic treatment room" },
  blogLegacy: { src: "/images/blog-legacy-modernization.webp", width: 1200, height: 800, alt: "Old desktop computer on a clean desk" },
  og: { src: "/images/og-kmrshift.jpg", width: 1200, height: 630, alt: "KMR Shift software products and custom systems" },
} as const;

export const productLinks = [
  { label: "AI Assisted Dental Clinic", href: "/products/ai-assisted-dental-clinic", description: "AI reception for website and WhatsApp enquiries" },
  { label: "Pharmacy Software", href: "/products/pharmacy-software", description: "Offline-first POS, billing and inventory" },
] as const;

export const serviceLinks = [
  { label: "Legacy Modernization", href: "/services/legacy-modernization", description: "Desktop and aging systems rebuilt for the web" },
  { label: "Web & App Development", href: "/services/web-app-development", description: "Websites, web apps, mobile apps and e-commerce" },
  { label: "Custom Software", href: "/services/custom-software", description: "Management systems, dashboards and APIs" },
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
