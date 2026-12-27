import Link from "next/link";
import Image from "next/image";
import { navItems, site } from "@/data/site";
import NewsletterForm from "@/components/NewsletterForm";

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 lg:px-8">
        <div>
          <Image
            src="/images/logo/zarkar-by-javed-logo.png"
            alt="Zarkar by Javed logo"
            width={96}
            height={96}
            className="h-20 w-20 rounded-full object-cover"
          />
          <p className="mt-6 max-w-xs font-serif text-xl leading-relaxed text-rose">
            Elegance, Tailored to You.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-[12px] tracking-[0.2em] uppercase text-rose">Explore</h2>
          <ul className="space-y-3 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:opacity-70">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-[12px] tracking-[0.2em] uppercase text-rose">Order</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                WhatsApp: {site.whatsappDisplay}
              </a>
            </li>
            <li><a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">Instagram @{site.instagramHandle}</a></li>
            <li><a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">TikTok @{site.instagramHandle}</a></li>
            <li><a href={site.whatsappChannelUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">WhatsApp Channel</a></li>
            <li><a href={site.googleOrderFormUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">Place Your Order (Google Form)</a></li>
            {site.email && <li className="opacity-70">{site.email}</li>}
            {site.address && <li className="opacity-70">{site.address}</li>}
            {site.location && <li className="opacity-70">{site.location}</li>}
          </ul>
        </div>

        <NewsletterForm />
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-ivory/60 md:flex-row md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} Zarkar by Javed. All rights reserved.</p>
          <p>Pricing, availability and delivery are confirmed directly with the brand.</p>
        </div>
      </div>
    </footer>
  );
}
