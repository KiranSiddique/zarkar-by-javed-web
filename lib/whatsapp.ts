import { site } from "@/data/site";
import type { Inquiry } from "@/lib/validation";

// Builds the prefilled WhatsApp message. Shown to the customer before they send it,
// so nothing is sent automatically.
export function buildInquiryMessage(inquiry: Inquiry): string {
  if (inquiry.kind === "contact") {
    return [
      "Assalam-o-Alaikum Zarkar by Javed.",
      "",
      `Name: ${inquiry.fullName}`,
      `Email: ${inquiry.email}`,
      inquiry.whatsapp ? `WhatsApp: ${inquiry.whatsapp}` : "",
      "",
      inquiry.message,
    ].filter((l, idx, arr) => !(l === "" && arr[idx - 1] === "")).join("\n");
  }

  const color = inquiry.color === "Custom Color" ? `Custom: ${inquiry.customColor || "-"}` : inquiry.color;
  const embroidery = inquiry.embroidery.length ? inquiry.embroidery.join(", ") : "Not specified";

  return [
    "Assalam-o-Alaikum Zarkar by Javed. I would like to discuss a customized outfit.",
    "",
    `Name: ${inquiry.fullName}`,
    `Occasion: ${inquiry.occasion || "-"}`,
    `Outfit Category: ${inquiry.outfitCategory || "-"}`,
    `Stitched/Unstitched: ${inquiry.dressType || "-"}`,
    `Dress Style: ${inquiry.outfitStyle || "-"}`,
    `Fabric: ${inquiry.fabric || "-"}`,
    `Color: ${color || "-"}`,
    `Embroidery: ${embroidery}`,
    `Neckline: ${inquiry.neckline || "-"}`,
    `Sleeves: ${inquiry.sleeve || "-"}`,
    `Length: ${inquiry.length || "-"}`,
    `Flare: ${inquiry.flare || "-"}`,
    `Dupatta: ${inquiry.dupatta || "-"}`,
    `Embroidery placement: ${inquiry.embroideryPlacement || "-"}`,
    `Measurements: ${inquiry.measurements || "-"}`,
    `Design Requirements: ${inquiry.dreamOutfit || "-"}`,
    inquiry.referenceFileNames.length
      ? `Reference images (please attach in this chat): ${inquiry.referenceFileNames.join(", ")}`
      : "",
    "",
    "Please guide me regarding my custom order.",
  ]
    .filter((l, idx, arr) => !(l === "" && arr[idx - 1] === ""))
    .join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function whatsappLink(message = "Assalam-o-Alaikum Zarkar by Javed. I would like to know more about custom couture."): string {
  return buildWhatsAppUrl(message);
}
