import { ButtonLink } from "@/components/button-link";
import { container, Eyebrow } from "@/components/sections";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden border-b border-rule">
      <div aria-hidden="true" className="grid-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]" />
      <div className={`${container} py-20 text-center sm:py-28`}>
        <div className="flex justify-center"><Eyebrow>Error 404</Eyebrow></div>
        <h1 className="mx-auto mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,1.7rem+3vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-obsidian">This page has shifted.</h1>
        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-muted sm:text-lg">The page may have moved during the KMR Shift redesign. Explore products and services, or book a demo.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Go Home</ButtonLink>
          <ButtonLink href="/book-demo" variant="secondary">Book a Demo</ButtonLink>
        </div>
      </div>
    </section>
  );
}
