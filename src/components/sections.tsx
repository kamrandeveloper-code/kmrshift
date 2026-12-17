import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/button-link";
import { contactEmail, contactPhone } from "@/lib/site";

export const container = "mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8";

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
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-x-clip border-b border-rule">
      <div aria-hidden="true" className="grid-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_80%_35%,black,transparent)]" />
      <div className={`${container} grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:items-center lg:py-24`}>
        <div className="lg:col-span-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-[16ch] text-balance font-display text-[clamp(2.4rem,1.7rem+3vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-obsidian">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            <ButtonLink href={secondaryHref} variant="secondary">{secondaryLabel}</ButtonLink>
          </div>
        </div>
        {children ? <div className="lg:col-span-5">{children}</div> : null}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-balance font-display text-[clamp(1.9rem,1.45rem+1.8vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.02em] text-obsidian">{title}</h2>
      {description ? <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}

export type CardItem = { title: string; description: string; href?: string; meta?: string };

export function CardGrid({ items, dark = false }: { items: readonly CardItem[]; dark?: boolean }) {
  return (
    <div className={`mt-10 grid gap-px border ${dark ? "border-rule-inverse bg-rule-inverse" : "border-rule bg-rule"} sm:grid-cols-2 lg:grid-cols-3`}>
      {items.map((item, index) => {
        const content = (
          <>
            <p className={`font-mono text-xs uppercase tracking-[0.1em] ${dark ? "text-brand" : "text-[#b92b05]"}`}>{item.meta ?? String(index + 1).padStart(2, "0")}</p>
            <h3 className={`mt-5 font-display text-xl font-medium tracking-[-0.01em] ${dark ? "text-paper" : "text-obsidian"}`}>{item.title}</h3>
            <p className={`mt-3 leading-relaxed ${dark ? "text-paper/65" : "text-muted"}`}>{item.description}</p>
            {item.href ? <p className={`mt-6 text-sm font-semibold ${dark ? "text-brand" : "text-[#b92b05]"}`}>Learn more <span aria-hidden="true">→</span></p> : null}
          </>
        );
        const classes = `block p-6 transition-colors duration-200 sm:p-8 ${dark ? "bg-obsidian hover:bg-paper/[0.05]" : "bg-surface hover:bg-paper"}`;
        return item.href ? (
          <Link key={item.title} href={item.href} className={classes}>{content}</Link>
        ) : (
          <article key={item.title} className={classes}>{content}</article>
        );
      })}
    </div>
  );
}

export function AnswerBox({ question, answer }: { question: string; answer: string }) {
  return (
    <aside className="border border-rule bg-surface p-6 sm:p-8" aria-label={question}>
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
        <li key={item} className="flex gap-3 border border-rule bg-surface p-4 leading-relaxed text-obsidian/80">
          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-brand" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Process({ steps }: { steps: readonly { title: string; description: string }[] }) {
  return (
    <ol className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="bg-paper p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#b92b05]">Step_{String(index + 1).padStart(2, "0")}</p>
          <h3 className="mt-5 font-display text-xl font-medium text-obsidian">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{step.description}</p>
        </li>
      ))}
    </ol>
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
            <details key={item.question} className="group bg-transparent">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-medium text-obsidian marker:hidden [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-3xl pb-6 leading-relaxed text-muted">{item.answer}</p>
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
      <div className={`${container} grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center`}>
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
              <Link href={item.href} className="hover:text-[#b92b05]">{item.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
