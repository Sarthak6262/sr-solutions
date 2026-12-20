import { NextResponse } from "next/server";
import {
  sendContactNotificationEmail,
  sendContactSmsNotification,
} from "@/lib/email";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import {
  createInquiry,
  getSiteSettings,
  StorageConfigurationError,
} from "@/lib/store";
import { contactInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many submissions. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    const rawBody = await request.json().catch(() => null);
    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactInquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          success: false,
          error: firstIssue?.message || "Please check all required fields.",
        },
        { status: 400 }
      );
    }

    // Honeypot anti-spam trap
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        { success: false, error: "Spam verification failed." },
        { status: 400 }
      );
    }

    const settings = await getSiteSettings();

    const enrichedDescriptionParts = [
      parsed.data.company ? `Company: ${parsed.data.company}` : null,
      parsed.data.timeline ? `Timeline: ${parsed.data.timeline}` : null,
    ].filter(Boolean);

    const storedDescription =
      enrichedDescriptionParts.length > 0
        ? `[${enrichedDescriptionParts.join(" | ")}]\n\n${parsed.data.description}`
        : parsed.data.description;

    const provisionalInquiry = {
      id: "pending",
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      company: parsed.data.company,
      service: parsed.data.service,
      budget: parsed.data.budget,
      timeline: parsed.data.timeline,
      description: parsed.data.description,
      status: "new" as const,
      emailDelivered: false,
      createdAt: new Date().toISOString(),
    };

    const [emailResult, smsResult] = await Promise.all([
      sendContactNotificationEmail(provisionalInquiry, settings.businessEmail),
      sendContactSmsNotification(provisionalInquiry),
    ]);

    let savedInquiry;
    let dbSaved = false;
    try {
      savedInquiry = await createInquiry({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        phone: parsed.data.phone,
        service: parsed.data.service,
        budget: parsed.data.budget,
        description: storedDescription,
        emailDelivered: emailResult.sent,
      });
      dbSaved = true;
    } catch (err) {
      if (!(err instanceof StorageConfigurationError)) {
        throw err;
      }
    }

    if (!dbSaved && !emailResult.sent && !smsResult.sent) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Inquiry could not be delivered or stored because neither a persistent database (Supabase) nor an email/SMS provider is configured in this environment.",
        },
        { status: 503 }
      );
    }

    if (
      emailResult.configured &&
      !emailResult.sent &&
      !smsResult.sent &&
      !dbSaved
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            emailResult.error ||
            "Email notification failed and no fallback storage is available.",
        },
        { status: 502 }
      );
    }

    const deliveryChannels: string[] = [];
    if (emailResult.sent) deliveryChannels.push(`email (${settings.businessEmail})`);
    if (smsResult.sent) deliveryChannels.push("SMS alert");
    if (dbSaved) deliveryChannels.push("admin dashboard");

    return NextResponse.json(
      {
        success: true,
        inquiryId: savedInquiry?.id,
        emailDelivered: emailResult.sent,
        smsDelivered: smsResult.sent,
        storedInDatabase: dbSaved,
        targetEmail: settings.businessEmail,
        targetPhone: settings.businessPhone,
        message: emailResult.sent
          ? `Thank you! Your inquiry has been sent to ${settings.businessEmail} and recorded in our dashboard.`
          : `Thank you! Your inquiry has been saved to our dashboard (${deliveryChannels.join(", ")}). You can also send it instantly via WhatsApp or Email below.`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact submission error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected server error occurred while sending your inquiry.",
      },
      { status: 500 }
    );
  }
}
