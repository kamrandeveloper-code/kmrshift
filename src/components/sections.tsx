import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ButtonLink } from "@/components/button-link";
import { contactEmail, contactPhone } from "@/lib/site";

export const container = "mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8";

export type VisualImage = { src: string; width: number; height: number; alt: string };

export function VisualCard({ image, label, chips = [], priority = false, className = "" }: { image: VisualImage; label: string; chips?: readonly string[]; priority?: boolean; className?: string }) {
  return (
    <figure {...(priority ? {} : { "data-reveal": true })} className={`image-zoom group relative overflow-hidden rounded-md border border-obsidian/15 bg-obsidian opacity-100 shadow-frame-raised ${priority ? "hero-visual" : ""} ${className}`}>
      <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(min-width: 1024px) 560px, 92vw" priority={priority} fetchPriority={priority ? "high" : undefined} className="block aspect-[7/5] h-auto min-h-[260px] w-full object-cover opacity-100 sm:min-h-[340px]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-obsidian/5 to-transparent" />
      <div aria-hidden="true" className="animate-glow absolute -right-16 -top-16 size-48 rounded-full bg-brand/35 blur-3xl" />
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 text-paper sm:p-6">
        <span className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]"><span aria-hidden="true" className="pulse-dot size-2 rounded-full bg-brand" />{label}</span>
        {chips.length ? <span className="flex flex-wrap gap-2">{chips.map((chip) => <span key={chip} className="rounded-full border border-paper/25 bg-obsidian/45 px-3 py-1 text-xs font-semibold backdrop-blur">{chip}</span>)}</span> : null}
      </figcaption>
    </figure>
  );
}

