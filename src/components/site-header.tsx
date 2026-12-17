"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { MobileNav } from "@/components/mobile-nav";
import { productLinks, serviceLinks, siteImages } from "@/lib/site";

function Dropdown({ label, href, items, active }: { label: string; href: string; items: readonly { label: string; href: string; description: string }[]; active: boolean }) {
  return (
    <div className="group relative">
      <Link href={href} className={`nav-link inline-flex min-h-11 items-center gap-1 rounded-md px-3.5 py-2 text-[15px] font-medium transition-colors hover:text-obsidian ${active ? "nav-link-active text-obsidian" : "text-muted"}`} aria-haspopup="true" aria-current={active ? "page" : undefined}>
        {label}<span aria-hidden="true" className="text-brand transition-transform duration-300 group-hover:rotate-180">▾</span>
      </Link>
      <div className="invisible absolute left-0 top-full z-50 w-80 translate-y-1 border border-rule bg-surface p-2 opacity-0 shadow-frame-raised transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="block rounded-xs px-4 py-3 transition duration-300 hover:translate-x-1 hover:bg-paper">
            <span className="block font-display font-medium text-obsidian">{item.label}</span>
            <span className="mt-1 block text-sm leading-relaxed text-muted">{item.description}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-medium">Skip to content</a>
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-6 lg:h-[76px] lg:px-8">
        <Link href="/" className="-m-1 inline-flex shrink-0 rounded-xs p-1" aria-label="KMR Shift home">
          <Image src={siteImages.logo.src} width={siteImages.logo.width} height={siteImages.logo.height} alt="KMR Shift" loading="eager" className="h-11 w-auto transition-transform duration-300 hover:scale-[1.03] lg:h-14" />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li><Dropdown label="Products" href="/products" items={productLinks} active={isActive("/products")} /></li>
            <li><Dropdown label="Services" href="/services" items={serviceLinks} active={isActive("/services")} /></li>
            {[{ label: "Blog", href: "/blog" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }].map((link) => (
              <li key={link.href}><Link href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className={`nav-link inline-flex min-h-11 items-center rounded-md px-3.5 py-2 text-[15px] font-medium transition-colors hover:text-obsidian ${isActive(link.href) ? "nav-link-active text-obsidian" : "text-muted"}`}>{link.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block"><ButtonLink href="/book-demo" size="md">Book a Demo</ButtonLink></div>
        <MobileNav />
      </div>
    </header>
  );
}
