import { ButtonLink } from "@/components/button-link";
import { container, Eyebrow, VisualCard } from "@/components/sections";
import { siteImages } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden border-b border-rule">
      <div aria-hidden="true" className="grid-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]" />
      <div className={`${container} grid items-center gap-10 py-16 text-center sm:py-20 lg:grid-cols-2 lg:text-left`}> <div>
        <div className="flex justify-center lg:justify-start"><Eyebrow>Error 404</Eyebrow></div>
        <h1 className="mx-auto mt-5 lg:mx-0 max-w-[16ch] font-display text-[clamp(2.4rem,1.7rem+3vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-obsidian">This page has shifted.</h1>
        <p className="mx-auto mt-6 lg:mx-0 max-w-xl leading-relaxed text-muted sm:text-lg">The page may have moved during the KMR Shift redesign. Explore products and services, or book a demo.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
          <ButtonLink href="/">Go Home</ButtonLink>
          <ButtonLink href="/book-demo" variant="secondary">Book a Demo</ButtonLink>
        </div>
        <nav aria-label="Popular pages" className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
          {[["Products", "/products"], ["Services", "/services"], ["Blog", "/blog"], ["Contact", "/contact"]].map(([label, href]) => <a key={href} href={href} className="inline-flex min-h-11 items-center border border-rule bg-surface px-4 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-brand">{label}</a>)}
        </nav>
        </div>
        <VisualCard image={siteImages.automation} label="Let us route you back" chips={["Products", "Services", "Demo"]} />
      </div>
    </section>
  );
}
