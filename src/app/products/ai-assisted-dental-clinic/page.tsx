import { JsonLd } from "@/components/json-ld";
import { AnswerBox, Breadcrumbs, CardGrid, container, CtaBand, Faq, FeatureList, PageHero, Process, SectionHeading, VisualCard } from "@/components/sections";
import { pageMetadata } from "@/lib/seo";
import { siteImages, siteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "AI Reception Assistant for Dental Clinics",
  description: "AI Assisted Dental Clinic answers website and WhatsApp enquiries, captures booking requests, supports reminders and cancelled-slot filling, and keeps reception in control.",
  path: "/products/ai-assisted-dental-clinic",
});

const faqs = [
  { question: "What is an AI reception assistant for a dental clinic?", answer: "It is software that responds to routine patient enquiries on your website and WhatsApp, collects the details reception needs, and creates a booking request for your team to confirm. It supports reception rather than replacing clinical judgement or final appointment control." },
  { question: "Does the assistant confirm appointments automatically?", answer: "The safe default is booking request capture with human confirmation. Your team reviews the patient, treatment, preferred time and any notes before confirming, unless a future calendar integration and clinic-approved rules allow a different flow." },
  { question: "Can it help after hours and at weekends?", answer: "Yes. Patients can ask common questions and leave a structured booking request when reception is closed. The team sees the request in the dashboard and follows up during working hours." },
  { question: "How does cancelled-slot filling work?", answer: "When a slot becomes available, the system can help identify suitable patients who asked for earlier appointments and prepare follow-up messages for staff review. The clinic controls who is contacted and when." },
  { question: "Is it suitable for a new dental clinic in Ireland or the UK?", answer: "Yes. A new clinic can launch with website chat, WhatsApp enquiry capture, booking requests, reminders and a reception dashboard from day one, instead of relying only on phone calls and social media messages." },
  { question: "What happens when the assistant is unsure?", answer: "It should hand over to a human, collect contact details and avoid guessing. Clinical questions, urgent symptoms and sensitive issues need clear escalation wording agreed with the clinic." },
] as const;

