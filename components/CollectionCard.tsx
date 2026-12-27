import Link from "next/link";
import Image from "next/image";
import type { Collection } from "@/data/collections";

export default function CollectionCard({ collection }: { collection: Collection }) {
  const cover = collection.images[0];
  return (
    <article className="group flex flex-col">
      <Link href={`/collections/${collection.slug}`} aria-label={`View ${collection.title}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-beige">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <h3 className="mt-5 font-serif text-2xl">{collection.title}</h3>
      </Link>
      <p className="mt-1 text-sm opacity-70">{collection.shortDescription}</p>

      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Suggested occasions">
        {collection.occasions.map((o) => (
          <li key={o} className="rounded-full border border-beige px-3 py-1 text-[11px] tracking-wide">{o}</li>
        ))}
      </ul>
      <p className="mt-3 text-xs opacity-60">Stitched or unstitched: discussed with you before ordering.</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href="/custom-couture" className="rounded-full bg-ink px-5 py-2.5 text-[11px] tracking-[0.15em] text-ivory uppercase hover:bg-ink/85">
          Customize this style
        </Link>
        <Link href={`/collections/${collection.slug}`} className="text-[12px] tracking-[0.15em] uppercase underline underline-offset-4">
          View category
        </Link>
      </div>
    </article>
  );
}
