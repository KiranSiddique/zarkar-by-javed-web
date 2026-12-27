import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { collections } from "@/data/collections";
import { journalPosts } from "@/data/journal";
import { site } from "@/data/site";
import Reveal from "@/components/Reveal";
import CollectionCard from "@/components/CollectionCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import TrackedLink from "@/components/TrackedLink";
import TrackedAnchor from "@/components/TrackedAnchor";
import HeroSlideshow from "@/components/HeroSlideshow";
import { heroOutfitImages } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Premium Pakistani Custom Couture",
  description:
    "Zarkar by Javed creates bespoke Pakistani couture: custom bridal, formal and party wear, stitched and unstitched, with personalised embroidery and colour.",
  alternates: { canonical: "/" },
};

const featuredCategories = collections.slice(0, 4);
const featuredDesigns = [
  { src: "/images/outfits/outfit-champagne-gown-doorway-01.jpeg", alt: "Champagne gown framed by a carved doorway", title: "Champagne Gown" },
  { src: "/images/outfits/outfit-powder-blue-gown-florals-01.jpeg", alt: "Powder blue gown with florals and arches", title: "Powder Blue Gown" },
  { src: "/images/outfits/outfit-ivory-sharara-embellished-01.jpeg", alt: "Ivory embellished outfit with wide trousers", title: "Ivory Embellished Ensemble" },
];
const craftImages = [
  { src: "/images/craftsmanship/detail-zardozi-embroidery-mint-01.jpeg", alt: "Close-up of gold zardozi embroidery on mint silk", label: "Zardozi & Zari" },
  { src: "/images/craftsmanship/detail-silver-thread-tulle-01.jpeg", alt: "Close-up of fine silver thread embroidery on tulle", label: "Thread Work on Tulle" },
  { src: "/images/craftsmanship/detail-sequins-beads-zari-materials.jpeg", alt: "Sequins, beads and zari threads arranged as embellishment materials", label: "Sequins, Beads & Zari" },
];
const instagramTiles = [
  "/images/outfits/outfit-blush-pink-maroon-accent-01.jpeg",
  "/images/outfits/outfit-cream-embroidered-suit-01.jpeg",
  "/images/outfits/outfit-champagne-embroidered-suit-01.jpeg",
  "/images/outfits/outfit-sage-blush-dupatta-02.jpeg",
];

