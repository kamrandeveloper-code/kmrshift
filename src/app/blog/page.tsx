import Link from "next/link";
import { Breadcrumbs, container, CtaBand, PageHero, SectionHeading } from "@/components/sections";
import { blogPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Software, Dental & Modernization Blog", description: "Practical KMR Shift guides on dental clinic bookings, new clinic launches, pharmacy operations, custom software and legacy modernization.", path: "/blog" });

export default function BlogPage() {
  return <>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }]} />
    <PageHero eyebrow="Blog" title={<>Practical guides for <span className="text-brand">better operations.</span></>} description="Clear, useful writing on dental enquiries, clinic launches, pharmacy workflows, custom software and legacy modernization." primaryLabel="Book a Demo" secondaryHref="/services" secondaryLabel="Explore Services" />
    <section className="border-b border-rule"><div className={`${container} py-16 sm:py-20 lg:py-24`}>
      <SectionHeading eyebrow="Latest articles" title="Start with the problem you recognize" />
      <div className="mt-10 grid gap-px border border-rule bg-rule lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.slug} className="flex flex-col bg-surface p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#b92b05]">{post.category}</p>
            <h2 className="mt-4 font-display text-2xl font-medium leading-tight text-obsidian"><Link href={`/blog/${post.slug}`} className="hover:text-brand">{post.title}</Link></h2>
            <p className="mt-4 flex-1 leading-relaxed text-muted">{post.description}</p>
            <p className="mt-6 text-sm text-muted"><time dateTime={post.date}>17 December 2026</time> · {post.readingTime} · KMR Shift</p>
            <Link href={`/blog/${post.slug}`} className="mt-5 text-sm font-semibold text-[#b92b05]">Read article <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
    </div></section>
    <CtaBand />
  </>;
}