export default function DentalProductPage() {
  return <>
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "AI Assisted Dental Clinic", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: `${siteUrl}/products/ai-assisted-dental-clinic`, provider: { "@id": `${siteUrl}/#organization` }, description: "AI reception assistant for dental clinics covering website chat, WhatsApp enquiries, booking requests, reminders, cancelled-slot follow-up and reception dashboard workflows.", featureList: ["Website chat", "WhatsApp enquiry capture", "Booking requests", "Reminders and recalls", "Cancelled-slot follow-up", "Reception dashboard", "Human handover"] },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }, { "@type": "ListItem", position: 2, name: "Products", item: `${siteUrl}/products` }, { "@type": "ListItem", position: 3, name: "AI Assisted Dental Clinic", item: `${siteUrl}/products/ai-assisted-dental-clinic` }] },
    ]} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "AI Assisted Dental Clinic", href: "/products/ai-assisted-dental-clinic" }]} />
    <PageHero
      eyebrow="Product · Dental clinics"
      title={<>Never leave a patient enquiry <span className="text-brand">waiting.</span></>}
      description="AI Assisted Dental Clinic helps UK and Ireland dental practices answer website and WhatsApp enquiries, capture booking requests after hours, support reminders and fill cancelled slots — with reception keeping final control."
      primaryLabel="Book a Dental Demo"
      secondaryHref="/blog/why-dental-clinics-miss-bookings-after-hours"
      secondaryLabel="Read the Guide"
      image={siteImages.dentalReception}
      imageLabel="Reception stays in control"
      imageChips={["Website chat", "WhatsApp", "After hours"]}
    >
      <AnswerBox question="What does AI Assisted Dental Clinic do?" answer="It gives patients a fast first response on your website and WhatsApp, collects structured booking details, and places every request in a reception dashboard for your team to confirm, reschedule or follow up." />
    </PageHero>

    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Patient journey" title="From first message to confirmed appointment" description="A clear, controlled flow that reduces missed enquiries without handing clinical or diary decisions to automation." />
      <Process steps={[
        { title: "Patient asks", description: "A patient starts on website chat or WhatsApp and asks about treatment, availability or booking." },
        { title: "Assistant captures", description: "The assistant collects name, contact details, treatment interest, preferred times and relevant notes." },
        { title: "Reception reviews", description: "Your team sees the request in the dashboard and confirms, offers alternatives or asks a follow-up question." },
        { title: "Follow-up continues", description: "Reminders, recalls and cancelled-slot messages help patients respond and keep the diary productive." },
      ]} />
    </div></section>

    <section className="bg-obsidian text-paper"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <div className="max-w-3xl"><p className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand">Core capabilities</p><h2 className="mt-4 font-display text-[clamp(1.9rem,1.45rem+1.8vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.02em]">Built around reception work</h2></div>
      <CardGrid dark items={[
        { title: "Website Chat", description: "Answer common questions on your clinic website and guide visitors toward a booking request instead of a dead-end contact page." },
        { title: "WhatsApp Enquiries", description: "Meet patients in the channel they already use, with structured capture instead of scattered chat threads." },
        { title: "Booking Requests", description: "Collect treatment, preferred day and time, contact details and notes in a consistent format for reception." },
        { title: "Reminders & Recalls", description: "Support appointment reminders, recall follow-up and reactivation messages with clinic-approved wording." },
        { title: "Cancelled Slots", description: "Prepare follow-up for patients waiting for earlier appointments when a cancellation opens diary time." },
        { title: "Reception Dashboard", description: "See new, pending and completed requests in one queue with status, source and next action." },
      ]} />
    </div></section>

    <section className="border-b border-rule"><div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-5"><SectionHeading eyebrow="Control and safety" title="Automation with a human in charge" description="Dental enquiries need accuracy and empathy. The assistant is designed to collect, route and escalate — not to diagnose or make promises your team has not approved." /></div>
      <div className="lg:col-span-7"><FeatureList items={[
        "Human confirmation before appointments are finalized",
        "Clear handover when the assistant is unsure",
        "Clinic-approved answers, tone and escalation wording",
        "Role-based dashboard access for reception and managers",
        "Audit-friendly request history and status changes",
        "No invented prices, treatment advice or guarantees",
        "Works for established clinics and new clinic launches",
        "Demo can be tailored to your treatments and opening hours",
      ]} /></div>
    </div></section>

    <section className="border-b border-rule bg-surface"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Who it fits" title="For clinics losing enquiries between channels" />
      <CardGrid items={[
        { title: "Busy established practices", description: "Reduce phone pressure and repetitive questions while keeping reception focused on patients in the building." },
        { title: "Clinics opening soon", description: "Launch with a professional enquiry and booking-request system before the first patient walks in." },
        { title: "Multi-location groups", description: "Route requests by location, treatment and team with consistent capture across every clinic." },
      ]} />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <AnswerBox question="How can a dental clinic reduce missed bookings?" answer="Offer a response outside phone hours, make WhatsApp and website chat capture structured details, review every request in one dashboard, and follow up quickly when patients do not reply." />
        <AnswerBox question="What should a new dental clinic set up before opening?" answer="A clear website, online enquiry capture, WhatsApp process, booking-request dashboard, reminder wording, review request process and a simple follow-up routine for unanswered enquiries." />
      </div>
    </div></section>

    <section className="border-b border-rule bg-surface"><div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:py-24`}>
      <div className="lg:col-span-7"><VisualCard image={siteImages.dentalTeam} label="Team and patient, connected" chips={["Booking requests", "Reminders", "Waitlist"]} /></div>
      <div className="lg:col-span-5"><SectionHeading eyebrow="In practice" title="Built for the whole reception journey" description="Patients get a fast first response, reception gets structured requests, and the clinical team sees fewer avoidable gaps and follow-up tasks." /></div>
    </div></section>
    <Faq items={faqs} heading="Dental AI assistant questions" />
    <CtaBand title="See the assistant with your clinic journey." description="Book a focused demo. We will walk through website chat, WhatsApp capture, the reception dashboard and the handover rules your team controls." />
  </>;
}
