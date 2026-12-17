import { ContactForm } from "@/components/contact-form";
import { container, Eyebrow, VisualCard, type VisualImage } from "@/components/sections";
import { contactEmail, contactPhone } from "@/lib/site";

export function ContactPanel({ eyebrow, title, description, defaultInterest, submitLabel, image, imageLabel = "Start with the workflow" }: { eyebrow: string; title: string; description: string; defaultInterest?: string; submitLabel?: string; image?: VisualImage; imageLabel?: string }) {
  return (
    <section className="relative isolate border-b border-rule" aria-labelledby="contact-panel-heading">
      <div aria-hidden="true" className="grid-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_15%_40%,black,transparent)]" />
      <div className={`${container} grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:py-24`}>
        <div className="hero-stagger lg:col-span-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 id="contact-panel-heading" className="mt-5 max-w-[15ch] text-balance font-display text-[clamp(2.3rem,1.7rem+2.6vw,3.8rem)] font-bold leading-[1.05] tracking-[-0.03em] text-obsidian">{title}</h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">{description}</p>
          <dl className="mt-10 divide-y divide-rule border-y border-rule">
            {[
              ["Email", `mailto:${contactEmail}`, contactEmail, false],
              ["Phone", contactPhone.tel, contactPhone.display, false],
              ["WhatsApp", contactPhone.whatsapp, contactPhone.display, true],
            ].map(([label, href, value, external]) => (
              <div key={label as string} className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{label}</dt>
                <dd><a href={href as string} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-display text-lg font-medium text-obsidian transition-colors hover:text-brand">{value}{external ? <span className="sr-only"> (opens WhatsApp)</span> : null}</a></dd>
              </div>
            ))}
          </dl>
          {image ? <div className="mt-8"><VisualCard image={image} label={imageLabel} chips={["Demo", "Scope", "Next step"]} /></div> : null}
          <p className="mt-6 text-sm leading-relaxed text-muted">Share the current process, team size, timeline and what success looks like. That helps us recommend a sensible starting point.</p>
        </div>
        <div className="lg:col-span-7"><ContactForm defaultInterest={defaultInterest} submitLabel={submitLabel} /></div>
      </div>
    </section>
  );
}
