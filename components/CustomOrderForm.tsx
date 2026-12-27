"use client";
import { useState } from "react";
import { MessageCircle, Camera, CheckCircle2, AlertCircle } from "lucide-react";
import {
  OCCASIONS, OUTFIT_CATEGORIES, DRESS_TYPES, OUTFIT_STYLES, FABRICS, COLORS,
  EMBROIDERY, MEASUREMENT_OPTIONS, validateCustom,
} from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";
import { site } from "@/data/site";

const initialText = {
  fullName: "", email: "", whatsapp: "",
  occasion: "", outfitCategory: "", dressType: "", outfitStyle: "",
  fabric: "", color: "", customColor: "",
  neckline: "", sleeve: "", length: "", flare: "", dupatta: "",
  embroideryPlacement: "", designStyle: "", additionalDesign: "",
  measurements: "", fittingRequirements: "", dreamOutfit: "",
};
type TextKey = keyof typeof initialText;
type FormState = typeof initialText & { embroidery: string[] };

const initial: FormState = { ...initialText, embroidery: [] };

const MAX_FILES = 5;
const MAX_FILE_MB = 5;

const inputCls =
  "w-full rounded-lg border border-beige bg-white px-4 py-3 text-[15px] focus:border-ink focus:outline-none disabled:opacity-60";
const labelCls = "mb-2 block text-sm font-medium";

function Field({
  id, label, error, children, hint,
}: { id: string; label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs opacity-60">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-700">{error}</p>
      )}
    </div>
  );
}

