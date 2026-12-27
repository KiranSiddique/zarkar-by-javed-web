"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { announcement, navItems, site } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {announcement.text && (
        <div className="bg-ink px-4 py-2 text-center text-[11px] tracking-[0.2em] text-ivory uppercase">
          {announcement.text}
        </div>
      )}
      <header className="sticky top-0 z-40 border-b border-beige bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
          <Link href="/" aria-label="Zarkar by Javed home" className="flex items-center gap-3">
            <Image
              src="/images/logo/zarkar-by-javed-logo.png"
              alt="Zarkar by Javed logo"
              width={56}
              height={56}
              priority
              className="h-12 w-12 rounded-full object-cover"
            />
            <span className="font-serif text-2xl leading-none tracking-wide">Zarkar</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="text-[13px] tracking-[0.15em] uppercase hover:opacity-60"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/custom-couture"
              onClick={() => trackEvent("main_cta_click", { location: "header" })}
              className="hidden rounded-full bg-ink px-5 py-2.5 text-[12px] tracking-[0.15em] text-ivory uppercase transition hover:bg-ink/85 md:inline-block"
            >
              Customize Your Outfit
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="rounded-md p-2 lg:hidden"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-x-0 top-[104px] bottom-0 overflow-y-auto bg-ivory px-6 pb-10 pt-6 lg:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-6">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href} className="font-serif text-3xl">
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link
                href="/custom-couture"
                className="mt-10 block rounded-full bg-ink px-6 py-4 text-center text-[12px] tracking-[0.15em] text-ivory uppercase"
              >
                Customize Your Outfit
              </Link>
              <a
                href={`https://wa.me/${site.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "mobile_menu" })}
                className="mt-4 block rounded-full border border-ink px-6 py-4 text-center text-[12px] tracking-[0.15em] uppercase"
              >
                WhatsApp Us
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