export function CapabilityMarquee({ items }: { items: readonly string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-b border-rule bg-obsidian py-4 text-paper" aria-label="KMR Shift capabilities">
      <div className="marquee-track flex w-max items-center gap-8 pr-8">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.08em]">
            {item}<span aria-hidden="true" className="size-2 rotate-45 bg-brand" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${dark ? "text-paper/70" : "text-obsidian/70"}`}>
      <span aria-hidden="true" className="size-1.5 bg-brand" />
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  primaryHref = "/book-demo",
  primaryLabel = "Book a Demo",
  secondaryHref = "/contact",
  secondaryLabel = "Talk to KMR Shift",
  image,
  imageLabel = "KMR Shift in action",
  imageChips = [],
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  image?: VisualImage;
  imageLabel?: string;
  imageChips?: readonly string[];
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-x-clip border-b border-rule">
      <div aria-hidden="true" className="grid-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_80%_35%,black,transparent)]" />
      <div aria-hidden="true" className="animate-glow absolute -right-32 top-0 -z-10 size-96 rounded-full bg-brand/20 blur-3xl" />
      <div className={`${container} grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:items-center lg:py-24`}>
        <div className="hero-stagger lg:col-span-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-[16ch] text-balance font-display text-[clamp(2.4rem,1.7rem+3vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-obsidian">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            <ButtonLink href={secondaryHref} variant="secondary">{secondaryLabel}</ButtonLink>
          </div>
          {image && children ? <div className="mt-8 max-w-2xl">{children}</div> : null}
        </div>
        {image ? <div className="relative lg:col-span-5"><div aria-hidden="true" className="absolute -inset-3 -z-10 rotate-2 rounded-md border border-brand/35" /><VisualCard image={image} label={imageLabel} chips={imageChips} priority /></div> : children ? <div className="lg:col-span-5">{children}</div> : null}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div data-reveal className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-balance font-display text-[clamp(1.9rem,1.45rem+1.8vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.02em] text-obsidian">{title}</h2>
      {description ? <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}

export type CardItem = { title: string; description: string; href?: string; meta?: string; image?: VisualImage };

export function CardGrid({ items, dark = false }: { items: readonly CardItem[]; dark?: boolean }) {
  return (
    <div className={`mt-10 grid gap-px border ${dark ? "border-rule-inverse bg-rule-inverse" : "border-rule bg-rule"} sm:grid-cols-2 lg:grid-cols-3`}>
      {items.map((item, index) => {
        const content = (
          <>
            {item.image ? (
              <span className="image-zoom -mx-6 -mt-6 mb-6 block overflow-hidden sm:-mx-8 sm:-mt-8">
                <Image src={item.image.src} width={item.image.width} height={item.image.height} alt={item.image.alt} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 92vw" className="aspect-[7/4] h-auto w-full object-cover" />
              </span>
            ) : null}
            <p className={`font-mono text-xs uppercase tracking-[0.1em] ${dark ? "text-brand" : "text-[#b92b05]"}`}>{item.meta ?? String(index + 1).padStart(2, "0")}</p>
            <h3 className={`mt-5 font-display text-xl font-medium tracking-[-0.01em] ${dark ? "text-paper" : "text-obsidian"}`}>{item.title}</h3>
            <p className={`mt-3 leading-relaxed ${dark ? "text-paper/65" : "text-muted"}`}>{item.description}</p>
            {item.href ? <p className={`mt-auto pt-6 text-sm font-semibold ${dark ? "text-brand" : "text-[#b92b05]"}`}>Learn more <span aria-hidden="true" className="card-arrow inline-block">→</span></p> : null}
          </>
        );
        const classes = `card-lift flex h-full flex-col p-6 focus-visible:z-10 sm:p-8 ${dark ? "bg-obsidian hover:bg-paper/[0.05]" : "bg-surface hover:bg-paper"}`;
        return item.href ? (
          <Link key={item.title} href={item.href} data-reveal style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties} className={classes}>{content}</Link>
        ) : (
          <article key={item.title} data-reveal style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties} className={classes}>{content}</article>
        );
      })}
    </div>
  );
}

export function AnswerBox({ question, answer }: { question: string; answer: string }) {
  return (
    <aside data-reveal className="card-lift border border-rule bg-surface p-6 sm:p-8" aria-label={question}>
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#b92b05]">Direct answer</p>
      <h2 className="mt-3 font-display text-xl font-medium text-obsidian">{question}</h2>
      <p className="mt-3 leading-relaxed text-muted">{answer}</p>
    </aside>
  );
}

export function FeatureList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} data-reveal className="card-lift flex gap-3 border border-rule bg-surface p-4 leading-relaxed text-obsidian/80">
          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Process({ steps }: { steps: readonly { title: string; description: string }[] }) {
  return (
    <div className="relative mt-10">
      <div aria-hidden="true" className="process-line absolute left-0 right-0 top-0 z-10 h-1 origin-left bg-brand" />
    <ol className="grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} data-reveal style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties} className="card-lift bg-paper p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#b92b05]">Step_{String(index + 1).padStart(2, "0")}</p>
          <h3 className="mt-5 font-display text-xl font-medium text-obsidian">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
    </div>
  );
}

export function Faq({ items, heading = "Frequently asked questions" }: { items: readonly { question: string; answer: string }[]; heading?: string }) {
  return (
    <section aria-labelledby="faq-heading" className="border-b border-rule">
      <div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title={heading} description="Clear answers before you book a call or request a demo." />
        </div>
        <div className="divide-y divide-rule border-y border-rule lg:col-span-8">
          {items.map((item) => (
            <details key={item.question} data-reveal className="group bg-transparent transition-colors hover:bg-surface/70">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-medium text-obsidian marker:hidden [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="faq-panel"><div><p className="max-w-3xl pb-6 leading-relaxed text-muted">{item.answer}</p></div></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "See what KMR Shift can build for your team.", description = "Tell us the problem, the current process and what a good outcome looks like. We will suggest a sensible starting point." }: { title?: string; description?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian text-paper">
      <div aria-hidden="true" className="grid-dots-inverse absolute inset-0 -z-10 [mask-image:linear-gradient(to_right,black,transparent_75%)]" />
      <div aria-hidden="true" className="animate-glow absolute -right-24 -top-24 size-80 rounded-full bg-brand/30 blur-3xl" />
      <div data-reveal className={`${container} grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center`}>
        <div className="lg:col-span-8">
          <Eyebrow dark>Start the shift</Eyebrow>
          <h2 className="mt-4 max-w-[22ch] text-balance font-display text-[clamp(2rem,1.5rem+2vw,3.2rem)] font-medium leading-[1.1] tracking-[-0.02em]">{title}</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-paper/65 sm:text-lg">{description}</p>
          <p className="mt-5 text-sm text-paper/55">
            Prefer email? <a className="font-semibold text-paper underline decoration-brand underline-offset-4" href={`mailto:${contactEmail}`}>{contactEmail}</a>
            {" · "}WhatsApp <a className="font-semibold text-paper underline decoration-brand underline-offset-4" href={contactPhone.whatsapp} target="_blank" rel="noopener noreferrer">{contactPhone.display}</a>
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <ButtonLink href="/book-demo">Book a Demo</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">Contact KMR Shift</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: readonly { label: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className={`${container} pt-6`}>
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true" className="text-brand">/</span> : null}
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-obsidian">{item.label}</span>
            ) : (
              <Link href={item.href} className="inline-flex min-h-8 items-center hover:text-[#b92b05]">{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
