import crypto from "crypto";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "sr_admin_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 12; // 12 hours

function getSessionSecretBytes(): Uint8Array {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "ADMIN_SESSION_SECRET must be configured (at least 16 characters) in production."
      );
    }
    return new TextEncoder().encode(
      "sr-solutions-local-dev-fallback-secret-change-me"
    );
  }
  return new TextEncoder().encode(secret);
}

function sha256Equal(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_EMAIL &&
      (process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD)
  );
}

export function verifyAdminCredentials(
  email: string,
  password: string
): boolean {
  const configuredRaw = process.env.ADMIN_EMAIL?.trim();
  if (!configuredRaw) return false;
  const allowedEmails = configuredRaw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  const candidate = email.trim().toLowerCase();
  let emailMatch = false;
  for (const allowed of allowedEmails) {
    if (sha256Equal(candidate, allowed)) {
      emailMatch = true;
    }
  }
  if (!emailMatch) {
    return false;
  }

  const passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (passwordHash && passwordHash.includes(":")) {
    const [salt, storedHex] = passwordHash.split(":");
    if (!salt || !storedHex) return false;
    const derived = crypto.scryptSync(password, salt, 64);
    const storedBuf = Buffer.from(storedHex, "hex");
    if (derived.length !== storedBuf.length) return false;
    return crypto.timingSafeEqual(derived, storedBuf);
  }

  const plainPassword = process.env.ADMIN_PASSWORD;
  if (!plainPassword) return false;
  return sha256Equal(password, plainPassword);
}

export interface AdminSessionPayload {
  email: string;
  role: "admin";
}

export async function signAdminToken(email: string): Promise<string> {
  const secret = getSessionSecretBytes();
  return new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(secret);
}

export async function verifyAdminToken(
  token: string | undefined
): Promise<AdminSessionPayload | null> {
  if (!token) return null;
  try {
    const secret = getSessionSecretBytes();
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });
    if (payload.role !== "admin" || typeof payload.email !== "string") {
      return null;
    }
    return { email: payload.email, role: "admin" };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

export function getAdminCookieOptions() {
  return {
    name: ADMIN_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  };
}
