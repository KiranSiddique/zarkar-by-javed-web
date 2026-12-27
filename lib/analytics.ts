// Conversion event helper. Works with GA4 (gtag) and/or GTM (dataLayer).
// Does nothing when neither is configured, so it is safe in all environments.
export type ConversionEvent =
  | "whatsapp_click"
  | "custom_inquiry_submit"
  | "instagram_click"
  | "collection_view"
  | "main_cta_click"
  | "contact_form_submit";

export function trackEvent(name: ConversionEvent, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event: name, ...params });
  if (typeof w.gtag === "function") w.gtag("event", name, params);
}
