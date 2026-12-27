import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { saveSubscriber } from "@/lib/save";

export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY_BYTES = 8 * 1024;

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Request is too large." }, { status: 413 });
  }

  let body: { email?: unknown; name?: unknown; consent?: unknown; website?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors leave this empty. Bots often fill it.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, status: "received" });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 254) : "";
  if (!EMAIL.test(email)) {
    return NextResponse.json({ ok: false, errors: { email: "Please enter a valid email address." } }, { status: 422 });
  }
  // Marketing emails require explicit opt-in.
  if (body.consent !== true) {
    return NextResponse.json({ ok: false, errors: { consent: "Please tick the box to subscribe." } }, { status: 422 });
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) || null : null;
  try {
    await saveSubscriber(getPrisma(), email, name);
  } catch (error) {
    console.error("Subscriber not saved:", error instanceof Error ? error.name : "unknown error");
    return NextResponse.json(
      { ok: false, error: "We could not save your signup right now. Please try again or message us on WhatsApp." },
      { status: 503 }
    );
  }
  // Same reply for new and existing addresses, so nobody can check who is subscribed.
  return NextResponse.json({ ok: true, status: "received" });
}
