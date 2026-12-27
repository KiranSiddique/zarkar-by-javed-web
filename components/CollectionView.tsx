"use client";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

// Fires a collection_view conversion event once per page view.
export default function CollectionView({ slug, title }: { slug: string; title: string }) {
  useEffect(() => {
    trackEvent("collection_view", { collection: slug, title });
  }, [slug, title]);
  return null;
}
