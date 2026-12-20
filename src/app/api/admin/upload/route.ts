import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import {
  getStorageBucketName,
  getSupabaseAdmin,
  isSupabaseConfigured,
} from "@/lib/supabase";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

function hasValidMagicBytes(buffer: Buffer, mime: string): boolean {
  if (mime === "image/png") {
    return (
      buffer.length >= 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mime === "image/jpeg") {
    return (
      buffer.length >= 3 &&
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff
    );
  }
  if (mime === "image/webp") {
    return (
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (mime === "image/svg+xml") {
    const text = buffer.toString("utf-8").toLowerCase();
    return (
      text.includes("<svg") &&
      !text.includes("<script") &&
      !/\son[a-z]+\s*=/.test(text) &&
      !text.includes("javascript:")
    );
  }
  return false;
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please attach an image file under the 'file' field." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image must be between 1 byte and 5 MB." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        {
          error:
            "Unsupported image type. Allowed formats: PNG, JPEG, WEBP, SVG.",
        },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (!hasValidMagicBytes(buffer, file.type)) {
      return NextResponse.json(
        { error: "File contents did not pass security validation." },
        { status: 400 }
      );
    }

    const filename = `${crypto.randomUUID()}.${ext}`;

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin()!;
      const bucket = getStorageBucketName();
      const storagePath = `portfolio/${filename}`;

      const { error } = await supabase.storage
        .from(bucket)
        .upload(storagePath, buffer, {
          contentType: file.type,
          upsert: false,
        });

      if (error) {
        return NextResponse.json(
          { error: `Supabase Storage upload failed: ${error.message}` },
          { status: 500 }
        );
      }

      const { data: publicUrlData } = supabase.storage
        .from(bucket)
        .getPublicUrl(storagePath);

      return NextResponse.json(
        {
          url: publicUrlData.publicUrl,
          storage: "supabase",
        },
        { status: 201 }
      );
    }

    try {
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, filename), buffer);

      return NextResponse.json(
        {
          url: `/uploads/${filename}`,
          storage: "local",
        },
        { status: 201 }
      );
    } catch {
      return NextResponse.json(
        {
          error:
            "Image upload failed because Supabase Storage is not configured and local filesystem is read-only.",
        },
        { status: 503 }
      );
    }
  } catch (err) {
    console.error("Admin upload error:", err);
    return NextResponse.json(
      { error: "Unexpected error processing upload." },
      { status: 500 }
    );
  }
}
