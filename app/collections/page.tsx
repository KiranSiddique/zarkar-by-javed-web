import type { Metadata } from "next";
import { collections } from "@/data/collections";
import CollectionCard from "@/components/CollectionCard";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Zarkar by Javed collections: bridal, formal, party, semi-formal, luxury pret, mehndi, barat, walima and nikkah wear, plus customized couture.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-14 pt-24 text-center">
        <Reveal>
          <p className="text-[12px] tracking-[0.3em] uppercase opacity-60">Collections</p>
          <h1 className="mt-5 font-serif text-5xl md:text-7xl">Explore by occasion.</h1>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed opacity-80">
            Every category is a starting point. Each design can be adapted in fabric, colour and embroidery, and
            availability is confirmed with the brand.
          </p>
        </Reveal>
      </section>
      <section className="mx-auto grid max-w-7xl gap-x-8 gap-y-16 px-6 pb-28 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {collections.map((c) => (
          <Reveal key={c.slug}><CollectionCard collection={c} /></Reveal>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <Reveal><h2 className="font-serif text-4xl">How it works</h2></Reveal>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {[
            ["1. Consultation", "Tell us the occasion, the look you like and your preferred fabric and colour."],
            ["2. Fabric and colour", "We guide you on fabric, embroidery and fit, and confirm what is possible."],
            ["3. Confirmation", "Pricing, timeline and final details are agreed with you on WhatsApp before work begins."],
          ].map(([t, d]) => (
            <Reveal key={t}><div><h3 className="font-serif text-2xl">{t}</h3><p className="mt-3 text-sm leading-relaxed opacity-80">{d}</p></div></Reveal>
          ))}
        </div>
      </section>
      <section className="bg-beige py-20 text-center">
        <Reveal className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-4xl">Don&apos;t see what you need?</h2>
          <p className="mt-4 opacity-80">Our customized couture service builds an outfit from your own idea.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/custom-couture" className="rounded-full bg-ink px-7 py-4 text-[12px] tracking-[0.15em] text-ivory uppercase">Customize Your Outfit</a>
            <WhatsAppButton location="collections_cta" label="Ask on WhatsApp" variant="outline" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
