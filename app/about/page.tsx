import Image from "next/image";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story and philosophy behind Zarkar by Javed, a Pakistani custom couture label focused on personalised, craft-led outfits.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-24 text-center">
        <Reveal>
          <p className="text-[12px] tracking-[0.3em] uppercase opacity-60">About Us</p>
          <h1 className="mt-5 font-serif text-5xl md:text-7xl">The art of making it yours.</h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed opacity-80">
            Zarkar by Javed is a custom couture label. We design and make outfits around the person who will wear
            them, guided by their occasion, their taste and the craft of Pakistani embroidery.
          </p>
        </Reveal>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <Reveal>
          <div className="relative aspect-[16/9] overflow-hidden bg-beige">
            <Image src="/images/outfits/outfit-champagne-gown-doorway-01.jpeg" alt="Champagne gown framed by a carved doorway" fill priority sizes="100vw" className="object-cover object-top" />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <h2 className="font-serif text-4xl">Brand philosophy</h2>
          <p className="mt-6 leading-relaxed opacity-80">
            We believe an outfit should feel like it was made for you because it was. Clothing is most meaningful at
            moments that matter: a nikkah, a barat, a walima, a celebration with family. Our approach is to slow down
            those decisions, listen to what you want, and make it well.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-10">
            <div>
              <h3 className="font-serif text-2xl">Vision</h3>
              <p className="mt-3 leading-relaxed opacity-80">
                To be a trusted home for personal, craft-led couture in Pakistan and beyond.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl">Mission</h3>
              <p className="mt-3 leading-relaxed opacity-80">
                To make bespoke fashion accessible through clear communication, thoughtful design and honest
                guidance on fabric, embroidery and fit.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-beige py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal><h2 className="font-serif text-4xl">Our commitments</h2></Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {[
              ["Craftsmanship", "Embroidery and finishing are chosen with care, and we explain what each technique involves."],
              ["Personalised experience", "Every design starts from your preferences, measurements and occasion."],
              ["Honest communication", "We confirm pricing, timelines and availability with you directly. Nothing is promised that we cannot deliver."],
            ].map(([t, d]) => (
              <Reveal key={t}><div><h3 className="font-serif text-2xl">{t}</h3><p className="mt-3 text-sm leading-relaxed opacity-80">{d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>


      <section className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <h2 className="font-serif text-4xl">Meet the designer</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-[1fr_2fr]">
            <div className="relative aspect-[3/4] overflow-hidden bg-beige">
              <Image src="/images/designer/muhammad-javed.jpeg" alt="Muhammad Javed, designer of Zarkar by Javed" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top" />
            </div>
            <div className="space-y-4 leading-relaxed opacity-80">
              <p className="font-serif text-3xl text-ink">Muhammad Javed</p>
              <p className="text-sm tracking-[0.15em] uppercase">Designer, Zarkar by Javed</p>
              <p>
                Muhammad Javed has been working in fashion design for more than 25 years. Every Zarkar by Javed
                outfit is shaped by that experience, from the first conversation about an occasion to the final fitting.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
      <section className="bg-ink py-20 text-center text-ivory">
        <Reveal className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-4xl">Begin your custom couture experience.</h2>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton location="about_cta" label="Order on WhatsApp" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
