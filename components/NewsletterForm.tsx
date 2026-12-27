"use client";
import { useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    if (!EMAIL.test(email.trim())) { setError("Please enter a valid email address."); return; }
    if (!consent) { setError("Please tick the box to subscribe."); return; }
    setError("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, consent, website }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("idle");
        setError("");
        setEmail("");
        setName("");
        setConsent(false);
        setError("Thank you. You are subscribed.");
        return;
      }
      setError(data.error ?? data.errors?.email ?? data.errors?.consent ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setError("We could not reach the server. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div>
      <h2 className="mb-4 text-[12px] tracking-[0.2em] uppercase text-rose">Newsletter</h2>
      <p className="mb-4 text-sm opacity-80">New collections and journal stories from Zarkar by Javed.</p>
      <form onSubmit={onSubmit} noValidate className="space-y-3" aria-label="Newsletter subscription">
        <label htmlFor="nl-name" className="sr-only">Name (optional)</label>
        <input id="nl-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name (optional)"
          autoComplete="name" className="w-full rounded-full border border-white/20 bg-transparent px-4 py-3 text-sm placeholder:text-ivory/50 focus:border-ivory focus:outline-none" />
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address *"
          autoComplete="email" className="w-full rounded-full border border-white/20 bg-transparent px-4 py-3 text-sm placeholder:text-ivory/50 focus:border-ivory focus:outline-none" />
        {/* Honeypot: hidden from people, visible to bots */}
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0" name="website" />
        <label className="flex items-start gap-3 text-xs leading-relaxed opacity-80">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
          <span>I agree to receive updates from Zarkar by Javed by email. I can unsubscribe at any time.</span>
        </label>
        <button type="submit" disabled={status === "submitting"}
          className="w-full rounded-full bg-ivory px-5 py-3 text-[12px] tracking-[0.15em] text-ink uppercase disabled:opacity-60">
          {status === "submitting" ? "Subscribing…" : "Subscribe"}
        </button>
        {error && <p role="status" className="text-xs opacity-90">{error}</p>}
        {status === "error" && (
          <a href={whatsappLink("Assalam-o-Alaikum Zarkar by Javed. I would like to receive your updates.")} target="_blank" rel="noopener noreferrer"
            className="inline-block text-xs underline underline-offset-4">Message us on WhatsApp instead</a>
        )}
      </form>
    </div>
  );
}
