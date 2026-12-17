"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { productLinks, serviceLinks } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return () => { document.body.style.overflow = ""; };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); buttonRef.current?.focus(); }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKeyDown); document.removeEventListener("pointerdown", onPointerDown); };
  }, [open]);

  const close = () => setOpen(false);
  const group = (label: string, href: string, items: readonly { label: string; href: string }[]) => (
    <li className="py-3">
      <Link href={href} onClick={close} className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#b92b05]">{label}</Link>
      <ul className="mt-2">
        {items.map((item) => (
          <li key={item.href}><Link href={item.href} onClick={close} aria-current={isActive(item.href) ? "page" : undefined} className={`flex min-h-12 items-center justify-between text-base font-medium ${isActive(item.href) ? "text-[#b92b05]" : "text-obsidian"}`}>{item.label}{isActive(item.href) ? <span aria-hidden="true" className="size-2 bg-brand" /> : null}</Link></li>
        ))}
      </ul>
    </li>
  );

  return (
    <div ref={rootRef} className="lg:hidden">
      <button ref={buttonRef} type="button" aria-label="Main menu" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((v) => !v)} className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-md text-obsidian transition-colors hover:bg-obsidian/5">
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span className={`absolute left-0 top-[3px] h-[1.5px] w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none ${open ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`absolute left-0 top-[9px] h-[1.5px] w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </span>
      </button>
      <div id="mobile-nav" className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-rule bg-paper transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
        <nav aria-label="Mobile" className="mx-auto max-w-[1280px] px-5 pb-6 pt-1 sm:px-6">
          <ul className="divide-y divide-rule">
            {group("Products", "/products", productLinks)}
            {group("Services", "/services", serviceLinks)}
            {[{ label: "Blog", href: "/blog" }, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }].map((link) => (
              <li key={link.href}><Link href={link.href} onClick={close} aria-current={isActive(link.href) ? "page" : undefined} className={`flex min-h-13 items-center justify-between text-base font-medium ${isActive(link.href) ? "text-[#b92b05]" : "text-obsidian"}`}>{link.label}{isActive(link.href) ? <span aria-hidden="true" className="size-2 bg-brand" /> : null}</Link></li>
            ))}
          </ul>
          <ButtonLink href="/book-demo" onClick={close} className="mt-4 w-full">Book a Demo</ButtonLink>
        </nav>
      </div>
    </div>
  );
}
