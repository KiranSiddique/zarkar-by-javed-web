"use client";
import { trackEvent, type ConversionEvent } from "@/lib/analytics";

// External link that fires a conversion event on click (for server components).
export default function TrackedAnchor({
  href,
  event,
  location,
  className,
  children,
}: {
  href: string;
  event: ConversionEvent;
  location: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackEvent(event, { location })}
    >
      {children}
    </a>
  );
}
