import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const RECIPIENT_EMAIL = "activ1305@gmail.com";
const FROM_EMAIL = "Free Trial <onboarding@resend.dev>";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      fullPhone,
      country,
      company,
      companyCode,
      password,
    } = body;

    if (!firstName || !lastName || !email || !fullPhone || !company || !companyCode || !password) {
      return Response.json({ message: "All fields are required." }, { status: 400 });
    }

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `New Free Trial Request — ${company} (${companyCode})`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h2 style="color: #111827; margin-bottom: 4px;">New Free Trial Request</h2>
          <p style="color: #6b7280; margin-top: 0;">Submitted via the website sign-up form.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #6b7280; width: 160px; vertical-align: top;">Full Name</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">${firstName} ${lastName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Email</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">
                <a href="mailto:${email}" style="color: #2563eb;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Phone</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">${fullPhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Country</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">${country}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Company</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">${company}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Company Code</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500;">${companyCode}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Demo Password</td>
              <td style="padding: 8px 0; color: #111827; font-weight: 500; font-family: monospace;">${password}</td>
            </tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <p style="color: #9ca3af; font-size: 12px; margin: 0;">Sent from your website's Free Trial form.</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ message: "Failed to send email. Please try again." }, { status: 500 });
    }

    return Response.json({ success: true, id: data.id }, { status: 200 });
  } catch (err) {
    console.error("Server error:", err);
    return Response.json({ message: "An unexpected error occurred." }, { status: 500 });
  }
}