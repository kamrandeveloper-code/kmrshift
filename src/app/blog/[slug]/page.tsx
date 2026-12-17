import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, container, CtaBand, Faq } from "@/components/sections";
import { blogPosts, getPost } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.description, path: `/blog/${post.slug}`, type: "article", image: post.image, imageAlt: post.imageAlt });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const url = `${siteUrl}/blog/${post.slug}`;
  return <>
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, dateModified: post.date, author: { "@type": "Organization", name: "KMR Shift", url: siteUrl }, publisher: { "@id": `${siteUrl}/#organization` }, mainEntityOfPage: url, image: `${siteUrl}${post.image}`, inLanguage: "en" },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }, { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` }, { "@type": "ListItem", position: 3, name: post.title, item: url }] },
    ]} />
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.category, href: `/blog/${post.slug}` }]} />
    <article>
      <header className="relative isolate overflow-hidden border-b border-rule">
        <div aria-hidden="true" className="grid-dots absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_70%_at_80%_30%,black,transparent)]" />
        <div className={`${container} max-w-5xl py-14 sm:py-20 lg:py-24`}>
          <div className="hero-stagger">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#b92b05]">{post.category}</p>
          <h1 className="mt-5 text-balance font-display text-[clamp(2.3rem,1.7rem+2.8vw,4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-obsidian">{post.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{post.description}</p>
          <p className="mt-7 text-sm text-muted">By KMR Shift · <time dateTime={post.date}>17 December 2026</time> · {post.readingTime}</p>
          </div>
          <figure data-reveal className="image-zoom relative mt-10 overflow-hidden rounded-md border border-obsidian/15 shadow-frame-raised"><Image src={post.image} width={1200} height={800} alt={post.imageAlt} sizes="(min-width: 1024px) 960px, 92vw" priority className="aspect-[3/2] h-auto w-full object-cover" /><div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-brand" /></figure>
        </div>
      </header>
      <div className={`${container} max-w-4xl py-14 sm:py-20`}>
        <p className="text-lg leading-[1.85] text-obsidian/85">{post.intro}</p>
        {post.sections.map((section) => (
          <section key={section.heading} data-reveal className="mt-12">
            <h2 className="font-display text-3xl font-medium tracking-[-0.02em] text-obsidian">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 leading-[1.85] text-muted">{paragraph}</p>)}
            {section.list ? <ul className="mt-6 grid gap-3 sm:grid-cols-2">{section.list.map((item) => <li key={item} className="flex gap-3 border border-rule bg-surface p-4 leading-relaxed text-obsidian/80"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-brand" />{item}</li>)}</ul> : null}
          </section>
        ))}
        <aside className="mt-14 border border-rule bg-surface p-6 sm:p-8" aria-label="Related KMR Shift pages">
          <h2 className="font-display text-2xl font-medium text-obsidian">Related next steps</h2>
          <ul className="mt-4 space-y-2">{post.related.map((link) => <li key={link.href}><Link href={link.href} className="font-semibold text-[#b92b05] hover:underline">{link.label} <span aria-hidden="true">→</span></Link></li>)}</ul>
        </aside>
      </div>
    </article>
    <Faq items={post.faqs} heading="Quick answers" />
    <CtaBand />
  </>;
}
