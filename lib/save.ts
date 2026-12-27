// Database writes for the website forms. Server-side only.
import type { PrismaClient } from "@prisma/client";
import type { ContactInquiry, CustomInquiry } from "@/lib/validation";

function newInquiryNumber(): string {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const random = crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();
  return `ZK-${date}-${random}`;
}

export async function saveCustomOrder(db: PrismaClient, d: CustomInquiry): Promise<string> {
  const inquiryNumber = newInquiryNumber();
  const email = d.email.toLowerCase();

  // Reuse a customer only when both email and number match. Existing records
  // are never overwritten from a public form.
  const existing = await db.customer.findFirst({
    where: { email, whatsappNumber: d.whatsapp, fullName: d.fullName },
    select: { id: true },
  });

  // Fields without their own column are kept together in additionalMessage.
  const extra = [
    d.additionalDesign && `Additional customization: ${d.additionalDesign}`,
    d.embroideryPlacement && `Embroidery placement: ${d.embroideryPlacement}`,
    d.designStyle && `Design style: ${d.designStyle}`,
    d.referenceFileNames.length && `Reference images (to be sent on WhatsApp): ${d.referenceFileNames.join(", ")}`,
  ].filter(Boolean).join("\n");

  await db.customOrder.create({
    data: {
      inquiryNumber,
      customer: existing
        ? { connect: { id: existing.id } }
        : { create: { fullName: d.fullName, email, whatsappNumber: d.whatsapp } },
      occasion: d.occasion,
      category: d.outfitCategory,
      stitchingPreference: d.dressType,
      dressStyle: d.outfitStyle,
      fabricPreference: d.fabric,
      colorPreference: d.color,
      customColor: d.customColor || null,
      embroideryPreferences: d.embroidery,
      neckline: d.neckline || null,
      sleeveStyle: d.sleeve || null,
      dressLength: d.length || null,
      flarePreference: d.flare || null,
      dupattaPreference: d.dupatta || null,
      measurementsPreference: d.measurements,
      fittingRequirements: d.fittingRequirements || null,
      designRequirements: d.dreamOutfit,
      additionalMessage: extra || null,
    },
  });
  return inquiryNumber;
}

export async function saveContactMessage(db: PrismaClient, d: ContactInquiry): Promise<void> {
  await db.contactMessage.create({
    data: {
      name: d.fullName,
      email: d.email.toLowerCase(),
      phone: d.whatsapp || null,
      subject: "Website contact form",
      message: d.message,
    },
  });
}

// Upsert on the unique email, so the same address never creates two rows.
export async function saveSubscriber(db: PrismaClient, email: string, name: string | null): Promise<void> {
  const now = new Date();
  await db.newsletterSubscriber.upsert({
    where: { email },
    create: { email, name, consentGivenAt: now, consentSource: "website_footer" },
    update: { status: "ACTIVE", consentGivenAt: now, unsubscribedAt: null },
  });
}
