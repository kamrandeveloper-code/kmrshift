export type BlogSection = { heading: string; paragraphs: string[]; list?: string[] };
export type BlogPost = {
  slug: string; title: string; description: string; category: string;
  date: string; readingTime: string; image: string; imageAlt: string; intro: string; sections: BlogSection[];
  faqs: { question: string; answer: string }[]; related: { label: string; href: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "why-dental-clinics-miss-bookings-after-hours",
    title: "Why Dental Clinics Miss Bookings After Hours",
    description: "Patients search and message outside reception hours. Learn how website chat, WhatsApp capture, booking requests and follow-up reduce missed dental enquiries.",
    category: "Dental growth", date: "2026-12-17", readingTime: "5 min read", image: "/images/blog-dental-bookings.webp", imageAlt: "Modern dental treatment room ready for patients",
    intro: "A patient with tooth pain, a broken filling or a cosmetic question rarely waits for office hours to start looking. They search, compare clinics and send a message when the problem is on their mind. If the only route is a phone number and a contact form, the clinic may not see the enquiry until the next working day — by which time another practice may already have replied.",
    sections: [
      { heading: "The enquiry happens before the appointment decision", paragraphs: ["Most new patients do not begin by committing to treatment. They ask whether the clinic is accepting patients, what a consultation involves, whether a time is available and how quickly they can be seen. A fast, helpful first response keeps the conversation alive.", "After-hours capture does not need to promise an appointment. It needs to acknowledge the patient, collect the right details and make the next step clear."], list: ["Name and mobile number", "Treatment or concern", "Preferred days and times", "New or existing patient", "Anything reception should know before calling back"] },
      { heading: "WhatsApp and website chat reduce friction", paragraphs: ["Phone calls are difficult during work, school runs and commuting. Website chat and WhatsApp let patients start quietly and continue when convenient. The risk is scattered threads that reception must manually sort.", "A structured assistant solves that by asking consistent questions and placing every request in one dashboard queue with source, status and next action."] },
      { heading: "Human confirmation protects the diary", paragraphs: ["Automation should not guess clinical suitability or confirm a slot without clinic rules. Reception reviews the request, checks the diary and confirms or offers alternatives. That balance gives patients speed and gives the clinic control."] },
      { heading: "Follow-up is where value is recovered", paragraphs: ["Some patients will not reply to the first message. Others will cancel and create diary gaps. Reminder, recall and cancelled-slot workflows help the team follow up systematically instead of relying on memory or sticky notes."], list: ["Review new requests at the start of the day", "Set a target response time for unanswered enquiries", "Keep a waitlist for earlier appointments", "Use approved wording for reminders and recalls", "Record why enquiries do not convert"] },
      { heading: "What to set up first", paragraphs: ["Start with one clear enquiry path on the website, one WhatsApp process, a reception dashboard and agreed escalation wording. Measure response time and booking-request completion before adding more automation."] },
    ],
    faqs: [
      { question: "How can a dental clinic capture bookings after hours?", answer: "Use website chat or WhatsApp to answer common questions and collect a structured booking request, then let reception confirm the appointment during working hours." },
      { question: "Should an AI assistant confirm dental appointments automatically?", answer: "The safer default is human confirmation. The assistant captures details and routes the request; reception checks the diary and clinical fit before confirming." },
    ],
    related: [{ label: "AI Assisted Dental Clinic", href: "/products/ai-assisted-dental-clinic" }, { label: "Book a Demo", href: "/book-demo" }],
  },
  {
    slug: "new-dental-clinic-launch-checklist-ireland",
    title: "New Dental Clinic Launch Checklist for Ireland",
    description: "A practical pre-opening checklist for new dental clinics in Ireland: website, WhatsApp, booking requests, reminders, reviews, data security and reception workflow.",
    category: "Clinic launch", date: "2026-12-17", readingTime: "6 min read", image: "/images/blog-new-clinic.webp", imageAlt: "Bright new dental clinic treatment room",
    intro: "Opening a dental clinic is not only chairs, equipment and fit-out. Before the first patient arrives, the clinic needs a reliable way to be found, answer enquiries, capture booking requests and follow up. Setting that system up early is easier than rebuilding habits after launch.",
    sections: [
      { heading: "Make the clinic easy to find and understand", paragraphs: ["Your website should clearly state location, opening status, treatments, team, opening hours, parking or transport notes and how to request an appointment. A Google Business Profile and consistent contact details help local patients verify the clinic."], list: ["One primary phone number and email", "Clear opening date or coming-soon status", "Treatment pages written in patient language", "Team profiles and credentials", "Accessibility and parking information"] },
      { heading: "Build the enquiry system before opening", paragraphs: ["New clinics often receive messages through Facebook, Instagram, WhatsApp, email and phone at the same time. Decide where every enquiry lands and who owns the next action.", "Website chat and WhatsApp capture can collect structured booking requests before reception is fully staffed, while the dashboard keeps launch enquiries visible."] },
      { heading: "Define reception rules early", paragraphs: ["Agree how quickly enquiries are answered, who confirms appointments, what information is required, how urgent symptoms are escalated and which prices or policies can be quoted. Automation should use only clinic-approved wording."] },
      { heading: "Prepare reminders, recalls and reviews", paragraphs: ["Reminder templates, recall intervals, cancellation wording and review requests should be ready before the diary fills. Consistent follow-up protects attendance and helps a new clinic build local trust."] },
      { heading: "Protect patient information", paragraphs: ["Limit dashboard access by role, agree retention, use strong authentication and decide which channels are appropriate for sensitive information. Get specialist advice where Irish or EU data obligations require it."] },
      { heading: "Launch checklist", paragraphs: ["Test the full journey as a patient: find the clinic, ask a question, request an appointment, receive a reminder and contact reception. Fix friction before marketing spend increases."], list: ["Website and local listings live", "WhatsApp number monitored", "Booking-request dashboard tested", "Reminder and recall templates approved", "Cancellation and waitlist process agreed", "Staff roles and escalation rules documented"] },
    ],
    faqs: [
      { question: "What software does a new dental clinic need before opening?", answer: "At minimum, a clear website, enquiry capture, booking-request management, reminder workflow, secure staff access and a reliable follow-up process. Practice-management integration can be planned around the chosen clinical system." },
      { question: "When should a new clinic set up WhatsApp booking enquiries?", answer: "Before public launch marketing begins, so early interest is captured in a structured queue instead of scattered personal chats." },
    ],
    related: [{ label: "AI Assisted Dental Clinic", href: "/products/ai-assisted-dental-clinic" }, { label: "Data Security", href: "/data-security" }],
  },
  {
    slug: "legacy-software-modernization-guide",
    title: "Legacy Software Modernization: A Practical Guide",
    description: "How to modernize Access, FoxPro, Visual Basic and aging desktop software with audit, data migration, parallel build and controlled cutover.",
    category: "Modernization", date: "2026-12-17", readingTime: "6 min read", image: "/images/blog-legacy-modernization.webp", imageAlt: "Old desktop computer on a clean desk",
    intro: "Legacy software survives because it contains years of business rules. The goal of modernization is not to throw that knowledge away. It is to move the workflow onto secure, maintainable technology while protecting data, reports and daily operations.",
    sections: [
      { heading: "Start with an audit, not a rewrite", paragraphs: ["Map users, screens, tables, stored procedures, reports, integrations and manual workarounds. Identify which rules are critical, which are obsolete and where data quality is weak.", "The audit should produce a migration sequence and a first usable slice, not just a technology recommendation."] },
      { heading: "Protect the data first", paragraphs: ["Historical records and reports are often the reason staff trust the old system. Profile the data, map fields and codes, clean duplicates, reconcile totals and compare sample records before cutover."], list: ["Record counts and financial totals", "Duplicate and orphan records", "Code lists and status meanings", "Historical report outputs", "Backup and rollback plan"] },
      { heading: "Build in parallel", paragraphs: ["The legacy system should keep running while the new application is built and tested. Parallel operation lets staff compare outputs and learn the new workflow without betting the business on launch day."] },
      { heading: "Modernize workflow, not only screens", paragraphs: ["Copying every old screen into a browser can preserve bad processes. Use the project to add role-based access, search, approvals, audit trails, dashboards and integrations where they remove real friction."] },
      { heading: "Plan cutover and training", paragraphs: ["Choose a realistic window, freeze or synchronize changes, train by role and define who handles exceptions. A controlled cutover includes support after go-live and a prioritized backlog for improvements."] },
      { heading: "Signs modernization is overdue", paragraphs: ["The system only runs on one computer, reports require manual exports, new staff need tribal knowledge, integrations are impossible, or security updates are no longer available. Each sign increases operational risk."] },
    ],
    faqs: [
      { question: "What is the safest way to modernize legacy software?", answer: "Audit first, protect and reconcile data, build in parallel, release in slices, train users and cut over in a planned window with rollback thinking." },
      { question: "Can Access or FoxPro software be rebuilt as a web application?", answer: "Yes, in many cases. The business logic, data model and reports need to be mapped first so the web system preserves what matters." },
    ],
    related: [{ label: "Legacy Modernization", href: "/services/legacy-modernization" }, { label: "Custom Software", href: "/services/custom-software" }],
  },
];

export function getPost(slug: string) { return blogPosts.find((post) => post.slug === slug); }