export default function HomePage() {
  const latest = journalPosts.filter((p) => p.status === "draft").slice(0, 1);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink lg:grid lg:h-[calc(100svh-120px)] lg:min-h-[600px] lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-16 text-ivory lg:px-14 lg:py-0">
          <Reveal>
            <p className="mb-5 text-[12px] tracking-[0.3em] uppercase text-rose">Custom Couture</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-serif text-5xl leading-[1.05] md:text-6xl">Elegance, Tailored to You.</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/90">
              Discover the art of custom couture, where every detail reflects your individuality.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <TrackedLink href="/collections" location="hero" target="collections"
              className="rounded-full bg-ivory px-8 py-4 text-center text-[12px] tracking-[0.2em] text-ink uppercase">
              Explore Collections
            </TrackedLink>
            <TrackedLink href="/custom-couture" location="hero" target="custom"
              className="rounded-full border border-ivory px-8 py-4 text-center text-[12px] tracking-[0.2em] text-ivory uppercase">
              Design Your Custom Outfit
            </TrackedLink>
          </Reveal>
        </div>
        <div className="relative h-[75svh] lg:h-full">
          <HeroSlideshow images={heroOutfitImages} />
        </div>
      </section>

      {/* BRAND INTRO */}
      <section className="mx-auto max-w-4xl px-6 py-28 text-center">
        <Reveal>
          <p className="text-[12px] tracking-[0.3em] uppercase opacity-60">Welcome to Zarkar by Javed</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            A couture house built around the person wearing the outfit.
          </h2>
          <p className="mx-auto mt-8 max-w-2xl leading-relaxed opacity-80">
            Zarkar by Javed is a Pakistani custom couture label. We begin with a conversation about your occasion,
            your silhouette and your palette, and shape each piece from there.
          </p>
        </Reveal>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-8" aria-labelledby="cats">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2 id="cats" className="font-serif text-4xl md:text-5xl">Featured Categories</h2>
          </Reveal>
          <Link href="/collections" className="text-[12px] tracking-[0.2em] uppercase underline underline-offset-8">
            All collections
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCategories.map((c) => (
            <Reveal key={c.slug}><CollectionCard collection={c} /></Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED DESIGNS */}
      <section className="bg-beige py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <h2 className="mb-14 max-w-2xl font-serif text-4xl md:text-5xl">Featured couture designs</h2>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {featuredDesigns.map((d, i) => (
              <Reveal key={d.src} delay={i * 0.1}>
                <figure>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={d.src} alt={d.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-4 font-serif text-2xl">{d.title}</figcaption>
                  <p className="text-xs opacity-60">Design inspiration. Available options are confirmed with the brand.</p>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STITCHED / UNSTITCHED */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-28 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl md:text-5xl">Stitched or unstitched, your choice.</h2>
          <p className="mt-6 leading-relaxed opacity-80">
            Choose a fully stitched outfit, an unstitched package to tailor later, or ask us to guide you. Our team
            explains the trade-offs for your occasion, budget and timeline before you commit.
          </p>
          <Link href="/custom-couture" className="mt-8 inline-block text-[12px] tracking-[0.2em] uppercase underline underline-offset-8">
            Start your custom outfit
          </Link>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src="/images/outfits/outfit-champagne-embroidered-suit-01.jpeg" alt="Champagne embroidered suit in an arched hall" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      {/* CUSTOMIZATION EXPERIENCE */}
      <section className="bg-ink py-28 text-ivory">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <h2 className="max-w-2xl font-serif text-4xl md:text-5xl">Your vision, our craftsmanship.</h2>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-4">
            {[
              ["01", "Tell us your occasion", "Share the event, the mood and the level of detail you want."],
              ["02", "Choose fabric and colour", "Select from fabric preferences and colour options, or ask for guidance."],
              ["03", "Personalise the work", "Pick embroidery, neckline, sleeves, length and dupatta details."],
              ["04", "Confirm with the brand", "Finalise design, pricing and timeline directly on WhatsApp."],
            ].map(([n, t, d]) => (
              <Reveal key={n}>
                <div>
                  <span className="font-serif text-4xl text-rose">{n}</span>
                  <h3 className="mt-4 text-lg">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CRAFTSMANSHIP */}
      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        <Reveal>
          <p className="text-[12px] tracking-[0.3em] uppercase opacity-60">Fabric & embroidery</p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl md:text-5xl">Craftsmanship in every thread.</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {craftImages.map((c, i) => (
            <Reveal key={c.src} delay={i * 0.1}>
              <figure>
                <div className="relative aspect-square overflow-hidden bg-beige">
                  <Image src={c.src} alt={c.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 hover:scale-[1.03]" />
                </div>
                <figcaption className="mt-3 text-sm tracking-wide opacity-70">{c.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-beige py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <h2 className="mb-14 font-serif text-4xl md:text-5xl">Why choose Zarkar by Javed</h2>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Personal consultation", "Every order starts with a conversation about you, not a catalogue."],
              ["Thoughtful fabric guidance", "We help you choose fabrics suited to your occasion, climate and comfort."],
              ["Detailed embroidery options", "From minimal thread work to heavier zardozi, placement is your decision."],
              ["Clear, direct communication", "Pricing, timeline and confirmation are agreed with you on WhatsApp."],
            ].map(([t, d]) => (
              <Reveal key={t}>
                <div>
                  <h3 className="font-serif text-2xl">{t}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-80">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL PREVIEW */}
      {latest.map((post) => (
        <section key={post.slug} className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-28 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden bg-beige">
              {post.image && <Image src={post.image} alt={post.imageAlt ?? ""} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-[12px] tracking-[0.3em] uppercase opacity-60">From the journal</p>
            <h2 className="mt-4 font-serif text-4xl">{post.title}</h2>
            <p className="mt-5 leading-relaxed opacity-80">{post.excerpt}</p>
            <Link href={`/journal/${post.slug}`} className="mt-8 inline-block text-[12px] tracking-[0.2em] uppercase underline underline-offset-8">
              Read the article
            </Link>
          </Reveal>
        </section>
      ))}

      {/* INSTAGRAM GALLERY */}
      <section className="mx-auto max-w-7xl px-6 pb-28 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal><h2 className="font-serif text-4xl">From our lookbook</h2></Reveal>
          {site.instagramUrl ? (
            <TrackedAnchor href={site.instagramUrl} event="instagram_click" location="home_gallery"
              className="text-[12px] tracking-[0.2em] uppercase underline underline-offset-8">
              Follow on Instagram
            </TrackedAnchor>
          ) : (
            <span className="text-xs opacity-60">Instagram profile link: to be added</span>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {instagramTiles.map((src, i) => (
            <div key={src} className="relative aspect-square overflow-hidden bg-beige">
              <Image src={src} alt={`Zarkar by Javed lookbook image ${i + 1}`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* WHATSAPP CTA */}
      <section className="bg-blush py-24 text-center">
        <Reveal className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-4xl md:text-5xl">Ready to create something uniquely yours?</h2>
          <p className="mt-5 opacity-80">Message us on WhatsApp to begin your custom order.</p>
          <div className="mt-10">
            <WhatsAppButton location="home_cta" label="Order on WhatsApp" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
