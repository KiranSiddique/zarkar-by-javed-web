// Shared validation used by the client form and the server route.
// The server is the source of truth: never trust client-side checks alone.

export const OCCASIONS = [
  "Bridal", "Engagement", "Nikkah", "Mehndi", "Barat", "Walima",
  "Party", "Formal Event", "Festive Occasion", "Casual Wear", "Other",
] as const;

export const OUTFIT_CATEGORIES = [
  "Bridal Wear", "Formal Wear", "Party Wear", "Semi-Formal", "Luxury Pret", "Casual Wear", "Custom Design",
] as const;

export const DRESS_TYPES = ["Stitched", "Unstitched", "Both / Need Guidance"] as const;

export const OUTFIT_STYLES = [
  "Lehenga", "Maxi", "Gown", "Sharara", "Gharara", "Pishwas", "Anarkali",
  "Long Shirt", "Short Shirt", "2-Piece Suit", "3-Piece Suit", "Saree", "Custom Design", "Other",
] as const;

export const FABRICS = [
  "Chiffon", "Organza", "Net", "Silk", "Raw Silk", "Velvet", "Lawn", "Cotton",
  "Georgette", "Tissue", "Jamawar", "Chiffon Net", "Not Sure / Need Recommendation", "Other",
] as const;

export const COLORS = [
  "Ivory", "Champagne", "Gold", "Silver", "Blush Pink", "Dusty Rose", "Maroon", "Red",
  "Emerald Green", "Sage Green", "Pastel Blue", "Lavender", "Black", "Custom Color",
] as const;

export const EMBROIDERY = [
  "Hand Embroidery", "Zari Work", "Zardozi", "Dabka", "Kora & Dabka", "Sequins", "Pearls",
  "Thread Work", "Mirror Work", "Minimal Embroidery", "Heavy Embroidery", "Custom Embellishment",
] as const;

export const MEASUREMENT_OPTIONS = [
  "Standard Size", "Custom Measurements", "Need Measurement Guidance",
] as const;

export type CustomInquiry = {
  kind: "custom";
  fullName: string;
  email: string;
  whatsapp: string;
  occasion: string;
  outfitCategory: string;
  dressType: string;
  outfitStyle: string;
  fabric: string;
  color: string;
  customColor: string;
  embroidery: string[];
  neckline: string;
  sleeve: string;
  length: string;
  flare: string;
  dupatta: string;
  embroideryPlacement: string;
  designStyle: string;
  additionalDesign: string;
  measurements: string;
  fittingRequirements: string;
  dreamOutfit: string;
  referenceFileNames: string[];
};

export type ContactInquiry = {
  kind: "contact";
  fullName: string;
  email: string;
  whatsapp: string;
  message: string;
};

export type Inquiry = CustomInquiry | ContactInquiry;
export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; errors: Record<string, string> };

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function clean(value: unknown, max = 1000): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHARS, "").replace(/\s+/g, " ").trim().slice(0, max);
}

// Multi-line text keeps line breaks but strips control characters.
export function cleanMultiline(value: unknown, max = 3000): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHARS, "").trim().slice(0, max);
}

function cleanList(value: unknown, allowed: readonly string[], max = 12): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((v): v is string => typeof v === "string" && (allowed as readonly string[]).includes(v))
    .slice(0, max);
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9][0-9\s-]{8,17}$/;

function pick(allowed: readonly string[], value: unknown, field: string, errors: Record<string, string>) {
  const v = clean(value, 120);
  if (!v || !allowed.includes(v)) errors[field] = "Please select an option from the list.";
  return v;
}

// Empty is allowed; a filled value must still come from the list.
function optional(allowed: readonly string[], value: unknown, field: string, errors: Record<string, string>) {
  return clean(value, 120) ? pick(allowed, value, field, errors) : "";
}

export function validateContact(input: unknown): ValidationResult<ContactInquiry> {
  const i = (input ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const fullName = clean(i.fullName, 120);
  const email = clean(i.email, 254);
  const whatsapp = clean(i.whatsapp, 20);
  const message = cleanMultiline(i.message, 2000);
  if (fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL.test(email)) errors.email = "Please enter a valid email address.";
  if (whatsapp && !PHONE.test(whatsapp)) errors.whatsapp = "Please enter a valid WhatsApp number.";
  if (message.length < 10) errors.message = "Please write a short message (at least 10 characters).";
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { kind: "contact", fullName, email, whatsapp, message } };
}

export function validateCustom(input: unknown): ValidationResult<CustomInquiry> {
  const i = (input ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const fullName = clean(i.fullName, 120);
  const email = clean(i.email, 254);
  const whatsapp = clean(i.whatsapp, 20);
  if (fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!EMAIL.test(email)) errors.email = "Please enter a valid email address.";
  if (whatsapp && !PHONE.test(whatsapp)) errors.whatsapp = "Please enter a valid WhatsApp number (e.g. +92 300 0000000).";

  const occasion = optional(OCCASIONS, i.occasion, "occasion", errors);
  const outfitCategory = optional(OUTFIT_CATEGORIES, i.outfitCategory, "outfitCategory", errors);
  const dressType = optional(DRESS_TYPES, i.dressType, "dressType", errors);
  const outfitStyle = optional(OUTFIT_STYLES, i.outfitStyle, "outfitStyle", errors);
  const fabric = optional(FABRICS, i.fabric, "fabric", errors);
  const color = optional(COLORS, i.color, "color", errors);
  const customColor = clean(i.customColor, 60);

  const embroidery = cleanList(i.embroidery, EMBROIDERY);
  const measurements = optional(MEASUREMENT_OPTIONS, i.measurements, "measurements", errors);
  const dreamOutfit = cleanMultiline(i.dreamOutfit, 2000);

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      kind: "custom",
      fullName, email, whatsapp, occasion, outfitCategory, dressType, outfitStyle,
      fabric, color, customColor, embroidery,
      neckline: clean(i.neckline, 200),
      sleeve: clean(i.sleeve, 200),
      length: clean(i.length, 200),
      flare: clean(i.flare, 200),
      dupatta: clean(i.dupatta, 200),
      embroideryPlacement: clean(i.embroideryPlacement, 200),
      designStyle: clean(i.designStyle, 200),
      additionalDesign: cleanMultiline(i.additionalDesign, 1000),
      measurements,
      fittingRequirements: cleanMultiline(i.fittingRequirements, 1000),
      dreamOutfit,
      referenceFileNames: Array.isArray(i.referenceFileNames)
        ? i.referenceFileNames.filter((n): n is string => typeof n === "string").slice(0, 5).map((n) => clean(n, 120))
        : [],
    },
  };
}

export function validateInquiry(input: unknown): ValidationResult<Inquiry> {
  const kind = (input as { kind?: unknown } | null)?.kind;
  if (kind === "contact") return validateContact(input);
  return validateCustom(input);
}
