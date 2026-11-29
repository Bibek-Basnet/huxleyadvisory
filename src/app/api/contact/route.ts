import { NextResponse } from "next/server";

const LIMITS = {
  name: 100,
  email: 200,
  phone: 40,
  organisation: 120,
  message: 1500,
};

const SERVICES = [
  "A strategic plan",
  "A part-time senior leader",
  "Both",
  "Not sure yet",
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "That request was not valid." }, { status: 400 });
  }

  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const phone = clean(body.phone, LIMITS.phone);
  const organisation = clean(body.organisation, LIMITS.organisation);
  const service = clean(body.service, 60);
  const message = clean(body.message, LIMITS.message);

  if (
    name.length < 2 ||
    !EMAIL.test(email) ||
    !SERVICES.includes(service) ||
    message.length < 10
  ) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const text = [
    "New enquiry from the website",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not given"}`,
    `Organisation: ${organisation || "Not given"}`,
    `Looking for: ${service}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("\nContact form (email not configured, showing here instead):\n");
      console.log(text, "\n");
      return NextResponse.json({ ok: true });
    }

    console.error("Contact form email is not configured.");
    return NextResponse.json(
      { error: "We could not send your message just now." },
      { status: 500 },
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New enquiry from ${oneLine(name)}`,
        text,
      }),
    });

    if (!response.ok) {
      console.error("Contact form email failed:", response.status, await response.text());
      return NextResponse.json(
        { error: "We could not send your message just now." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Contact form email failed:", error);
    return NextResponse.json(
      { error: "We could not send your message just now." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}