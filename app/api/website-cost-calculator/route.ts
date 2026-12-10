import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_TEXT_LENGTH = 5000;

type QuoteRequest = {
  name?: unknown;
  email?: unknown;
  project?: unknown;
  design?: unknown;
  pages?: unknown;
  content?: unknown;
  features?: unknown;
  timeline?: unknown;
  budget?: unknown;
  details?: unknown;
};

function textValue(value: unknown, max = 300): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

function emailLayout(content: string): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>NexGenByte</title>
      </head>
      <body style="margin:0;padding:0;background:#f4f5f8;font-family:Arial,Helvetica,sans-serif;color:#0b0d10;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f5f8;padding:32px 12px;">
          <tr><td align="center">
            <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #e7e8ed;border-radius:14px;overflow:hidden;">
              <tr><td style="padding:24px 30px;border-bottom:1px solid #eceef2;">
                <a href="https://nexgenbyte.com" style="font-size:22px;font-weight:700;letter-spacing:-1px;color:#0b0d10;text-decoration:none;">NexGenByte<span style="color:#5b7cfa;">.</span></a>
                <div style="margin-top:5px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#737987;">Websites built around your business</div>
              </td></tr>
              <tr><td style="padding:30px;">${content}</td></tr>
              <tr><td style="padding:20px 30px;background:#fafaf9;border-top:1px solid #eceef2;">
                <p style="margin:0;font-size:12px;line-height:1.7;color:#697080;">
                  NexGenByte · Web Development &amp; Digital Solutions<br />
                  <a href="https://nexgenbyte.com" style="color:#5b7cfa;text-decoration:none;">nexgenbyte.com</a>
                  &nbsp;·&nbsp;
                  <a href="mailto:contact@nexgenbyte.com" style="color:#5b7cfa;text-decoration:none;">Contact us</a>
                </p>
              </td></tr>
            </table>
          </td></tr>
        </table>
      </body>
    </html>
  `;
}

function detailRow(label: string, value: unknown): string {
  return `
    <tr>
      <td style="padding:11px 0;border-bottom:1px solid #eceef2;color:#697080;font-size:13px;vertical-align:top;width:42%;">${escapeHtml(label)}</td>
      <td style="padding:11px 0;border-bottom:1px solid #eceef2;color:#0b0d10;font-size:13px;font-weight:600;vertical-align:top;">${escapeHtml(value)}</td>
    </tr>
  `;
}

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export async function POST(request: NextRequest) {
  try {
    let body: QuoteRequest;

    try {
      body = (await request.json()) as QuoteRequest;
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid request body." },
        { status: 400 },
      );
    }

    const name = textValue(body.name, 120);
    const email = textValue(body.email, 254).toLowerCase();
    const projectName = textValue(body.project, 150);
    const designName = textValue(body.design, 100);
    const pageCount = textValue(body.pages, 80);
    const contentName = textValue(body.content, 120);
    const timelineName = textValue(body.timeline, 100);
    const budget = textValue(body.budget, 100);
    const details =
      typeof body.details === "string"
        ? body.details.trim().slice(0, MAX_TEXT_LENGTH)
        : "";

    if (
      name.length < 2 ||
      !isValidEmail(email) ||
      !projectName ||
      !designName ||
      !pageCount ||
      !contentName ||
      !timelineName ||
      !budget
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields with valid information.",
        },
        { status: 400 },
      );
    }

    if (!Array.isArray(body.features) || body.features.length > 20) {
      return NextResponse.json(
        { success: false, message: "The selected features are invalid." },
        { status: 400 },
      );
    }

    const features = body.features
      .filter((item): item is string => typeof item === "string")
      .map((item) => textValue(item, 100))
      .filter(Boolean);

    const host = requiredEnv("SMTP_HOST");
    const port = Number(requiredEnv("SMTP_PORT"));
    const smtpUser = requiredEnv("SMTP_USER");
    const smtpPassword = requiredEnv("SMTP_PASSWORD");
    const from = process.env.SMTP_FROM?.trim() || smtpUser;
    const adminEmail = requiredEnv("CONTACT_EMAIL");
    const ccEmail = process.env.CC_EMAIL?.trim();

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error("SMTP_PORT must be a valid port number.");
    }

    const secureSetting = process.env.SMTP_SECURE?.trim().toLowerCase();
    const secure = secureSetting === "true" || (secureSetting !== "false" && port === 465);

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPassword,
      },
    });

    const safeName = escapeHtml(name);
    const safeProject = escapeHtml(projectName);
    const safeDetails = escapeHtml(details || "No additional project notes provided.").replace(/\r?\n/g, "<br />");
    const safeFeatures = features.length
      ? features.map(escapeHtml).join(", ")
      : "No optional features selected";

    // Email 1: Send the complete custom quote request to NexGenByte.
    const adminHtml = emailLayout(`
      <div style="display:inline-block;padding:7px 10px;border-radius:5px;background:#edf0ff;color:#405fd8;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">New custom quote request</div>
      <h1 style="margin:20px 0 8px;font-size:27px;line-height:1.25;letter-spacing:-0.7px;">A new project is on the table.</h1>
      <p style="margin:0 0 24px;font-size:14px;line-height:1.8;color:#697080;">${safeName} has submitted a project brief through the NexGenByte custom quote builder. Reply directly to this email to contact the customer.</p>
      <div style="padding:20px;border-radius:10px;background:#fafaf9;border:1px solid #eceef2;margin-bottom:24px;">
        <div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#697080;">Customer's stated budget</div>
        <div style="margin-top:8px;font-size:24px;font-weight:700;letter-spacing:-0.5px;">${escapeHtml(budget)}</div>
        <div style="margin-top:6px;font-size:12px;color:#697080;">This is the customer's budget preference, not an automatically calculated price or final quotation.</div>
      </div>
      <h2 style="font-size:15px;margin:0 0 8px;">Project requirements</h2>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
        ${detailRow("Name", name)}
        ${detailRow("Email", email)}
        ${detailRow("Project type", projectName)}
        ${detailRow("Design direction", designName)}
        ${detailRow("Pages", pageCount)}
        ${detailRow("Content support", contentName)}
        ${detailRow("Features", features.join(", ") || "None selected")}
        ${detailRow("Preferred timeline", timelineName)}
        ${detailRow("Budget", budget)}
      </table>
      <h2 style="font-size:15px;margin:24px 0 8px;">Project notes</h2>
      <div style="padding:15px;background:#fafaf9;border:1px solid #eceef2;border-radius:8px;font-size:13px;line-height:1.8;color:#1f2937;">${safeDetails}</div>
    `);

    const adminText = [
      "New NexGenByte custom website quote request",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Project: ${projectName}`,
      `Design: ${designName}`,
      `Pages: ${pageCount}`,
      `Content: ${contentName}`,
      `Features: ${features.join(", ") || "None selected"}`,
      `Timeline: ${timelineName}`,
      `Customer budget: ${budget}`,
      "",
      `Project notes: ${details || "No additional project notes provided."}`,
    ].join("\n");

    await transporter.sendMail({
      from: { name: "NexGenByte Website Enquiries", address: from },
      to: adminEmail,
      ...(ccEmail ? { cc: ccEmail } : {}),
      replyTo: { name, address: email },
      subject: `New custom quote request: ${projectName} — ${name}`,
      text: adminText,
      html: adminHtml,
    });

    // Email 2: Confirm receipt to the customer. The enquiry remains successful
    // even if this secondary confirmation email cannot be delivered.
    let confirmationSent = false;

    const clientHtml = emailLayout(`
      <div style="display:inline-block;padding:7px 10px;border-radius:5px;background:#edf0ff;color:#405fd8;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Enquiry received</div>
      <h1 style="margin:20px 0 12px;font-size:29px;line-height:1.2;letter-spacing:-0.8px;">Thanks, ${safeName}.</h1>
      <p style="margin:0 0 16px;font-size:15px;line-height:1.8;color:#414958;">Your project enquiry has been received by NexGenByte. Thank you for considering us for your website project.</p>
      <p style="margin:0 0 24px;font-size:14px;line-height:1.8;color:#697080;">Our team will review your requirements and contact you to discuss the project scope and prepare a tailored quotation. No automatic price has been generated.</p>
      <div style="padding:20px;border-radius:10px;background:#fafaf9;border:1px solid #eceef2;">
        <div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#697080;">Your submitted project brief</div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:10px;">
          ${detailRow("Project", projectName)}
          ${detailRow("Design direction", designName)}
          ${detailRow("Pages", pageCount)}
          ${detailRow("Features", features.join(", ") || "None selected")}
          ${detailRow("Preferred timeline", timelineName)}
          ${detailRow("Your budget", budget)}
        </table>
      </div>
      <p style="margin:24px 0 0;font-size:14px;line-height:1.8;color:#414958;">If you have more information to share, simply reply to this email.</p>
      <p style="margin:22px 0 0;font-size:14px;line-height:1.8;color:#0b0d10;">Best regards,<br /><strong>The NexGenByte Team</strong></p>
    `);

    const clientText = [
      `Hi ${name},`,
      "",
      "Thanks for contacting NexGenByte. Your website project enquiry has been received.",
      "Our team will review your requirements and contact you to discuss the project scope and prepare a tailored quotation.",
      "",
      `Project: ${projectName}`,
      `Design: ${designName}`,
      `Pages: ${pageCount}`,
      `Content support: ${contentName}`,
      `Features: ${features.join(", ") || "None selected"}`,
      `Preferred timeline: ${timelineName}`,
      `Your stated budget: ${budget}`,
      "",
      "No automatic price has been generated. NexGenByte will prepare a tailored quotation after reviewing your requirements.",
      "",
      "Best regards,",
      "The NexGenByte Team",
    ].join("\n");

    try {
      await transporter.sendMail({
        from: { name: "NexGenByte", address: from },
        to: email,
        replyTo: adminEmail,
        subject: "We've received your project enquiry | NexGenByte",
        text: clientText,
        html: clientHtml,
      });
      confirmationSent = true;
    } catch (confirmationError) {
      console.error("Customer confirmation email failed:", confirmationError);
    }

    return NextResponse.json({
      success: true,
      confirmationSent,
      message: confirmationSent
        ? "Your enquiry was submitted successfully. A confirmation email has been sent."
        : "Your enquiry was received. Our team will contact you soon.",
    });
  } catch (error) {
    console.error("Website quote enquiry error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "We couldn't submit your enquiry. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}
