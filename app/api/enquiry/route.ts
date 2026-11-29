import { NextResponse } from "next/server";
import { getWhatsAppUrl } from "@/lib/site";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  sharingType?: string;
  moveInDate?: string;
  message?: string;
  website?: string;
}

export async function POST(request: Request) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot check: pretend success without sending email/logging
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      whatsappUrl: getWhatsAppUrl(),
    });
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").replace(/\D/g, "");
  const sharingType = (body.sharingType ?? "ask").trim();
  const moveInDate = (body.moveInDate ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid name." },
      { status: 400 }
    );
  }

  if (phone.length < 10 || phone.length > 13) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid 10-digit phone number." },
      { status: 400 }
    );
  }

  const summaryLines = [
    "Hi, I'm interested in a room at Shri Sarva Boys & Girls PG.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Sharing preference: ${sharingType}`,
    moveInDate ? `Expected move-in: ${moveInDate}` : null,
    message ? `Message: ${message}` : null,
  ].filter(Boolean);

  const whatsappUrl = getWhatsAppUrl(summaryLines.join("\n"));

  // Optional Resend email delivery when RESEND_API_KEY and ENQUIRY_TO_EMAIL are set in Vercel env
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.ENQUIRY_TO_EMAIL;
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL || "enquiries@shrisarvaladiespg.in";

  if (resendKey && toEmail) {
    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: `New PG Enquiry from ${name} (${phone})`,
          text: summaryLines.join("\n"),
        }),
      });
      if (!emailRes.ok) {
        console.error(
          "Resend email notification failed:",
          await emailRes.text()
        );
      }
    } catch (err) {
      console.error("Failed to send enquiry email:", err);
    }
  } else {
    // Owner TODO: Configure RESEND_API_KEY + ENQUIRY_TO_EMAIL for email delivery
    console.info("[Enquiry logged - email env TODO]", {
      name,
      phone,
      sharingType,
      moveInDate,
      hasMessage: Boolean(message),
    });
  }

  return NextResponse.json({
    ok: true,
    whatsappUrl,
  });
}
