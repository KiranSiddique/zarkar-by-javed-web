import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Zarkar by Javed to discuss a custom outfit, order on WhatsApp or send a general enquiry.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-16 px-6 py-24 lg:grid-cols-2 lg:px-8">
      <Reveal>
        <p className="text-[12px] tracking-[0.3em] uppercase opacity-60">Contact</p>
        <h1 className="mt-5 font-serif text-5xl md:text-6xl">Let&apos;s talk about your outfit.</h1>
        <p className="mt-6 leading-relaxed opacity-80">
          For custom orders, WhatsApp is the fastest way to reach us. Design, pricing, availability and delivery
          timeline are confirmed directly with the brand.
        </p>
        <div className="mt-10">
          <WhatsAppButton location="contact_page" label={`WhatsApp ${site.whatsappDisplay}`} />
        </div>
        <dl className="mt-14 space-y-6 text-sm">
          <div><dt className="font-medium">WhatsApp</dt><dd className="opacity-80">{site.whatsappDisplay}</dd></div>
          <div>
            <dt className="font-medium">Instagram</dt>
            <dd className="opacity-80"><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="underline">@{site.instagramHandle}</a></dd>
          </div>
          <div>
            <dt className="font-medium">TikTok</dt>
            <dd className="opacity-80"><a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" className="underline">@{site.instagramHandle}</a></dd>
          </div>
          <div>
            <dt className="font-medium">WhatsApp Channel</dt>
            <dd className="opacity-80"><a href={site.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" className="underline">Follow the Zarkar by Javed Channel on WhatsApp</a></dd>
          </div>
          <div>
            <dt className="font-medium">Order Form</dt>
            <dd className="opacity-80"><a href={site.googleOrderFormUrl} target="_blank" rel="noopener noreferrer" className="underline">Place Your Order</a></dd>
          </div>
          {site.email && <div><dt className="font-medium">Email</dt><dd className="opacity-80">{site.email}</dd></div>}
          {site.address && <div><dt className="font-medium">Address</dt><dd className="opacity-80">{site.address}</dd></div>}
          {site.location && <div><dt className="font-medium">Location</dt><dd className="opacity-80">{site.location}</dd></div>}
        </dl>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="rounded-2xl bg-white p-8 md:p-10">
          <h2 className="mb-6 font-serif text-3xl">Send an enquiry</h2>
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}
