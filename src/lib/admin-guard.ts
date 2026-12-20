import { NextResponse } from "next/server";
import { getAdminSession, type AdminSessionPayload } from "./auth";
import { StorageConfigurationError } from "./store";

export async function requireAdmin(): Promise<
  | { ok: true; session: AdminSessionPayload }
  | { ok: false; response: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Unauthorized. Administrator sign-in required." },
        { status: 401 }
      ),
    };
  }
  return { ok: true, session };
}

export function handleAdminError(err: unknown, fallbackMessage: string) {
  if (err instanceof StorageConfigurationError) {
    return NextResponse.json({ error: err.message }, { status: 503 });
  }
  const message = err instanceof Error ? err.message : fallbackMessage;
  return NextResponse.json({ error: message }, { status: 400 });
}
