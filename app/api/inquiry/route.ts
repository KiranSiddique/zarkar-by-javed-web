import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { saveContactMessage, saveCustomOrder } from "@/lib/save";
import { validateInquiry } from "@/lib/validation";
import { buildInquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 64 * 1024; // 64 KB: plenty for a form, blocks oversized payloads

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const result = validateInquiry(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  // Save to the database. If saving fails, the customer can still send the
  // inquiry on WhatsApp, so the lead is not lost.
  const data = result.data;
  let saved = false;
  let inquiryNumber: string | undefined;
  try {
    if (data.kind === "contact") await saveContactMessage(getPrisma(), data);
    else inquiryNumber = await saveCustomOrder(getPrisma(), data);
    saved = true;
  } catch (error) {
    // Log the error type only: full errors can contain customer details.
    console.error("Inquiry not saved:", error instanceof Error ? error.name : "unknown error");
  }

  let message = buildInquiryMessage(data);
  if (inquiryNumber) message += `\n\nInquiry number: ${inquiryNumber}`;
  return NextResponse.json({
    ok: true,
    status: saved ? "saved" : "prepared",
    saved,
    inquiryNumber,
    message,
    whatsappUrl: buildWhatsAppUrl(message),
  });
}
