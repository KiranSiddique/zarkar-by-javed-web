"use client";
import { useState } from "react";
import { MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { validateContact } from "@/lib/validation";
import { whatsappLink } from "@/lib/whatsapp";

export default function ContactForm() {
  const [v, setV] = useState({ fullName: "", email: "", whatsapp: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [waUrl, setWaUrl] = useState("");
  const [serverError, setServerError] = useState("");
  const [saved, setSaved] = useState(false);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting" || status === "success") return;
    const local = validateContact({ kind: "contact", ...v });
    if (!local.ok) { setErrors(local.errors); return; }
    setErrors({});
    setStatus("submitting");
    trackEvent("contact_form_submit");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "contact", ...v }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error ?? "Please check the highlighted fields.");
        setStatus("error");
        return;
      }
      setWaUrl(data.whatsappUrl);
      setSaved(Boolean(data.saved));
      setStatus("success");
    } catch {
      setServerError("We could not reach the server. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-beige bg-white p-8">
        <CheckCircle2 size={36} aria-hidden="true" />
        <h3 className="mt-4 font-serif text-2xl">{saved ? "Your message has been received." : "Your message has been prepared."}</h3>
        <p className="mt-3 text-sm opacity-80">
          {saved ? "For a quicker conversation, you can also send it through WhatsApp." : "To make sure it reaches the team, please send it through WhatsApp."}
        </p>
        <a href={waUrl} target="_blank" rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[12px] tracking-[0.15em] text-ivory uppercase">
          <MessageCircle size={16} aria-hidden="true" /> Send on WhatsApp
        </a>
      </div>
    );
  }

  const cls = "w-full rounded-lg border border-beige bg-white px-4 py-3 focus:border-ink focus:outline-none";
  const err = (k: string) => errors[k] && <p role="alert" className="mt-1 text-xs text-red-700">{errors[k]}</p>;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Contact form">
      {status === "error" && (
        <div role="alert" className="flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm">
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5" /> {serverError}
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-2 block text-sm font-medium">Full Name *</label>
          <input id="c-name" className={cls} value={v.fullName} onChange={set("fullName")} autoComplete="name" />
          {err("fullName")}
        </div>
        <div>
          <label htmlFor="c-email" className="mb-2 block text-sm font-medium">Email *</label>
          <input id="c-email" type="email" className={cls} value={v.email} onChange={set("email")} autoComplete="email" />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor="c-wa" className="mb-2 block text-sm font-medium">WhatsApp Number (optional)</label>
        <input id="c-wa" type="tel" className={cls} value={v.whatsapp} onChange={set("whatsapp")} autoComplete="tel" />
        {err("whatsapp")}
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-2 block text-sm font-medium">Message *</label>
        <textarea id="c-msg" rows={5} className={cls} value={v.message} onChange={set("message")} />
        {err("message")}
      </div>
      <button type="submit" disabled={status === "submitting"}
        className="rounded-full bg-ink px-8 py-4 text-[12px] tracking-[0.2em] text-ivory uppercase disabled:opacity-60">
        {status === "submitting" ? "Preparing…" : "Send Message"}
      </button>
      <p className="text-xs opacity-60">
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="underline">Or message us on WhatsApp</a>
      </p>
    </form>
  );
}
