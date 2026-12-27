"use client";
import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";

export default function WhatsAppButton({
  label = "Order on WhatsApp",
  location,
  message,
  variant = "solid",
}: {
  label?: string;
  location: string;
  message?: string;
  variant?: "solid" | "outline";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[12px] tracking-[0.15em] uppercase transition";
  const style =
    variant === "solid"
      ? "bg-ink text-ivory hover:bg-ink/85"
      : "border border-ink text-ink hover:bg-ink hover:text-ivory";
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { location })}
      className={`${base} ${style}`}
    >
      <MessageCircle size={16} aria-hidden="true" />
      {label}
    </a>
  );
}
