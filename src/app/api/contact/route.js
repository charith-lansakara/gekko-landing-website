// src/app/api/contact/route.js

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const RECIPIENT_EMAIL = "activ1305@gmail.com"; // ← change to activ1305@gmail.com once domain is verified
const FROM_EMAIL = "Free Trial <onboarding@resend.dev>"; // ← change to noreply@gekko.com once domain is verified

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, tel, service, message } = body;

    if (!name || !email || !tel) {
      return Response.json(
        { message: "Name, email and phone are required." },
        { status: 400 },
      );
    }

    // service is now a plain label string e.g. "CRM Management" or "" if not selected
    const serviceLabel = service || "Not selected";

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New Contact Message — ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h2 style="color: #111827; margin-bottom: 4px;">New Contact Form Submission</h2>
          <p style="color: #6b7280; margin-top: 0;">Submitted via the website contact form.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #6b7280; width: 160px; vertical-align: top;">Full Name</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Email</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">
                <a href="mailto:${email}" style="color: #2563eb;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Phone</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">${tel}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Service Interest</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">${serviceLabel}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Message</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">${message || "—"}</td>
            </tr>
          </table>

          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <p style="color: #9ca3af; font-size: 12px; margin: 0;">Sent from the Gekko website contact form.</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json(
        { message: "Failed to send email. Please try again." },
        { status: 500 },
      );
    }

    return Response.json({ success: true, id: data.id }, { status: 200 });
  } catch (err) {
    console.error("Server error:", err);
    return Response.json(
      { message: "An unexpected error occurred." },
      { status: 500 },
    );
  }
}
