import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import CustomOrderForm from "@/components/CustomOrderForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Custom Couture",
  description:
    "Design a bespoke Pakistani outfit with Zarkar by Javed. Choose stitched or unstitched, fabric, colour, embroidery and measurements, then confirm on WhatsApp.",
  alternates: { canonical: "/custom-couture" },
};

const can = [
  "Completely customized outfits",
  "Stitched dresses",
  "Unstitched dress packages",
  "Personalized embroidery",
  "Custom colour combinations",
  "Custom fabric preferences",
  "Occasion-specific designs",
  "Design modifications",
  "Customized measurements and fitting preferences",
];

export default function CustomCouturePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-blush">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="text-[12px] tracking-[0.3em] uppercase opacity-60">Custom Couture</p>
            <h1 className="mt-5 font-serif text-5xl leading-tight md:text-7xl">Your Vision. Our Craftsmanship.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-80">
              From the fabric and colour to the finest embroidery details, create an outfit that is uniquely yours.
            </p>
            <a href="#order-form" className="mt-10 inline-block rounded-full bg-ink px-8 py-4 text-[12px] tracking-[0.2em] text-ivory uppercase">
              Start Your Custom Outfit
            </a>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/images/outfits/outfit-champagne-blush-dupatta-01.jpeg" alt="Champagne embroidered outfit with blush pink dupatta" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-serif text-4xl">What you can request</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {can.map((c) => (
                <li key={c} className="border-b border-beige pb-3 text-sm">{c}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-4xl">How it works</h2>
            <ol className="mt-8 space-y-6 text-sm leading-relaxed opacity-90">
              <li><strong>1. Fill in the form.</strong> Describe the outfit, fabric, colour and embroidery you want.</li>
              <li><strong>2. We receive your preferences.</strong> Your details are checked before you continue.</li>
              <li><strong>3. Confirm on WhatsApp or Instagram.</strong> Continue the conversation with the brand.</li>
              <li><strong>4. Finalise with the brand.</strong> Design, availability, pricing, delivery timeline and confirmation are agreed directly.</li>
            </ol>
          </Reveal>
        </div>
      </section>

      <section id="order-form" className="scroll-mt-28 bg-beige py-24">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl">Custom Outfit Order Form</h2>
            <a href={site.googleOrderFormUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-[12px] tracking-[0.2em] uppercase underline underline-offset-8">
              Prefer a Google Form? Place your order here
            </a>
            <p className="mt-4 leading-relaxed opacity-80">
              Fields marked * are required. Submitting prepares your inquiry. It does not confirm an order, price or delivery date.
            </p>
          </Reveal>
          <div className="mt-14 rounded-2xl bg-ivory p-6 md:p-12">
            <CustomOrderForm />
          </div>
        </div>
      </section>
    </>
  );
}
