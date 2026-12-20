import { NextResponse } from "next/server";
import {
  getAdminCookieOptions,
  isAdminAuthConfigured,
  signAdminToken,
  verifyAdminCredentials,
} from "@/lib/auth";
import {
  getClientIp,
  peekRateLimit,
  recordRateLimitFailure,
  resetRateLimit,
} from "@/lib/rate-limit";
import { adminLoginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rateKey = `admin-login-fail:${ip}`;
    const isProd = process.env.NODE_ENV === "production";
    const maxFailedAttempts = isProd ? 10 : 20;
    const windowMs = isProd ? 5 * 60 * 1000 : 2 * 60 * 1000;

    const rate = peekRateLimit(rateKey, maxFailedAttempts, windowMs);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Try again in ${rate.retryAfterSeconds} seconds.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    if (!isAdminAuthConfigured()) {
      return NextResponse.json(
        {
          error:
            "Administrator authentication is not configured. Set ADMIN_EMAIL and ADMIN_PASSWORD_HASH (or ADMIN_PASSWORD) in environment variables.",
        },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = adminLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials." },
        { status: 400 }
      );
    }

    const valid = verifyAdminCredentials(
      parsed.data.email,
      parsed.data.password
    );
    if (!valid) {
      recordRateLimitFailure(rateKey, windowMs);
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    // Clear failed-attempt counter on successful sign-in
    resetRateLimit(rateKey);

    const token = await signAdminToken(parsed.data.email.trim().toLowerCase());
    const response = NextResponse.json({
      success: true,
      email: parsed.data.email.trim().toLowerCase(),
    });

    response.cookies.set({
      ...getAdminCookieOptions(),
      value: token,
    });

    return response;
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { error: "Authentication service error." },
      { status: 500 }
    );
  }
}
