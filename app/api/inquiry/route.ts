import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const required = ["name", "email", "message"];
  if (required.some((field) => !String(body[field] || "").trim())) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  }

  const email = process.env.ADMIN_EMAIL;
  const resendKey = process.env.RESEND_API_KEY || process.env.EMAIL_SERVICE_API_KEY;

  if (!email || !resendKey) {
    return NextResponse.json(
      { error: "The online inquiry service is not configured yet. Please use the contact email or Messenger link shown on this page." },
      { status: 503 }
    );
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Yenzhen Tailoring Website <onboarding@resend.dev>",
      to: [email],
      reply_to: body.email,
      subject: `Website inquiry: ${body.category || "Custom sportswear"}`,
      text: [
        `Name: ${body.name}`,
        `Email: ${body.email}`,
        `Phone: ${body.phone || "Not provided"}`,
        `Team/Organization: ${body.organization || "Not provided"}`,
        `Category: ${body.category || "Not provided"}`,
        `Quantity: ${body.quantity || "Not provided"}`,
        `Deadline: ${body.deadline || "Not provided"}`,
        "",
        body.message,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Your inquiry could not be sent. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
