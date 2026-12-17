import Link from "next/link";
import { contactEmail, contactPhone, productLinks, serviceLinks } from "@/lib/site";

const columns = [
  { title: "Products", links: productLinks },
  { title: "Services", links: serviceLinks },
  { title: "Company", links: [
    { label: "About", href: "/about" }, { label: "Blog", href: "/blog" },
    { label: "Book a Demo", href: "/book-demo" }, { label: "Contact", href: "/contact" },
  ]},
  { title: "Trust", links: [
    { label: "Privacy", href: "/privacy" }, { label: "Data Security", href: "/data-security" },
  ]},
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate bg-obsidian text-paper">
      <div aria-hidden="true" className="grid-dots-inverse absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-14 sm:py-16 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 rounded-xs font-display text-xl font-bold tracking-[-0.02em]">
              <span aria-hidden="true" className="size-6 rounded-xs bg-brand" />
              KMR <span className="text-brand">Shift</span>
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-paper/60">
              Practical software products and custom systems for clinics, pharmacies and growing businesses.
            </p>
            <ul className="mt-6 space-y-2.5">
              <li><a href={`mailto:${contactEmail}`} className="inline-flex min-h-10 items-center text-paper/80 transition-colors hover:text-brand">{contactEmail}</a></li>
              <li><a href={contactPhone.tel} className="inline-flex min-h-10 items-center text-paper/80 transition-colors hover:text-brand">{contactPhone.display}</a></li>
              <li><a href={contactPhone.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-paper/80 transition-colors hover:text-brand">WhatsApp <span className="sr-only">(opens WhatsApp)</span></a></li>
            </ul>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="lg:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-paper/45">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}><Link href={link.href} className="inline-flex min-h-10 items-center text-paper/75 transition duration-300 hover:translate-x-1 hover:text-brand">{link.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-rule-inverse py-6 font-mono text-[11px] uppercase tracking-[0.08em] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} KMR Shift. All rights reserved.</p>
          <p className="flex items-center gap-4"><span className="flex items-center gap-2"><span aria-hidden="true" className="size-1.5 bg-brand" />Products · Services · Automation</span><a href="#main" className="inline-flex min-h-10 items-center text-paper/70 transition-colors hover:text-brand">Back to top ↑</a></p>
        </div>
      </div>
    </footer>
  );
}
