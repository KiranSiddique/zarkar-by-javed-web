import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { journalPosts, getPost } from "@/data/journal";
import { site } from "@/data/site";
import WhatsAppButton from "@/components/WhatsAppButton";
import Reveal from "@/components/Reveal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return journalPosts.filter((p) => p.status === "draft" && p.body).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || post.status !== "draft") return {};
  const title = post.seoTitle ?? post.title;
  const description = post.metaDescription ?? post.excerpt;
  return {
    title,
    description,
    keywords: [post.primaryKeyword, ...(post.secondaryKeywords ?? [])].filter(Boolean) as string[],
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: { title, description, type: "article", images: post.image ? [post.image] : undefined },
  };
}

// Renders "[text](/path)" as internal links; everything else as plain text.
function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\((?:https?:\/\/|\/)[^)]*\))/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)]*)\)$/);
    if (m && m[2].startsWith("http")) {
      return (
        <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-4 hover:opacity-70">
          {m[1]}
        </a>
      );
    }
    if (m) {
      return (
        <Link key={i} href={m[2]} className="underline underline-offset-4 hover:opacity-70">
          {m[1]}
        </Link>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default async function JournalPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || post.status !== "draft" || !post.body) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.seoTitle ?? post.title,
    description: post.metaDescription ?? post.excerpt,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/journal/${post.slug}`,
    image: post.image ? `${site.url}${post.image}` : undefined,
    articleSection: "Fashion",
    keywords: [post.primaryKeyword, ...(post.secondaryKeywords ?? [])].join(", "),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Journal", item: `${site.url}/journal` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${site.url}/journal/${post.slug}` },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-6 pb-28 pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <nav aria-label="Breadcrumb" className="mb-8 text-xs tracking-[0.15em] uppercase opacity-60">
        <Link href="/journal">Journal</Link>
      </nav>
      <h1 className="mt-8 font-serif text-4xl leading-tight md:text-5xl">{post.title}</h1>
      <p className="mt-6 text-lg leading-relaxed opacity-80">{post.excerpt}</p>
      {post.image && (
        <div className="relative my-12 aspect-[4/3] overflow-hidden bg-beige">
          <Image src={post.image} alt={post.imageAlt ?? ""} fill sizes="(max-width: 768px) 100vw, 768px" priority className="object-cover" />
        </div>
      )}
      <div className="space-y-6 text-[17px] leading-[1.85]">
        {post.body.map((para, i) => {
          if (para.startsWith("### ")) return <h3 key={i} className="pt-4 font-serif text-2xl">{para.slice(4)}</h3>;
          if (para.startsWith("## ")) return <h2 key={i} className="pt-6 font-serif text-3xl">{para.slice(3)}</h2>;
          return <p key={i}>{renderInline(para)}</p>;
        })}
      </div>
      <Reveal className="mt-20 border-t border-beige pt-12">
        <h2 className="font-serif text-3xl">Start your own custom outfit</h2>
        <p className="mt-4 opacity-80">Share your occasion and preferences, and we will guide you from there.</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/custom-couture" className="rounded-full bg-ink px-7 py-4 text-center text-[12px] tracking-[0.15em] text-ivory uppercase">Customize Your Outfit</Link>
          <WhatsAppButton location="journal_cta" label="Ask on WhatsApp" variant="outline" />
        </div>
      </Reveal>
    </article>
  );
}
