import nodemailer from "nodemailer";
import { Resend } from "resend";
import type { ContactInquiry } from "./types";

export interface EmailDispatchResult {
  configured: boolean;
  sent: boolean;
  provider?: "resend" | "smtp";
  error?: string;
}

export interface SmsDispatchResult {
  configured: boolean;
  sent: boolean;
  error?: string;
}

export function isSmtpConfigured(): boolean {
  return Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim());
}

export function isResendConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_NOTIFICATION_EMAIL?.trim()
  );
}

export function isEmailServiceConfigured(): boolean {
  return isSmtpConfigured() || isResendConfigured();
}

export function isTwilioConfigured(): boolean {
  return Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      process.env.TWILIO_FROM_NUMBER?.trim() &&
      process.env.NOTIFY_PHONE_NUMBER?.trim()
  );
}

function buildInquiryEmailText(inquiry: ContactInquiry): string {
  return [
    `New Project Inquiry via SR SOLUTIONS Website`,
    `---------------------------------------------`,
    `Inquiry ID: ${inquiry.id}`,
    `Full Name:  ${inquiry.fullName}`,
    `Email:      ${inquiry.email}`,
    `Phone:      ${inquiry.phone}`,
    inquiry.company ? `Company:    ${inquiry.company}` : null,
    `Service:    ${inquiry.service}`,
    `Budget:     ${inquiry.budget || "Not specified"}`,
    inquiry.timeline ? `Timeline:   ${inquiry.timeline}` : null,
    `Submitted:  ${inquiry.createdAt}`,
    ``,
    `Project Description:`,
    inquiry.description,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

export async function sendContactNotificationEmail(
  inquiry: ContactInquiry,
  fallbackRecipient?: string
): Promise<EmailDispatchResult> {
  const toEmail =
    process.env.CONTACT_NOTIFICATION_EMAIL?.trim() ||
    fallbackRecipient?.trim() ||
    "";
  const subject = `[SR SOLUTIONS] New Inquiry: ${inquiry.service} — ${inquiry.fullName}`;
  const textBody = buildInquiryEmailText(inquiry);

  // 1. Try SMTP (e.g. Gmail App Password) if configured
  if (isSmtpConfigured() && toEmail) {
    try {
      const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
      const port = Number(process.env.SMTP_PORT || "465");
      const user = process.env.SMTP_USER!.trim();
      const pass = process.env.SMTP_PASS!.trim();

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      });

      await transporter.sendMail({
        from: `"SR SOLUTIONS Website" <${user}>`,
        to: toEmail,
        replyTo: inquiry.email,
        subject,
        text: textBody,
      });

      return { configured: true, sent: true, provider: "smtp" };
    } catch (err) {
      return {
        configured: true,
        sent: false,
        provider: "smtp",
        error:
          err instanceof Error
            ? err.message
            : "SMTP email notification failed.",
      };
    }
  }

  // 2. Try Resend if configured
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "SR Solutions <onboarding@resend.dev>";

  if (apiKey && toEmail) {
    try {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: inquiry.email,
        subject,
        text: textBody,
      });

      if (error) {
        return {
          configured: true,
          sent: false,
          provider: "resend",
          error: error.message || "Resend provider rejected notification.",
        };
      }

      return { configured: true, sent: true, provider: "resend" };
    } catch (err) {
      return {
        configured: true,
        sent: false,
        provider: "resend",
        error: err instanceof Error ? err.message : "Failed to send email.",
      };
    }
  }

  return {
    configured: false,
    sent: false,
    error:
      "Automated email delivery is not configured yet (set SMTP_PASS or RESEND_API_KEY in .env.local).",
  };
}

export async function sendContactSmsNotification(
  inquiry: ContactInquiry
): Promise<SmsDispatchResult> {
  if (!isTwilioConfigured()) {
    return { configured: false, sent: false };
  }

  const sid = process.env.TWILIO_ACCOUNT_SID!.trim();
  const token = process.env.TWILIO_AUTH_TOKEN!.trim();
  const from = process.env.TWILIO_FROM_NUMBER!.trim();
  const to = process.env.NOTIFY_PHONE_NUMBER!.trim();

  const bodyText = `SR SOLUTIONS Inquiry: ${inquiry.fullName} (${inquiry.phone}, ${inquiry.email}) - ${inquiry.service}. ${inquiry.description.slice(0, 140)}`;

  try {
    const auth = Buffer.from(`${sid}:${token}`).toString("base64");
    const params = new URLSearchParams({ From: from, To: to, Body: bodyText });

    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      }
    );

    if (!res.ok) {
      return {
        configured: true,
        sent: false,
        error: `Twilio returned status ${res.status}`,
      };
    }

    return { configured: true, sent: true };
  } catch (err) {
    return {
      configured: true,
      sent: false,
      error: err instanceof Error ? err.message : "SMS notification failed.",
    };
  }
}
