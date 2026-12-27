"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

// Full-length outfit display: image is fitted (not cropped) so the whole dress shows.
// Auto-advance stops for visitors who prefer reduced motion.
export default function HeroSlideshow({
  images,
  interval = 3000,
}: {
  images: { src: string; alt: string }[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((v) => (v + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  const current = images[index];
  return (
    <div className="absolute inset-0 overflow-hidden bg-beige">
      <AnimatePresence initial={false}>
        <motion.div
          key={current.src}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <Image
            src={current.src}
            alt={current.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain object-center p-4"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden="true">
        {images.map((_, i) => (
          <span key={i} className={`h-1 w-4 rounded-full ${i === index ? "bg-ink" : "bg-ink/20"}`} />
        ))}
      </div>
    </div>
  );
}
