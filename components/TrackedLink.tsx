"use client";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

// Client wrapper so server components can fire conversion events on click.
export default function TrackedLink({
  href,
  className,
  children,
  location,
  target,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  location: string;
  target: string;
}) {
  return (
    <Link href={href} className={className} onClick={() => trackEvent("main_cta_click", { location, target })}>
      {children}
    </Link>
  );
}
