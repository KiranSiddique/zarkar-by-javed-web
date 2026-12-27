import Image from "next/image";
import type { OutfitImage } from "@/data/collections";

// Responsive editorial gallery. Images are lazy-loaded by default (next/image).
export default function FashionGallery({
  images,
  priority = false,
}: {
  images: OutfitImage[];
  priority?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
      {images.map((img, i) => (
        <figure key={img.src} className="group overflow-hidden bg-beige">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              priority={priority && i < 2}
              className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <figcaption className="px-1 py-3 text-xs tracking-wide opacity-60">{img.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
