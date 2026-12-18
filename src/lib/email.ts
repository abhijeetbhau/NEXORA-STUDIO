import type { ClientEnquiry } from "./enquiries-store";

export interface EmailSendResult {
  status: "sent" | "skipped" | "failed";
  id?: string;
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatSubmissionTimestamp(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;

  const formattedIST = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);

  return `${formattedIST} IST (${date.toISOString()})`;
}

export function buildEnquiryEmailHtml(enquiry: ClientEnquiry): string {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://nexorastudio.com").replace(/\/$/, "");
  const submittedAt = formatSubmissionTimestamp(enquiry.createdAt);

  const safeName = escapeHtml(enquiry.name);
  const safeCompany = enquiry.company ? escapeHtml(enquiry.company) : "Not provided";
  const safeEmail = escapeHtml(enquiry.email);
  const safePhone = escapeHtml(enquiry.phone);
  const safeService = escapeHtml(enquiry.service);
  const safeBudget = escapeHtml(enquiry.budget);
  const safeDescription = escapeHtml(enquiry.description).replace(/\r?\n/g, "<br />");
  const safeTimestamp = escapeHtml(submittedAt);
  const safeId = escapeHtml(enquiry.id);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Client Inquiry — NEXORA STUDIO</title>
</head>
<body style="margin:0;padding:0;background-color:#f1efea;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#141519;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1efea;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e1d9;">
          <!-- Header -->
          <tr>
            <td style="background-color:#141519;padding:28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <span style="display:inline-block;font-size:11px;font-family:monospace;letter-spacing:0.25em;color:#d95f2b;text-transform:uppercase;font-weight:700;">
                      NEW PROJECT INQUIRY
                    </span>
                    <h1 style="margin:8px 0 0;font-size:24px;line-height:1.2;font-weight:800;letter-spacing:0.06em;color:#faf8f4;text-transform:uppercase;">
                      NEXORA STUDIO
                    </h1>
                    <p style="margin:4px 0 0;font-size:11px;font-family:monospace;letter-spacing:0.2em;color:#a6aab5;text-transform:uppercase;">
                      WE MAKE IDEAS VISIBLE.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Intro Strip -->
          <tr>
            <td style="background-color:#faf8f4;padding:20px 32px;border-bottom:1px solid #e4e1d9;">
              <p style="margin:0;font-size:14px;line-height:1.6;color:#141519;">
                A new client project inquiry has been submitted on the NEXORA STUDIO website. Reply directly to this email to respond to <strong>${safeName}</strong>.
              </p>
            </td>
          </tr>

          <!-- Key Details Table -->
          <tr>
            <td style="padding:28px 32px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;width:170px;font-size:11px;font-family:monospace;text-transform:uppercase;letter-spacing:0.12em;color:#555863;">
                    Client Name
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:14px;font-weight:700;color:#141519;">
                    ${safeName}
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:11px;font-family:monospace;text-transform:uppercase;letter-spacing:0.12em;color:#555863;">
                    Company / Brand
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:14px;color:#141519;">
                    ${safeCompany}
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:11px;font-family:monospace;text-transform:uppercase;letter-spacing:0.12em;color:#555863;">
                    Email Address
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:14px;">
                    <a href="mailto:${safeEmail}" style="color:#1d4ed8;text-decoration:none;font-weight:600;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:11px;font-family:monospace;text-transform:uppercase;letter-spacing:0.12em;color:#555863;">
                    Phone / WhatsApp
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:14px;">
                    <a href="tel:${safePhone}" style="color:#141519;text-decoration:none;font-weight:600;">${safePhone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:11px;font-family:monospace;text-transform:uppercase;letter-spacing:0.12em;color:#555863;">
                    Selected Service
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:14px;">
                    <span style="display:inline-block;padding:4px 10px;border-radius:999px;background-color:#1d4ed8;color:#ffffff;font-size:12px;font-weight:700;">
                      ${safeService}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:11px;font-family:monospace;text-transform:uppercase;letter-spacing:0.12em;color:#555863;">
                    Selected Budget
                  </td>
                  <td style="padding:10px 0;border-bottom:1px solid #efede7;font-size:14px;font-weight:700;color:#d95f2b;">
                    ${safeBudget}
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;font-size:11px;font-family:monospace;text-transform:uppercase;letter-spacing:0.12em;color:#555863;">
                    Submitted At
                  </td>
                  <td style="padding:10px 0;font-size:13px;color:#555863;">
                    ${safeTimestamp}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Project Description -->
          <tr>
            <td style="padding:8px 32px 28px;">
              <p style="margin:0 0 8px;font-size:11px;font-family:monospace;text-transform:uppercase;letter-spacing:0.14em;color:#555863;">
                Project Description
              </p>
              <div style="background-color:#faf8f4;border:1px solid #e4e1d9;border-radius:12px;padding:16px 18px;font-size:14px;line-height:1.65;color:#141519;">
                ${safeDescription}
              </div>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:0 32px 32px;">
              <a href="${escapeHtml(siteUrl)}/admin/enquiries" style="display:inline-block;padding:12px 22px;border-radius:999px;background-color:#141519;color:#faf8f4;font-size:12px;font-family:monospace;font-weight:700;letter-spacing:0.14em;text-decoration:none;text-transform:uppercase;">
                Open Admin Dashboard &rarr;
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#faf8f4;padding:16px 32px;border-top:1px solid #e4e1d9;font-size:11px;font-family:monospace;color:#555863;">
              Reference ID: ${safeId} &bull; NEXORA STUDIO Automated Inquiry Alert
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildEnquiryEmailText(enquiry: ClientEnquiry): string {
  const submittedAt = formatSubmissionTimestamp(enquiry.createdAt);
  return [
    "NEW PROJECT INQUIRY — NEXORA STUDIO",
    "====================================",
    `Client Name: ${enquiry.name}`,
    `Company / Brand: ${enquiry.company || "Not provided"}`,
    `Email Address: ${enquiry.email}`,
    `Phone / WhatsApp: ${enquiry.phone}`,
    `Selected Service: ${enquiry.service}`,
    `Selected Budget: ${enquiry.budget}`,
    `Submission Date & Time: ${submittedAt}`,
    "",
    "Project Description:",
    enquiry.description,
    "",
    `Reference ID: ${enquiry.id}`,
  ].join("\n");
}

export async function sendEnquiryNotificationEmail(
  enquiry: ClientEnquiry
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey.includes("your_resend_api_key")) {
    console.warn("RESEND_API_KEY is not configured; skipping email notification.");
    return { status: "skipped", error: "RESEND_API_KEY is not configured" };
  }

  const toEmail = process.env.ENQUIRY_NOTIFICATION_TO || "hello@nexorastudio.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "NEXORA STUDIO <onboarding@resend.dev>";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: enquiry.email,
        subject: `New Inquiry: ${enquiry.service} — ${enquiry.name} (${enquiry.budget})`,
        html: buildEnquiryEmailHtml(enquiry),
        text: buildEnquiryEmailText(enquiry),
      }),
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const errorMsg =
        typeof payload?.message === "string"
          ? payload.message
          : `Resend API responded with status ${response.status}`;
      console.error("Resend email delivery failed:", errorMsg);
      return { status: "failed", error: errorMsg };
    }

    return {
      status: "sent",
      id: typeof payload?.id === "string" ? payload.id : undefined,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Unknown email error";
    console.error("Resend email request threw an error:", errorMsg);
    return { status: "failed", error: errorMsg };
  }
}
