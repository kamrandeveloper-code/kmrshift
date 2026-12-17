"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { contactEmail, emailjsConfig } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error" | "mailto";
const inputClass = "block w-full rounded-xs border border-rule bg-surface px-3.5 py-3 text-[15px] text-obsidian placeholder:text-muted/70 transition-colors duration-200 hover:border-obsidian/25 focus:border-brand focus:outline-none focus-visible:outline-none";
const interests = [
  "AI Assisted Dental Clinic demo",
  "Pharmacy software demo",
  "Legacy modernization",
  "Custom software or management system",
  "Web application or API",
  "Automation or integration",
  "Other",
] as const;

export function ContactForm({ defaultInterest = "Other", submitLabel = "Send Message" }: { defaultInterest?: string; submitLabel?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;
  const configured = Boolean(emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    const values = {
      name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""), interest: String(data.get("interest") ?? ""),
      system: String(data.get("system") ?? ""), message: String(data.get("message") ?? ""),
    };

    if (!configured) {
      const subject = encodeURIComponent(`KMR Shift enquiry: ${values.interest}`);
      const body = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company}\nInterest: ${values.interest}\nCurrent system: ${values.system}\n\n${values.message}`);
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(emailjsConfig.serviceId, emailjsConfig.templateId, {
        from_name: values.name, reply_to: values.email, company: values.company,
        interest: values.interest, legacy_system: values.system, message: values.message,
      }, { publicKey: emailjsConfig.publicKey });
      form.reset(); setStatus("sent");
    } catch { setStatus("error"); }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-rule bg-surface p-8 sm:p-10">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted"><span aria-hidden="true" className="size-1.5 bg-brand" />Message received</p>
        <p className="mt-5 font-display text-2xl font-medium text-obsidian">Thanks — your message is in.</p>
        <p className="mt-3 leading-relaxed text-muted">We will review the details and reply from {contactEmail}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-label="Contact KMR Shift">
      <Field label="Name" htmlFor={id("name")}><input id={id("name")} name="name" type="text" autoComplete="name" required className={inputClass} /></Field>
      <Field label="Work email" htmlFor={id("email")}><input id={id("email")} name="email" type="email" autoComplete="email" required className={inputClass} /></Field>
      <Field label="Company or clinic" htmlFor={id("company")}><input id={id("company")} name="company" type="text" autoComplete="organization" className={inputClass} /></Field>
      <Field label="I am interested in" htmlFor={id("interest")}>
        <select id={id("interest")} name="interest" defaultValue={defaultInterest} className={inputClass}>
          {interests.map((interest) => <option key={interest} value={interest}>{interest}</option>)}
        </select>
      </Field>
      <Field label="Current system or process" htmlFor={id("system")} className="sm:col-span-2">
        <input id={id("system")} name="system" type="text" placeholder="e.g. phone bookings, Access, spreadsheets, current POS" className={inputClass} />
      </Field>
      <Field label="What should we know?" htmlFor={id("message")} className="sm:col-span-2">
        <textarea id={id("message")} name="message" rows={5} required placeholder="Team size, pain points, timeline and what success looks like…" className={`${inputClass} resize-y`} />
      </Field>
      <div aria-hidden="true" className="hidden"><input name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="text-sm text-muted">
          {status === "error" ? <span className="text-[#b92b05]">Something went wrong. Email <a href={`mailto:${contactEmail}`} className="underline">{contactEmail}</a>.</span>
            : status === "mailto" ? <>Your email app should open with the message ready to send to {contactEmail}.</>
            : configured ? "We reply from info@kmrshift.com." : "Submitting opens your email app addressed to info@kmrshift.com."}
        </p>
        <button type="submit" disabled={status === "sending"} className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-brand px-5 text-[15px] font-semibold text-brand-foreground transition-colors hover:bg-brand-hover disabled:cursor-wait disabled:opacity-70">
          {status === "sending" ? "Sending…" : submitLabel}<span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
        </button>
      </div>
    </form>
  );
}

function Field({ label, htmlFor, className = "", children }: { label: string; htmlFor: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-2 block font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{label}</label>
      {children}
    </div>
  );
}
