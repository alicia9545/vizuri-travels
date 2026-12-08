import type { Context } from "@netlify/functions";

interface BookingPayload {
  reference?: string;
  destination?: string;
  travellers?: string;
  arrival?: string;
  departure?: string;
  services?: string;
  name?: string;
  email?: string;
  phone?: string;
  notes?: string;
}

export default async (req: Request, _context: Context) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  const resendApiKey = Netlify.env.get("RESEND_API_KEY");
  const fromEmail =
    Netlify.env.get("RESEND_FROM_EMAIL") || "Vizuri Travels <onboarding@resend.dev>";

  if (!resendApiKey) {
    return new Response(
      JSON.stringify({ error: "Missing RESEND_API_KEY in environment variables" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  let body: BookingPayload;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const customerEmail = body.email?.trim();
  const customerName = body.name?.trim() || "Traveller";
  const reference = body.reference || "VT-PENDING";
  const destination = body.destination || "your chosen destination";

  if (!customerEmail) {
    return new Response(JSON.stringify({ error: "Customer email is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const textBody = [
    `Hi ${customerName},`,
    "",
    `Thank you for reaching out to Vizuri Travels. We have received your enquiry for ${destination} and logged it under reference ${reference}.`,
    "",
    "Trip summary:",
    `- Reference: ${reference}`,
    `- Destination: ${destination}`,
    `- Travellers: ${body.travellers || "2"}`,
    `- Approximate dates: ${body.arrival || "Flexible"} to ${body.departure || "Flexible"}`,
    `- Services requested: ${body.services || "None selected"}`,
    `- Phone / WhatsApp: ${body.phone || "Not provided"}`,
    `- Notes: ${body.notes || "None"}`,
    "",
    "One of our travel advisors will review your file and reply within one working day with next steps and pricing options.",
    "",
    "Warm regards,",
    "Vizuri Travels",
    "Lagos · Doha · Nairobi · Zanzibar",
  ].join("\n");

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [customerEmail],
      reply_to: "hello@vizuritravels.com",
      subject: `Vizuri Travels — We’ve received your ${destination} enquiry (${reference})`,
      text: textBody,
    }),
  });

  if (!resendResponse.ok) {
    const errText = await resendResponse.text();
    return new Response(
      JSON.stringify({ error: "Resend API error", details: errText }),
      { status: 502, headers: { "Content-Type": "application/json" } }
    );
  }

  return new Response(JSON.stringify({ ok: true, reference }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
};