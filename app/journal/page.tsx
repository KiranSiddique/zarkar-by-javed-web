import Link from "next/link";
import type { Metadata } from "next";
import { journalPosts } from "@/data/journal";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Editorial notes from Zarkar by Javed on bridal fashion, embroidery, colour and custom couture.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-16 pt-24 text-center">
        <Reveal>
          <p className="text-[12px] tracking-[0.3em] uppercase opacity-60">Journal</p>
          <h1 className="mt-5 font-serif text-5xl md:text-7xl">Notes on couture.</h1>
        </Reveal>
      </section>
      <section className="mx-auto max-w-5xl divide-y divide-beige px-6 pb-28">
        {journalPosts.map((p) => (
          <Reveal key={p.slug}>
            <article className="py-10">
              <p className="text-[11px] tracking-[0.2em] uppercase opacity-50">
                {p.status === "draft" ? "Journal" : "Upcoming topic"}
              </p>
              <h2 className="mt-3 font-serif text-3xl">
                {p.status === "draft" ? (
                  <Link href={`/journal/${p.slug}`} className="hover:opacity-70">{p.title}</Link>
                ) : (
                  p.title
                )}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed opacity-75">{p.excerpt}</p>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
