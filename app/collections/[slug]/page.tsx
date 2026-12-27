import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { collections, getCollection } from "@/data/collections";
import FashionGallery from "@/components/FashionGallery";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";
import CollectionView from "@/components/CollectionView";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return {
    title: `${c.title} | Zarkar by Javed`,
    description: `${c.shortDescription} ${c.description}`.slice(0, 158),
    alternates: { canonical: `/collections/${c.slug}` },
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) notFound();

  return (
    <>
      <CollectionView slug={c.slug} title={c.title} />
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-24 text-center">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs tracking-[0.15em] uppercase opacity-60">
            <Link href="/collections">Collections</Link> / {c.title}
          </nav>
          <h1 className="font-serif text-5xl md:text-7xl">{c.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed opacity-80">{c.description}</p>
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <FashionGallery images={c.images} priority />
        <p className="mt-8 text-xs opacity-60">
          Imagery shows design inspiration. Sizes, fabrics, pricing and availability are confirmed with the brand.
        </p>
      </section>
      <section className="bg-ink py-24 text-center text-ivory">
        <Reveal className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-4xl">Love this direction? Make it yours.</h2>
          <p className="mt-4 text-ivory/80">Share your preferred fabric, colour and embroidery and we will shape it with you.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href={`/custom-couture`} className="rounded-full bg-ivory px-7 py-4 text-[12px] tracking-[0.15em] text-ink uppercase">
              Customize This Design
            </Link>
            <WhatsAppButton location={`collection_${c.slug}`} label="Ask on WhatsApp" variant="outline" message={`Assalam-o-Alaikum Zarkar by Javed. I am interested in the ${c.title} collection. Please guide me.`} />
          </div>
        </Reveal>
      </section>
    </>
  );
}