function Fieldset({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-4">
      <legend className="mb-4 font-serif text-2xl">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Chips({
  name, options, selected, onToggle, multi = false,
}: {
  name: string; options: readonly string[]; selected: string[]; onToggle: (v: string) => void; multi?: boolean;
}) {
  return (
    <div role={multi ? "group" : "radiogroup"} aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = selected.includes(o);
        return (
          <button
            key={o}
            type="button"
            role={multi ? "checkbox" : "radio"}
            aria-checked={on}
            onClick={() => onToggle(o)}
            className={`rounded-full border px-4 py-2 text-sm transition ${on ? "border-ink bg-ink text-ivory" : "border-beige bg-white hover:border-ink"}`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

export default function CustomOrderForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<string[]>([]);
  const [fileError, setFileError] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string>("");
  const [waUrl, setWaUrl] = useState<string>("");
  const [prepared, setPrepared] = useState<string>("");
  const [inquiryNumber, setInquiryNumber] = useState<string>("");

  const set = (k: TextKey, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const toggleEmb = (v: string) =>
    setForm((f) => ({
      ...f,
      embroidery: f.embroidery.includes(v) ? f.embroidery.filter((x) => x !== v) : [...f.embroidery, v],
    }));

  function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    setFileError("");
    const picked = Array.from(e.target.files ?? []);
    const bad = picked.find((f) => !f.type.startsWith("image/") || f.size > MAX_FILE_MB * 1024 * 1024);
    if (bad) {
      setFileError(`Please upload images only, up to ${MAX_FILE_MB} MB each.`);
      e.target.value = "";
      return;
    }
    if (picked.length > MAX_FILES) {
      setFileError(`You can attach up to ${MAX_FILES} reference images.`);
      e.target.value = "";
      return;
    }
    setFiles(picked.map((f) => f.name));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Duplicate-submission guard: ignore clicks while submitting or after success.
    if (status === "submitting" || status === "success") return;

    const payload = { kind: "custom", ...form, customColor: form.customColor, referenceFileNames: files };
    const local = validateCustom(payload);
    if (!local.ok) {
      setErrors(local.errors);
      setServerError("Some required fields are missing. Please check the highlighted fields below.");
      setStatus("error");
      const first = Object.keys(local.errors)[0];
      document.getElementById(first)?.focus();
      document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setErrors({});
    setServerError("");
    setStatus("submitting");
    trackEvent("custom_inquiry_submit", { outfit_category: form.outfitCategory });

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error ?? "Please check the highlighted fields and try again.");
        setStatus("error");
        return;
      }
      setPrepared(data.message);
      setInquiryNumber(data.inquiryNumber ?? "");
      setWaUrl(data.whatsappUrl);
      setStatus("success");
    } catch {
      setServerError("We could not reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    const igDisabled = !site.instagramUrl;
    return (
      <div className="rounded-2xl border border-beige bg-white p-8 md:p-12" role="status" aria-live="polite">
        <CheckCircle2 className="mb-4 text-ink" size={40} aria-hidden="true" />
        <h3 className="font-serif text-3xl">{inquiryNumber ? "Your inquiry has been received." : "Your inquiry has been prepared."}</h3>
        {inquiryNumber && <p className="mt-2 text-sm font-medium">Inquiry number: {inquiryNumber}</p>}
        <p className="mt-4 max-w-xl leading-relaxed">
          Your design details are ready. Nothing is final yet. To finalise design, availability,
          pricing, delivery timeline and confirmation, please continue the conversation with the brand.
        </p>

        <details className="mt-6 rounded-lg bg-ivory p-4 text-sm">
          <summary className="cursor-pointer font-medium">Review your inquiry message</summary>
          <pre className="mt-4 whitespace-pre-wrap font-sans text-[13px] leading-relaxed">{prepared}</pre>
        </details>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "custom_form_success" })}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-[12px] tracking-[0.15em] text-ivory uppercase"
          >
            <MessageCircle size={16} aria-hidden="true" /> Confirm Inquiry on WhatsApp
          </a>
          {igDisabled ? (
            <span
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-beige px-7 py-4 text-[12px] tracking-[0.15em] uppercase opacity-60"
            >
              <Camera size={16} aria-hidden="true" /> Instagram: link to be added
            </span>
          ) : (
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("instagram_click", { location: "custom_form_success" })}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink px-7 py-4 text-[12px] tracking-[0.15em] uppercase"
            >
              <Camera size={16} aria-hidden="true" /> Continue on Instagram
            </a>
          )}
        </div>
        <p className="mt-6 text-xs opacity-60">
          Reference images are not uploaded to this website. If you selected any, please attach them in your WhatsApp chat.
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-14" aria-label="Custom outfit order form">
      {status === "error" && serverError && (
        <div role="alert" className="flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <AlertCircle size={18} aria-hidden="true" className="mt-0.5 shrink-0" /> {serverError}
        </div>
      )}

      <Fieldset legend="1. Personal Information">
        <div className="grid gap-6 md:grid-cols-3">
          <Field id="fullName" label="Full Name *" error={errors.fullName}>
            <input id="fullName" name="fullName" autoComplete="name" className={inputCls} value={form.fullName}
              onChange={(e) => set("fullName", e.target.value)} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} />
          </Field>
          <Field id="email" label="Email Address *" error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email" className={inputCls} value={form.email}
              onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          </Field>
          <Field id="whatsapp" label="WhatsApp Number" error={errors.whatsapp} hint="Include country code, e.g. +92 300 0000000">
            <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" className={inputCls} value={form.whatsapp}
              onChange={(e) => set("whatsapp", e.target.value)} aria-invalid={!!errors.whatsapp} aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined} />
          </Field>
        </div>
      </Fieldset>

      <Fieldset legend="2. Occasion & Category">
        <div className="grid gap-6 md:grid-cols-2">
          <Field id="occasion" label="Occasion" error={errors.occasion}>
            <select id="occasion" className={inputCls} value={form.occasion} onChange={(e) => set("occasion", e.target.value)} aria-invalid={!!errors.occasion}>
              <option value="">Select an occasion</option>
              {OCCASIONS.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
          <Field id="outfitCategory" label="Outfit Category" error={errors.outfitCategory}>
            <select id="outfitCategory" className={inputCls} value={form.outfitCategory} onChange={(e) => set("outfitCategory", e.target.value)} aria-invalid={!!errors.outfitCategory}>
              <option value="">Select a category</option>
              {OUTFIT_CATEGORIES.map((o) => <option key={o}>{o}</option>)}
            </select>
          </Field>
        </div>
      </Fieldset>

      <Fieldset legend="3. Dress Type & Style">
        <div>
          <p className={labelCls}>Stitched or unstitched?</p>
          <Chips name="Dress type" options={DRESS_TYPES} selected={form.dressType ? [form.dressType] : []} onToggle={(v) => set("dressType", v)} />
          {errors.dressType && <p role="alert" className="mt-1 text-xs text-red-700">{errors.dressType}</p>}
        </div>
        <div>
          <p className={labelCls}>Outfit style</p>
          <Chips name="Outfit style" options={OUTFIT_STYLES} selected={form.outfitStyle ? [form.outfitStyle] : []} onToggle={(v) => set("outfitStyle", v)} />
          {errors.outfitStyle && <p role="alert" className="mt-1 text-xs text-red-700">{errors.outfitStyle}</p>}
        </div>
      </Fieldset>

      <Fieldset legend="4. Fabric & Colour">
        <div>
          <p className={labelCls}>Fabric preference</p>
          <p className="mb-3 text-xs opacity-60">These are preferences. Fabric availability is confirmed with the brand.</p>
          <Chips name="Fabric" options={FABRICS} selected={form.fabric ? [form.fabric] : []} onToggle={(v) => set("fabric", v)} />
          {errors.fabric && <p role="alert" className="mt-1 text-xs text-red-700">{errors.fabric}</p>}
        </div>
        <div>
          <p className={labelCls}>Preferred colour</p>
          <Chips name="Colour" options={COLORS} selected={form.color ? [form.color] : []} onToggle={(v) => set("color", v)} />
          {errors.color && <p role="alert" className="mt-1 text-xs text-red-700">{errors.color}</p>}
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <Field id="colorPicker" label="Colour picker (optional)" hint="Pick a shade as a reference for the designer.">
              <input id="colorPicker" type="color" className="h-12 w-24 cursor-pointer rounded border border-beige bg-white p-1"
                onChange={(e) => set("customColor", e.target.value)} value={form.customColor || "#F2D9D2"} />
            </Field>
            <Field id="customColor" label="Custom colour description" error={errors.customColor} hint="e.g. 'Soft peach with gold border'">
              <input id="customColor" className={inputCls} value={form.customColor} onChange={(e) => set("customColor", e.target.value)} aria-invalid={!!errors.customColor} />
            </Field>
          </div>
        </div>
      </Fieldset>

      <Fieldset legend="5. Embroidery & Work">
        <p className="text-sm opacity-70">Select as many as you like.</p>
        <Chips multi name="Embroidery and work" options={EMBROIDERY} selected={form.embroidery} onToggle={toggleEmb} />
      </Fieldset>

      <Fieldset legend="6. Design Details">
        <div className="grid gap-6 md:grid-cols-2">
          {([
            ["neckline", "Neckline preference"],
            ["sleeve", "Sleeve style"],
            ["length", "Dress length"],
            ["flare", "Flare preference"],
            ["dupatta", "Dupatta preference"],
            ["embroideryPlacement", "Embroidery placement"],
            ["designStyle", "Overall design style"],
          ] as const).map(([k, label]) => (
            <Field key={k} id={k} label={label}>
              <input id={k} className={inputCls} value={form[k]} onChange={(e) => set(k, e.target.value)} />
            </Field>
          ))}
        </div>
        <Field id="additionalDesign" label="Any additional customization">
          <textarea id="additionalDesign" rows={3} className={inputCls} value={form.additionalDesign} onChange={(e) => set("additionalDesign", e.target.value)} />
        </Field>
      </Fieldset>

      <Fieldset legend="7. Measurements & Fitting">
        <div>
          <p className={labelCls}>Measurements</p>
          <Chips name="Measurements" options={MEASUREMENT_OPTIONS} selected={form.measurements ? [form.measurements] : []} onToggle={(v) => set("measurements", v)} />
          {errors.measurements && <p role="alert" className="mt-1 text-xs text-red-700">{errors.measurements}</p>}
        </div>
        <Field id="fittingRequirements" label="Fitting requirements">
          <textarea id="fittingRequirements" rows={3} className={inputCls} value={form.fittingRequirements} onChange={(e) => set("fittingRequirements", e.target.value)} />
        </Field>
      </Fieldset>

      <Fieldset legend="8. Describe Your Dream Outfit">
        <Field id="dreamOutfit" label="Describe your dream outfit. Tell us what kind of dress you want, your preferred style, fabric, colour, embroidery and any special details." error={errors.dreamOutfit}>
          <textarea id="dreamOutfit" rows={6} className={inputCls} value={form.dreamOutfit} onChange={(e) => set("dreamOutfit", e.target.value)} aria-invalid={!!errors.dreamOutfit} />
        </Field>
      </Fieldset>

      <Fieldset legend="9. Reference Images (optional)">
        <Field id="references" label="Upload inspiration pictures" hint={`Up to ${MAX_FILES} images, ${MAX_FILE_MB} MB each. Reference pictures are used for design guidance only.`} error={fileError}>
          <input id="references" type="file" accept="image/*" multiple onChange={onFiles}
            className="block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-ink file:px-5 file:py-2.5 file:text-ivory" />
        </Field>
        {files.length > 0 && (
          <p className="text-sm">Selected: {files.join(", ")}. You can attach these in your WhatsApp chat after submitting.</p>
        )}
      </Fieldset>

      <div className="space-y-4 border-t border-beige pt-10">
        <p className="text-sm opacity-70">
          Submitting prepares your inquiry. Your order is not confirmed until you have discussed the details with the brand.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-ink px-8 py-5 text-[13px] tracking-[0.2em] text-ivory uppercase transition hover:bg-ink/85 disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
        >
          {submitting ? "Preparing your inquiry…" : "Submit Custom Outfit Request"}
        </button>
      </div>
    </form>
  );
}
