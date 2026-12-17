"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contactPhone } from "@/lib/site";

export function StickyCta() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const hideMobileBar = pathname === "/contact" || pathname === "/book-demo";
  return (
    <>
      {!hideMobileBar ? (
        <div className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-2 gap-2 border border-obsidian/15 bg-surface/95 p-2 shadow-frame-raised backdrop-blur lg:hidden">
          <a href={contactPhone.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md border border-rule px-3 text-sm font-semibold text-obsidian">WhatsApp</a>
          <Link href="/book-demo" className="inline-flex min-h-12 items-center justify-center rounded-md bg-brand px-3 text-sm font-semibold text-brand-foreground">Book a Demo</Link>
        </div>
      ) : null}
      <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`fixed bottom-24 right-4 z-40 hidden size-12 items-center justify-center rounded-full border border-rule bg-obsidian text-xl text-paper shadow-frame-raised transition duration-300 hover:-translate-y-1 hover:bg-brand hover:text-brand-foreground lg:flex ${showTop ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"}`}>↑</button>
    </>
  );
}
